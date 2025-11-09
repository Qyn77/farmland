//package com.ruoyi.course.controller;
//
//import com.ruoyi.course.service.YoloService;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.http.MediaType;
//import org.springframework.web.bind.annotation.*;
//
//import javax.servlet.http.HttpServletResponse;
//import java.io.FileInputStream;
//import java.io.IOException;
//import java.io.OutputStream;
//
//@RestController
//@RequestMapping("/yolo")
//public class YoloController {
//
//    @Autowired
//    private YoloService yoloService;
//
//    /**
//     * 处理视频文件并直接返回视频流
//     * @param inputPath 输入视频文件路径
//     * @param response HttpServletResponse 对象，用于返回视频流
//     */
//    @PostMapping("/process/video")
//    public void processVideo(@RequestParam String inputPath, HttpServletResponse response) throws IOException {
//        // 临时保存处理后的视频
//        String outputPath = "temp/output.avi";
//        yoloService.processVideoFile(inputPath, outputPath);
//
//        // 设置响应头
//        response.setContentType(MediaType.APPLICATION_OCTET_STREAM_VALUE);
//        response.setHeader("Content-Disposition", "attachment; filename=output.avi");
//
//        // 将处理后的视频流写入响应
//        try (OutputStream outputStream = response.getOutputStream();
//             FileInputStream inputStream = new FileInputStream(outputPath)) {
//            byte[] buffer = new byte[1024];
//            int length;
//            while ((length = inputStream.read(buffer)) != -1) {
//                outputStream.write(buffer, 0, length);
//            }
//        }
//    }
//
//    /**
//     * 处理图像文件并直接返回图像流
//     * @param inputPath 输入图像文件路径
//     * @param response HttpServletResponse 对象，用于返回图像流
//     */
//    @PostMapping("/process/image")
//    public void processImage(@RequestParam String inputPath, HttpServletResponse response) throws IOException {
//        // 临时保存处理后的图像
//        String outputPath = "temp/output.jpg";
//        yoloService.processImageFile(inputPath, outputPath);
//
//        // 设置响应头
//        response.setContentType(MediaType.IMAGE_JPEG_VALUE);
//        response.setHeader("Content-Disposition", "attachment; filename=output.jpg");
//
//        // 将处理后的图像流写入响应
//        try (OutputStream outputStream = response.getOutputStream();
//             FileInputStream inputStream = new FileInputStream(outputPath)) {
//            byte[] buffer = new byte[1024];
//            int length;
//            while ((length = inputStream.read(buffer)) != -1) {
//                outputStream.write(buffer, 0, length);
//            }
//        }
//    }
//
//    /**
//     * 处理摄像头输入并直接返回视频流
//     * @param response HttpServletResponse 对象，用于返回视频流
//     */
//    @PostMapping("/process/camera")
//    public void processCamera(HttpServletResponse response) throws IOException {
//        // 临时保存处理后的视频
//        String outputPath = "temp/camera_output.avi";
//        yoloService.processCameraFeed(outputPath);
//
//        // 设置响应头
//        response.setContentType(MediaType.APPLICATION_OCTET_STREAM_VALUE);
//        response.setHeader("Content-Disposition", "attachment; filename=camera_output.avi");
//
//        // 将处理后的视频流写入响应
//        try (OutputStream outputStream = response.getOutputStream();
//             FileInputStream inputStream = new FileInputStream(outputPath)) {
//            byte[] buffer = new byte[1024];
//            int length;
//            while ((length = inputStream.read(buffer)) != -1) {
//                outputStream.write(buffer, 0, length);
//            }
//        }
//    }
//}