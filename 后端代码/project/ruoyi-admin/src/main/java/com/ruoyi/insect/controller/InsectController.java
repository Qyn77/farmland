package com.ruoyi.insect.controller;


import com.ruoyi.common.core.controller.BaseController;
import com.ruoyi.common.core.domain.AjaxResult;
import com.ruoyi.common.core.page.TableDataInfo;
import com.ruoyi.insect.service.InsectService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/insect/insect")
public class InsectController extends BaseController {
    @Autowired
    InsectService insectService;

    /**
     * 获取书籍类型详细信息
     */
    @PreAuthorize("@ss.hasPermi('type:type:query')")
    @GetMapping(value = "/{insectId}")
    public AjaxResult getInfo(@PathVariable("insectId") int insectId)
    {
        return success(insectService.selectBInsectByInsectId(insectId));
    }



    /**
     * 获取书籍类型详细信息
     */
    @PreAuthorize("@ss.hasPermi('type:type:query')")
    @GetMapping
    public TableDataInfo getAll()
    {
        return getDataTable(insectService.selectBInsectVo());
    }


}
