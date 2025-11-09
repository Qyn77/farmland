package com.ruoyi.course.controller;

import com.ruoyi.common.core.domain.AjaxResult;
import com.ruoyi.course.domain.QuestionRequest;
import com.ruoyi.course.service.GenericQaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.function.Function;

@RestController
@RequestMapping("/api/qa")
public class QaController {
    @Autowired
    private GenericQaService qaService;

    /**
     * 接收用户问题并返回回答
     * @param question 用户提出的问题
     * @return 包含回答的 AjaxResult
     */
    @PostMapping("/ask")
    public AjaxResult askQuestion(@RequestBody QuestionRequest question) {
        return Optional.ofNullable(question)
                .map(QuestionRequest::getQuestion)
                .map(q -> {
                    try {
                        return qaService.askQuestion(q);
                    } catch (Exception e) {
                        throw new RuntimeException(e.getMessage());
                    }
                })
                .map(answer -> AjaxResult.success("获取回答成功", answer))
                .orElseGet(() -> AjaxResult.error("问题不能为空"));
    }
}