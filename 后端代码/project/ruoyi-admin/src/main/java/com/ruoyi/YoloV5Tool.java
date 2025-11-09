package com.ruoyi;

import ai.onnxruntime.*;
import org.opencv.core.*;
import org.opencv.imgcodecs.Imgcodecs;
import org.opencv.imgproc.Imgproc;
import org.opencv.videoio.VideoCapture;
import org.opencv.videoio.VideoWriter;
import org.opencv.videoio.Videoio;

import java.awt.*;
import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.nio.FloatBuffer;
import java.util.HashMap;
import java.util.Map;

public class YoloV5Tool {
    static {
        // 加载 OpenCV 库
        System.loadLibrary(Core.NATIVE_LIBRARY_NAME);
    }

    public static void main(String[] args) {
        // ONNX 模型路径
        String modelPath = "C:\\Users\\wusunhao\\Desktop\\yolov5s_video.onnx";
        // 输入视频路径
        String inputVideoPath = "C:\\Users\\wusunhao\\Desktop\\output_video3.mp4";
        // 输出视频路径
        String outputVideoPath = "output.mp4";

        // 初始化 ONNX 会话
        OrtSession session = initializeSession(modelPath);

        if (session != null) {
            // 处理视频
            processVideo(session, inputVideoPath, outputVideoPath);
        }
    }

    private static OrtSession initializeSession(String modelPath) {
        try {
            // 创建 ONNX 环境
            OrtEnvironment env = OrtEnvironment.getEnvironment();
            // 加载 ONNX 模型
            OrtSession session = env.createSession(modelPath, new OrtSession.SessionOptions());
            return session;
        } catch (Exception e) {
            System.err.println("初始化 ONNX 会话失败: " + e.getMessage());
            e.printStackTrace();
            return null;
        }
    }

    private static void processVideo(OrtSession session, String inputPath, String outputPath) {
        // 打开视频文件
        VideoCapture videoCapture = new VideoCapture(inputPath);
        if (!videoCapture.isOpened()) {
            System.out.println("无法打开视频文件");
            return;
        }

        // 获取视频属性
        int width = (int) videoCapture.get(Videoio.CAP_PROP_FRAME_WIDTH);
        int height = (int) videoCapture.get(Videoio.CAP_PROP_FRAME_HEIGHT);
        double fps = videoCapture.get(Videoio.CAP_PROP_FPS);
        int totalFrames = (int) videoCapture.get(Videoio.CAP_PROP_FRAME_COUNT);

        // 创建视频写入对象
        VideoWriter videoWriter = new VideoWriter(outputPath, VideoWriter.fourcc('m', 'p', '4', 'v'), fps, new org.opencv.core.Size(width, height));

        int frameCount = 0;
        Mat frame = new Mat();
        while (videoCapture.read(frame)) {
            frameCount++;
            Mat processedFrame = preprocessFrame(frame);
            OnnxTensor inputTensor = convertMatToOnnxTensor(processedFrame);

            // 运行推理
            Map<String, OnnxTensor> inputs = new HashMap<>();
            inputs.put("images", inputTensor); // 确保这里的 "images" 是模型的输入名称
            OrtSession.Result results = null;
            try {
                results = session.run(inputs);
            } catch (OrtException e) {
                e.printStackTrace();
            }

            // 后处理结果
            postprocessResults(results, frame);

            // 写入输出视频
            videoWriter.write(frame);

            // 打印进度
            double progress = (frameCount / (double) totalFrames) * 100;
            System.out.printf("进度: %.2f%%\n", progress);
        }

        // 释放资源
        videoCapture.release();
        videoWriter.release();
    }

    private static Mat preprocessFrame(Mat frame) {
        // 检查输入帧的形状
        System.out.println("原始帧形状: rows=" + frame.rows() + ", cols=" + frame.cols() + ", channels=" + frame.channels());

        // 将帧转换为 RGB 格式
        Mat frameRgb = new Mat();
        Imgproc.cvtColor(frame, frameRgb, Imgproc.COLOR_BGR2RGB);

        // 调整大小到 640x640
        Mat frameResized = new Mat();
        Imgproc.resize(frameRgb, frameResized, new org.opencv.core.Size(640, 640));
        System.out.println("调整大小后的帧形状: rows=" + frameResized.rows() + ", cols=" + frameResized.cols() + ", channels=" + frameResized.channels());

        // 归一化到 [0, 1]
        Mat frameNormalized = new Mat();
        frameResized.convertTo(frameNormalized, CvType.CV_32FC3, 1.0 / 255.0);

        // 调整维度顺序为 [C, H, W]
        Mat framePermuted = new Mat();
        Core.transpose(frameNormalized, framePermuted);
        Core.flip(framePermuted, framePermuted, 0);
        System.out.println("调整维度顺序后的帧形状: rows=" + framePermuted.rows() + ", cols=" + framePermuted.cols() + ", channels=" + framePermuted.channels());

        // 将数据调整为 [1, 3, 640, 640]
        Mat frameExpanded = new Mat();
        framePermuted.reshape(4, new int[]{1, 3, 640, 640});

        System.out.println("添加批处理维度后的帧形状: " + frameExpanded.size());

        // 确保形状为 [1, 3, 640, 640]
        if (frameExpanded.rows() != 1 || frameExpanded.cols() != 3 || frameExpanded.channels() != 640) {
            throw new IllegalArgumentException("预处理后的 Mat 形状不正确，应为 [1, 3, 640, 640]");
        }

        return frameExpanded;
    }

    private static OnnxTensor convertMatToOnnxTensor(Mat mat) {
        // 检查输入 Mat 的形状
        System.out.println("输入 Mat 形状: rows=" + mat.rows() + ", cols=" + mat.cols() + ", channels=" + mat.channels());

        // 确保输入 Mat 的形状是 [3, 640, 640]（通道数为3，高度和宽度为640）
        if (mat.rows() != 3 || mat.cols() != 640 || mat.type() != CvType.CV_32FC1) {
            throw new IllegalArgumentException("输入 Mat 的形状不正确，应为 [3, 640, 640] 的 32FC1 类型");
        }

        // 获取 Mat 的数据
        float[] data = new float[(int) mat.total()];
        mat.get(0, 0, data);

        // 创建形状 [1, 3, 640, 640]
        long[] shape = new long[]{1, 3, 640, 640};

        // 创建ByteBuffer
        ByteBuffer byteBuffer = ByteBuffer.allocateDirect(data.length * 4);
        byteBuffer.order(ByteOrder.nativeOrder());
        byteBuffer.asFloatBuffer().put(data);

        try {
            return OnnxTensor.createTensor(OrtEnvironment.getEnvironment(), byteBuffer, shape);
        } catch (OrtException e) {
            e.printStackTrace();
        }
        return null;
    }

    private static void postprocessResults(OrtSession.Result results, Mat frame) {
        if (results == null) {
            return;
        }

        // 解析检测结果
        Object detectionsObject = results.get("output").orElse(null); // 使用 orElse(null) 获取值或 null
        if (detectionsObject == null) {
            return;
        }

        // 假设 detections 是一个 float[][][] 类型
        float[][][] detections = (float[][][]) detectionsObject;

        for (float[][] detection : detections) {
            for (float[] det : detection) {
                float score = det[4];
                if (score > 0.5) {
                    int classId = (int) det[5];
                    float[] bbox = new float[]{det[0], det[1], det[2], det[3]};

                    // 转换边界框到原始帧大小
                    org.opencv.core.Rect rect = new org.opencv.core.Rect(
                            (int) (bbox[0] * frame.cols()),
                            (int) (bbox[1] * frame.rows()),
                            (int) (bbox[2] * frame.cols()),
                            (int) (bbox[3] * frame.rows())
                    );

                    // 绘制边界框
                    Imgproc.rectangle(frame, rect.tl(), rect.br(), new org.opencv.core.Scalar(0, 255, 0), 2);
                    Imgproc.putText(frame, "Class: " + classId + ", Score: " + score, rect.tl(), Imgproc.FONT_HERSHEY_SIMPLEX, 0.5, new org.opencv.core.Scalar(0, 255, 0), 2);
                }
            }
        }
    }
}