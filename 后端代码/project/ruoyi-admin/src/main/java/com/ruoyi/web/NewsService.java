package com.ruoyi.web;

import com.google.gson.Gson;
import com.google.gson.reflect.TypeToken;
import com.ruoyi.web.Article;
import org.springframework.stereotype.Service;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;


@Service
public class NewsService {
    public List<Article> getNewsFromPython() {
        // 定义 Python 脚本路径
        String scriptPath = "D:\\pythonProject1\\test3.py";
        String python = "D:\\pythonProject1\\Scripts\\python.exe";

        List<Article> articles = new ArrayList<>();

        try {
            // 调用 Python 解释器并运行脚本
            Process process = new ProcessBuilder(python, scriptPath).start();

            // 获取 Python 脚本的标准输出，指定编码为 UTF-8
            BufferedReader outputReader = new BufferedReader(
                    new InputStreamReader(process.getInputStream(), StandardCharsets.UTF_8)
            );

            // 读取整个输出流
            StringBuilder output = new StringBuilder();
            String line;
            while ((line = outputReader.readLine()) != null) {
                output.append(line);
            }

            // 打印输出内容以便调试
            System.out.println("Python 输出内容: " + output.toString());

            // 使用 Gson 解析 JSON 数据
            Gson gson = new Gson();
            articles = gson.fromJson(output.toString(), new TypeToken<List<Article>>(){}.getType());

            // 等待脚本执行完成
            int exitCode = process.waitFor();
            System.out.println("退出代码: " + exitCode);

        } catch (Exception e) {
            e.printStackTrace();
        }




        return articles;
    }
}