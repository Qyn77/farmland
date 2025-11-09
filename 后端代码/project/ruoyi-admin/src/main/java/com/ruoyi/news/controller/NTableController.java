package com.ruoyi.news.controller;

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
import com.ruoyi.news.domain.NTable;
import com.ruoyi.news.service.INTableService;
import com.ruoyi.common.utils.poi.ExcelUtil;
import com.ruoyi.common.core.page.TableDataInfo;
import com.ruoyi.NewsTool;

/**
 * 新闻表Controller
 * 
 * @author ruoyi
 */
@RestController
@RequestMapping("/news/table")
public class NTableController extends BaseController
{
    @Autowired
    private INTableService nTableService;


    private NewsTool newsTool;

    /**
     * 查询新闻表列表
     */
    @PreAuthorize("@ss.hasPermi('news:table:list')")
    @GetMapping("/list")
    public TableDataInfo list(NTable nTable)
    {
        startPage();
        List<NTable> list = nTableService.selectNTableList(nTable);
        return getDataTable(list);
    }



    /**
     * 导出新闻表列表
     */
    @PreAuthorize("@ss.hasPermi('news:table:export')")
    @Log(title = "新闻表", businessType = BusinessType.EXPORT)
    @PostMapping("/export")
    public void export(HttpServletResponse response, NTable nTable)
    {
        List<NTable> list = nTableService.selectNTableList(nTable);
        ExcelUtil<NTable> util = new ExcelUtil<NTable>(NTable.class);
        util.exportExcel(response, list, "新闻表数据");
    }

    /**
     * 获取新闻表详细信息
     */
    @PreAuthorize("@ss.hasPermi('news:table:query')")
    @GetMapping(value = "/{id}")
    public AjaxResult getInfo(@PathVariable("id") Long id)
    {
        return success(nTableService.selectNTableById(id));
    }

    /**
     * 根据nId获取新闻表详细信息
     */
    @PreAuthorize("@ss.hasPermi('news:table:query')")
    @GetMapping(value = "/nid/{nId}")
    public AjaxResult getInfoByNId(@PathVariable("nId") Integer nId)
    {
        return success(nTableService.selectNTableByNId(nId));
    }

    /**
     * 新增新闻表
     */
    @PreAuthorize("@ss.hasPermi('news:table:add')")
    @Log(title = "新闻表", businessType = BusinessType.INSERT)
    @GetMapping("/redis")
    public AjaxResult add( )
    {

        return toAjax(nTableService.insertNTable());
    }

    /**
     * 修改新闻表
     */
    @PreAuthorize("@ss.hasPermi('news:table:edit')")
    @Log(title = "新闻表", businessType = BusinessType.UPDATE)
    @PostMapping
    public AjaxResult edit()
    {
        return toAjax(nTableService.updateNTable());
    }

    /**
     * 删除新闻表
     */
    @PreAuthorize("@ss.hasPermi('news:table:remove')")
    @Log(title = "新闻表", businessType = BusinessType.DELETE)
    @DeleteMapping("/{ids}")
    public AjaxResult remove(@PathVariable Long[] ids)
    {
        return toAjax(nTableService.deleteNTableByIds(ids));
    }
} 