package com.ruoyi.web;

import com.ruoyi.common.core.domain.AjaxResult;
import com.ruoyi.web.NewsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class NewsController {

    @Autowired
    private NewsService newsService;

    @GetMapping("/getNews")
    public AjaxResult getNews() {
        List<Article> newsList = newsService.getNewsFromPython();
        return AjaxResult.success(newsList);
    }
}