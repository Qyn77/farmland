package com.ruoyi.blog.controller;


import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.ruoyi.blog.domain.BBook;
import com.ruoyi.blog.service.IBBookService;
import com.ruoyi.common.annotation.Log;
import com.ruoyi.common.core.controller.BaseController;
import com.ruoyi.common.core.domain.AjaxResult;
import com.ruoyi.common.enums.BusinessType;
import com.ruoyi.web.controller.tool.SplitTool;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.List;


/**
 * 书籍Controller
 *
 * @author ruoyi
 *
 */
@RestController
@RequestMapping("/book/book")
public class BBookController extends BaseController {
    @Autowired
    private IBBookService bookService;

    @Autowired
    private SplitTool s;

    /**
     * 获取书籍类型详细信息
     */
    @PreAuthorize("@ss.hasPermi('type:type:query')")
    @GetMapping(value = "/{num}")
    public AjaxResult getInfo(@PathVariable("num") int num)
    {
        return success(bookService.selectBBookByNum(num));
    }

    /**
     * 新增书籍类型
     */
    @PreAuthorize("@ss.hasPermi('type:type:add')")
    @Log(title = "书籍类型", businessType = BusinessType.INSERT)
    @PostMapping
    public AjaxResult add(@RequestBody BBook book)
    {
        return toAjax(bookService.insertBBook(book));
    }

    /**
     * 修改书籍类型
     */
    @PreAuthorize("@ss.hasPermi('type:type:edit')")
    @Log(title = "书籍类型", businessType = BusinessType.UPDATE)
    @PutMapping
    public AjaxResult edit(@RequestBody BBook book)
    {
        return toAjax(bookService.updateBBook(book));
    }

    /**
     * 删除书籍类型
     */
    @PreAuthorize("@ss.hasPermi('type:type:remove')")
    @Log(title = "书籍类型", businessType = BusinessType.DELETE)
    @DeleteMapping("/{num}")
    public AjaxResult remove(@PathVariable int num)
    {
        return toAjax(bookService.deleteBBookByNum(num));
    }


    /**
     * 新增书籍类型
     */

    @PreAuthorize("@ss.hasPermi('type:type:add')")
    @Log(title = "书籍类型", businessType = BusinessType.INSERT)
    @PostMapping("/filePath")
    public List<List<String>> insert(@RequestBody String jsonRequest) {
        try {
            // 使用ObjectMapper解析JSON字符串
            ObjectMapper objectMapper = new ObjectMapper();
            JsonNode jsonNode = objectMapper.readTree(jsonRequest);

            // 获取filepath字段的值
            String filePath = jsonNode.get("filepath").asText();

            // 调用splitBook方法
            return s.splitBook(filePath);

        } catch (IOException e) {
            // 处理解析错误
            e.printStackTrace();
            // 你可以选择返回一个错误响应，或者抛出一个异常
            return null;
        }
    }
}
