package com.ruoyi;

import com.alibaba.fastjson2.JSON;
import com.ruoyi.common.constant.CacheConstants;
import com.ruoyi.common.constant.Constants;
import com.ruoyi.common.utils.uuid.IdUtils;
import com.ruoyi.news.domain.NTable;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 新闻工具类
 *
 * @author ruoyi
 */
public class NewsTool {

    private static final String PYTHON_SCRIPT_PATH = "D:\\pythonProject1\\test2.py";
    private static final int MAX_RETRIES = 3; // 最大重试次数
    private static final int RETRY_DELAY = 3000; // 重试间隔（毫秒）

    /**
     * 执行Python爬虫脚本，并添加重试机制
     */
    public static List<NTable> executeWithRetry() {
        int retryCount = 0;
        boolean success = false;
        List<NTable> newsList = new ArrayList<>();

        while (retryCount < MAX_RETRIES && !success) {
            retryCount++;
            try {
                newsList = executePythonScript();
                if (!newsList.isEmpty()) {
                    success = true;
                } else {
                    Thread.sleep(RETRY_DELAY);
                }
            } catch (Exception e) {
                if (retryCount < MAX_RETRIES) {
                    try {
                        Thread.sleep(RETRY_DELAY);
                    } catch (InterruptedException ex) {
                        Thread.currentThread().interrupt();
                    }
                }
            }
        }

        if (success) {
            // 打印新闻数据
            printNews(newsList);
            return newsList;
        } else {
            System.err.println("经过 " + MAX_RETRIES + " 次尝试，仍然未能成功获取新闻数据");
            return new ArrayList<>();
        }
    }

    /**
     * 执行Python爬虫脚本
     */
    private static List<NTable> executePythonScript() throws Exception {
        List<NTable> newsList = new ArrayList<>();
        ProcessBuilder processBuilder = new ProcessBuilder("python", PYTHON_SCRIPT_PATH);
        processBuilder.directory(new java.io.File("D:\\pythonProject1"));
        Process process = processBuilder.start();

        BufferedReader reader = new BufferedReader(new InputStreamReader(process.getInputStream(), "UTF-8"));
        StringBuilder output = new StringBuilder();
        String line;
        while ((line = reader.readLine()) != null) {
            output.append(line).append("\n");
        }

        int exitCode = process.waitFor();
        if (exitCode == 0) {
            String data = output.toString();
            try {
                // 按行分割数据
                String[] lines = data.split("\n");
                List<String> titles = new ArrayList<>();
                List<String> contents = new ArrayList<>();

                // 提取标题（假设前7行是标题）
                for (int i = 0; i < Math.min(7, lines.length); i++) {
                    titles.add(lines[i].trim());
                }

                // 提取内容（从方括号开始）
                StringBuilder contentBuilder = new StringBuilder();
                boolean inContent = false;

                for (String newsLine : lines) {
                    if (newsLine != null && !newsLine.trim().isEmpty()) {
                        if (!inContent && newsLine.startsWith("[")) {
                            inContent = true;
                            contentBuilder.append(newsLine);
                        } else if (inContent) {
                            contentBuilder.append(newsLine).append("\n");
                        }
                    }
                }

                if (inContent) {
                    // 解析内容为JSON数组
                    List<String> parsedContents = JSON.parseObject(contentBuilder.toString().trim(), List.class);
                    if (parsedContents != null) {
                        contents.addAll(parsedContents);
                    }
                }

                // 匹配标题和内容
                int minSize = Math.min(titles.size(), contents.size());
                for (int i = 0; i < minSize; i++) {
                    NTable newsItem = new NTable();
                    newsItem.setTitle(titles.get(i));
                    newsItem.setContent(contents.get(i));
                    newsList.add(newsItem);
                }
            } catch (Exception e) {
                // 如果解析失败，记录错误并返回空列表
                System.err.println("解析新闻数据失败: " + e.getMessage());
                return new ArrayList<>();
            }
        }

        return newsList;
    }

    /**
     * 打印新闻数据到后台
     */
    public static void printNews(List<NTable> newsList) {
        for (NTable news : newsList) {
            System.out.println("标题: " + news.getTitle());
            System.out.println("内容: " + news.getContent());
            System.out.println("------------------------");
        }
    }

    /**
     * 处理爬取的新闻数据
     */
    private static List<Map<String, String>> processNewsData(List<NTable> newsList) {
        List<Map<String, String>> processedNews = new ArrayList<>();
        for (NTable news : newsList) {
            Map<String, String> newsItem = new HashMap<>();
            newsItem.put("title", news.getTitle());
            newsItem.put("content", news.getContent());
            processedNews.add(newsItem);
        }
        return processedNews;
    }
}