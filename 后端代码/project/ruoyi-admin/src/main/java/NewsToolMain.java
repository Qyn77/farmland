import com.alibaba.fastjson2.JSON;
import com.ruoyi.common.constant.CacheConstants;
import com.ruoyi.common.constant.Constants;
import com.ruoyi.common.core.redis.RedisCache;
import com.ruoyi.common.utils.uuid.IdUtils;
import com.ruoyi.news.domain.NTable;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.lang.reflect.Method;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.TimeUnit;

/**
 * 新闻工具类 - 主类
 *
 * @author ruoyi
 */
public class NewsToolMain {
    private static final String PYTHON_SCRIPT_PATH = "D:\\pythonProject1\\test2.py";
    private static final int MAX_RETRIES = 3; // 最大重试次数
    private static final int RETRY_DELAY = 3000; // 重试间隔（毫秒）

    // Redis 配置
    private static final String REDIS_HOST = "localhost"; // Redis 服务器地址
    private static final int REDIS_PORT = 6379; // Redis 服务器端口
    private static final String REDIS_PASSWORD = ""; // Redis 密码（如果需要）
    private static final String NEWS_CACHE_KEY = "news:list";
    private static final String NEWS_DETAIL_KEY_PREFIX = "news:detail:";
    private static final int CACHE_EXPIRE_DAYS = 3;

    private RedisCache redisCache; // 声明 RedisCache 对象

    public NewsToolMain() {
        // 初始化 RedisCache 对象
        redisCache = new RedisCache();

    }

    public static void main(String[] args) {
        NewsToolMain newsTool = new NewsToolMain();
        newsTool.executeWithRetry();
    }

    /**
     * 执行Python爬虫脚本，并添加重试机制
     */
    public void executeWithRetry() {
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
            // 将新闻数据存储到 Redis
            storeInRedis(newsList);
        } else {
            System.err.println("经过 " + MAX_RETRIES + " 次尝试，仍然未能成功获取新闻数据");
        }
    }

    /**
     * 执行Python爬虫脚本
     */
    private List<NTable> executePythonScript() throws Exception {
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
    private void printNews(List<NTable> newsList) {
        for (NTable news : newsList) {
            System.out.println("标题: " + news.getTitle());
            System.out.println("内容: " + news.getContent());
            System.out.println("------------------------");
        }
    }

    /**
     * 将新闻数据存储到 Redis
     */
    private void storeInRedis(List<NTable> newsList) {
        // 将每条新闻详情单独存储
        for (NTable news : newsList) {
            String title = news.getTitle();
            String content = news.getContent();

            // 生成一个基于内容的唯一ID
            int nId = content.hashCode();
            String nIdStr = String.valueOf(nId);

            // 创建NTable对象用于存储
            NTable nTable = new NTable();
            nTable.setTitle(title);
            nTable.setContent(content);

            // 将NTable对象转换为JSON格式
            String uuid = IdUtils.simpleUUID();
            System.out.println(uuid);
            String verifyKey = CacheConstants.CAPTCHA_CODE_KEY + uuid;
            System.out.println(nTable);
            // 存入Redis
            if (redisCache != null) {
                redisCache.setCacheObject(verifyKey, nTable.getTitle(),  Constants.CAPTCHA_EXPIRATION, TimeUnit.DAYS);
            } else {
                System.err.println("RedisCache 对象未正确初始化");
            }
        }

        // 将处理后的新闻数据存入Redis
        List<Map<String, String>> processedNews = processNewsData(newsList);
        String jsonProcessedNews = JSON.toJSONString(processedNews);
        if (redisCache != null) {
            redisCache.setCacheObject(NEWS_CACHE_KEY, jsonProcessedNews, CACHE_EXPIRE_DAYS, TimeUnit.DAYS);
        } else {
            System.err.println("RedisCache 对象未正确初始化");
        }
    }

    /**
     * 处理爬取的新闻数据
     */
    private List<Map<String, String>> processNewsData(List<NTable> newsList) {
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