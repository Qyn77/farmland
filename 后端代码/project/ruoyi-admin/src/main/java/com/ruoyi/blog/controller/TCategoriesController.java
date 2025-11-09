package com.ruoyi.blog.controller;

import java.util.List;
import javax.servlet.http.HttpServletResponse;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.ruoyi.common.annotation.Log;
import com.ruoyi.common.core.controller.BaseController;
import com.ruoyi.common.core.domain.AjaxResult;
import com.ruoyi.common.enums.BusinessType;
import com.ruoyi.blog.domain.TCategories;
import com.ruoyi.blog.service.ITCategoriesService;
import com.ruoyi.common.utils.poi.ExcelUtil;
import com.ruoyi.common.core.page.TableDataInfo;

/**
 * 博客类型Controller
 * 可以不用
 * @author ruoyi
 *
 */
@RestController
@RequestMapping("/type/type")
public class TCategoriesController extends BaseController
{
    @Autowired
    private ITCategoriesService tCategoriesService;

    /**
     * 查询博客类型列表
     */
    @PreAuthorize("@ss.hasPermi('type:type:list')")
    @GetMapping("/list")
    public TableDataInfo list(TCategories tCategories)
    {
        startPage();
        List<TCategories> list = tCategoriesService.selectTCategoriesList(tCategories);
        return getDataTable(list);
    }

    /**
     * 导出博客类型列表
     */
    @PreAuthorize("@ss.hasPermi('type:type:export')")
    @Log(title = "博客类型", businessType = BusinessType.EXPORT)
    @PostMapping("/export")
    public void export(HttpServletResponse response, TCategories tCategories)
    {
        List<TCategories> list = tCategoriesService.selectTCategoriesList(tCategories);
        ExcelUtil<TCategories> util = new ExcelUtil<TCategories>(TCategories.class);
        util.exportExcel(response, list, "博客类型数据");
    }

    /**
     * 获取博客类型详细信息
     */
    @PreAuthorize("@ss.hasPermi('type:type:query')")
    @GetMapping(value = "/{categoryId}")
    public AjaxResult getInfo(@PathVariable("categoryId") Long categoryId)
    {
        return success(tCategoriesService.selectTCategoriesByCategoryId(categoryId));
    }

    /**
     * 新增博客类型
     */
    @PreAuthorize("@ss.hasPermi('type:type:add')")
    @Log(title = "博客类型", businessType = BusinessType.INSERT)
    @PostMapping
    public AjaxResult add(@RequestBody TCategories tCategories)
    {
        return toAjax(tCategoriesService.insertTCategories(tCategories));
    }

    /**
     * 修改博客类型
     */
    @PreAuthorize("@ss.hasPermi('type:type:edit')")
    @Log(title = "博客类型", businessType = BusinessType.UPDATE)
    @PutMapping
    public AjaxResult edit(@RequestBody TCategories tCategories)
    {
        return toAjax(tCategoriesService.updateTCategories(tCategories));
    }

    /**
     * 删除博客类型
     */
    @PreAuthorize("@ss.hasPermi('type:type:remove')")
    @Log(title = "博客类型", businessType = BusinessType.DELETE)
	@DeleteMapping("/{categoryIds}")
    public AjaxResult remove(@PathVariable Long[] categoryIds)
    {
        return toAjax(tCategoriesService.deleteTCategoriesByCategoryIds(categoryIds));
    }
}
