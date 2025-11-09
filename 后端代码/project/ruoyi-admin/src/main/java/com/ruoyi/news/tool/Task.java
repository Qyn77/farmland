package com.ruoyi.news.tool;

import com.ruoyi.news.service.INTableService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;


@Component
public class Task {

    @Autowired
    private final INTableService nTableService;

    public Task(INTableService nTableService) {
        this.nTableService = nTableService;
    }


    /**
     * 定时任务：每天凌晨 00:00 执行
     */
    @Scheduled(cron = "0 0 0 * * ?")
    public void updateNews() {
        System.out.println("定时任务开始：更新新闻数据");
        nTableService.updateNTable();
        System.out.println("定时任务结束：更新新闻数据完成");
    }
}
