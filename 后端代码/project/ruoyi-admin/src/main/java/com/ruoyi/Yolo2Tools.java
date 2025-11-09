package com.ruoyi;

import ai.onnxruntime.*;
import org.opencv.core.*;
import org.opencv.imgcodecs.Imgcodecs;
import org.opencv.imgproc.Imgproc;

import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.nio.FloatBuffer;
import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;

public class Yolo2Tools {
    static {
        System.loadLibrary(Core.NATIVE_LIBRARY_NAME);
    }

    public static void main(String[] args) {
        String modelPath = "C:\\Users\\wusunhao\\Desktop\\yolov5s_video.onnx";
        String inputImagePath = "C:\\Users\\wusunhao\\Desktop\\test.jpg";
        String outputImagePath = "C:\\Users\\wusunhao\\Desktop\\output.jpg";

        OrtSession session = initializeSession(modelPath);
        if (session != null) {
            processImage(session, inputImagePath, outputImagePath);
        }
    }

    private static OrtSession initializeSession(String modelPath) {
        try {
            OrtEnvironment env = OrtEnvironment.getEnvironment();
            return env.createSession(modelPath, new OrtSession.SessionOptions());
        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }

    private static void processImage(OrtSession session, String inputPath, String outputPath) {
        Mat image = Imgcodecs.imread(inputPath);
        if (image.empty()) {
            System.out.println("无法加载图片");
            return;
        }

        // 检查输入图片是否包含水印或网格
        Imgcodecs.imwrite("input_check.jpg", image);

        // 预处理：转换为 RGB、调整为 640x640、归一化
        Mat processedMat = preprocessFrame(image);
        // 转换为 OnnxTensor
        OnnxTensor inputTensor = convertMatToOnnxTensor(processedMat);

        // 动态获取输入名
        String inputName = session.getInputNames().iterator().next();
        Map<String, OnnxTensor> inputs = new HashMap<>();
        inputs.put(inputName, inputTensor);

        try (OrtSession.Result results = session.run(inputs)) {
            postprocessResults(results, image);
        } catch (OrtException e) {
            e.printStackTrace();
        }

        // 检查保存的图片是否仍然有问题
        Imgcodecs.imwrite(outputPath, image);
        System.out.println("结果已保存到: " + outputPath);
    }

    /**
     * 预处理图像：转换为 RGB、调整为 640x640、归一化
     */
    private static Mat preprocessFrame(Mat frame) {
        Mat rgb = new Mat();
        Imgproc.cvtColor(frame, rgb, Imgproc.COLOR_BGR2RGB);
        Imgproc.resize(rgb, rgb, new Size(640, 640));
        rgb.convertTo(rgb, CvType.CV_32FC3, 1.0 / 255.0);
        return rgb;
    }

    /**
     * 将预处理后的 Mat 转换为 OnnxTensor
     * 这里先获取图像数据（默认存储为 H×W×C），再手动转换为通道优先的顺序（C×H×W）
     */
    private static OnnxTensor convertMatToOnnxTensor(Mat mat) {
        int rows = mat.rows();    // 640
        int cols = mat.cols();    // 640
        int channels = mat.channels(); // 3

        // 从 Mat 中提取数据（返回长度为 rows * cols * channels 的 float 数组）
        float[] data = new float[rows * cols * channels];
        mat.get(0, 0, data);

        // 手动转换为通道优先顺序
        float[] reordered = new float[channels * rows * cols];
        for (int i = 0; i < rows * cols; i++) {
            for (int c = 0; c < channels; c++) {
                reordered[c * rows * cols + i] = data[i * channels + c];
            }
        }

        // 使用 FloatBuffer 封装数据，而非直接用 ByteBuffer
        FloatBuffer floatBuffer = ByteBuffer.allocateDirect(reordered.length * 4)
                .order(ByteOrder.nativeOrder())
                .asFloatBuffer();
        floatBuffer.put(reordered);
        floatBuffer.rewind();

        try {
            return OnnxTensor.createTensor(OrtEnvironment.getEnvironment(), floatBuffer, new long[]{1, channels, rows, cols});
        } catch (OrtException e) {
            e.printStackTrace();
            return null;
        }
    }

    /**
     * 后处理：根据输出数据绘制边界框
     * 注意：这里仅为示例，实际解析输出数据请根据你的模型输出格式进行修改
     */
    private static void postprocessResults(OrtSession.Result results, Mat frame) {
        try {
            // 假设模型输出为 OnnxTensor，每个检测包含 6 个 float: [x_center, y_center, width, height, score, classId]
            OnnxTensor outputTensor = (OnnxTensor) results.get(0);
            long[] shape = outputTensor.getInfo().getShape();
            System.out.println("Output tensor shape: " + Arrays.toString(shape)); // 打印输出张量的形状

            int totalElements = 1;
            for (long dim : shape) {
                totalElements *= dim;
            }
            float[] outputData = new float[totalElements];
            outputTensor.getFloatBuffer().rewind();
            outputTensor.getFloatBuffer().get(outputData);

            System.out.println("Output data length: " + outputData.length); // 打印输出数据的长度

            // 确保输出数据的格式正确
            if (outputData.length % 6 != 0) {
                System.err.println("输出数据格式不正确！");
                return;
            }

            int numDetections = outputData.length / 6;
            for (int i = 0; i < numDetections; i++) {
                float xCenter = outputData[i * 6];
                float yCenter = outputData[i * 6 + 1];
                float width = outputData[i * 6 + 2];
                float height = outputData[i * 6 + 3];
                float score = outputData[i * 6 + 4];
                int classId = (int) outputData[i * 6 + 5];

                if (score > 0.5) {
                    // 将归一化的坐标转换为原始图像的坐标
                    int x = (int) ((xCenter - width / 2) * frame.cols());
                    int y = (int) ((yCenter - height / 2) * frame.rows());
                    int boxWidth = (int) (width * frame.cols());
                    int boxHeight = (int) (height * frame.rows());

                    // 确保边界框在图像范围内
                    x = Math.max(0, x);
                    y = Math.max(0, y);
                    boxWidth = Math.min(boxWidth, frame.cols() - x);
                    boxHeight = Math.min(boxHeight, frame.rows() - y);

                    // 绘制边界框
                    Imgproc.rectangle(frame, new Point(x, y), new Point(x + boxWidth, y + boxHeight), new Scalar(0, 255, 0), 2);
                    Imgproc.putText(frame, "Class:" + classId + " " + String.format("%.2f", score), new Point(x, y - 5),
                            Imgproc.FONT_HERSHEY_SIMPLEX, 0.5, new Scalar(0, 255, 0), 2);
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}