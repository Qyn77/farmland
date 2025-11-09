package com.ruoyi.web.controller.tool;

import com.ruoyi.blog.domain.BBook;
import com.ruoyi.blog.service.IBBookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.io.*;
import java.util.LinkedList;
import java.util.List;
import java.util.regex.Pattern;

@Component
public class SplitTool {

    private final IBBookService bookService;

    @Autowired
    public SplitTool(IBBookService bookService) {
        this.bookService = bookService;
    }

    public List<List<String>> splitBook(String filePath) {
        List<String> chapterTitles = new LinkedList<>();
        List<String> chapterContents = new LinkedList<>();
        String chapterPattern = "^第\\s*\\d+\\s*章\\s*(.*)$";
        Pattern pattern = Pattern.compile(chapterPattern, Pattern.MULTILINE);
        StringBuilder chapterContent = new StringBuilder();
        String currentChapterTitle = null;

        File file = new File(filePath);
        if (!file.exists() || !file.canRead()) {
            System.err.println("文件不存在或无法读取: " + filePath);
            return null;
        }

        try (BufferedReader reader = new BufferedReader(new InputStreamReader(new FileInputStream(file), "UTF-8"))) {
            String line;
            while ((line = reader.readLine()) != null) {
                // 清理不可见字符
                line = line.replaceAll("[\\x00-\\x1F\\x7F]", "");
                System.out.println("当前行: " + line);
                System.out.println("是否匹配: " + pattern.matcher(line).matches());
                int i= 1;
                // 检查是否是章节标题
                if (line.contains("第") && line.contains("章")) {
                    System.out.println("匹配到章节标题: " + line);
                    if (chapterContent.length() > 0 && currentChapterTitle != null) {
                        chapterTitles.add(currentChapterTitle);
                        chapterContents.add(chapterContent.toString());
                        System.out.println("添加章节: " + currentChapterTitle);
                    }
                    currentChapterTitle = line.trim();
                    chapterContent.setLength(0);
                } else {
                    chapterContent.append(line).append("\n");
                }
            }

            // 添加最后一章的内容和标题
            if (chapterContent.length() > 0 && currentChapterTitle != null) {
                chapterTitles.add(currentChapterTitle);
                chapterContents.add(chapterContent.toString());
                System.out.println("添加最后一章: " + currentChapterTitle);
            }
        } catch (IOException e) {
            e.printStackTrace();
        }

        System.out.println("章节标题数量: " + chapterTitles.size());
        System.out.println("章节内容数量: " + chapterContents.size());

        List<List<String>> result = new LinkedList<>();
        result.add(chapterTitles);
        result.add(chapterContents);

        return result;
    }

    public void saveBookToDatabase(List<List<String>> bookData) {
        List<String> chapterTitles = bookData.get(0);
        List<String> chapterContents = bookData.get(1);

        System.out.println("开始保存章节数据到数据库...");

        for (int i = 0; i < chapterTitles.size(); i++) {
            BBook book = new BBook();
            book.setNum(i + 1);
            book.setTitle(chapterTitles.get(i));
            book.setBody(chapterContents.get(i));

            System.out.println("准备插入章节: " + book.getTitle());
            bookService.insertBBook(book);
        }

        System.out.println("所有章节已保存到数据库！");
    }
}