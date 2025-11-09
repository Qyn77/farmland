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
import com.ruoyi.blog.domain.TComments;
import com.ruoyi.blog.service.ITCommentsService;
import com.ruoyi.common.utils.poi.ExcelUtil;
import com.ruoyi.common.core.page.TableDataInfo;

/**
 * 博客评论Controller
 * 
 * @author ruoyi
 *
 */
@RestController
@RequestMapping("/common/comments")
public class TCommentsController extends BaseController
{
    @Autowired
    private ITCommentsService tCommentsService;

    /**
     * 查询博客评论列表
     */
    @PreAuthorize("@ss.hasPermi('common:comments:list')")
    @GetMapping("/list")
    public TableDataInfo list(TComments tComments)
    {
        startPage();
        List<TComments> list = tCommentsService.selectTCommentsList(tComments);
        return getDataTable(list);
    }

    /**
     * 导出博客评论列表
     */
    @PreAuthorize("@ss.hasPermi('common:comments:export')")
    @Log(title = "博客评论", businessType = BusinessType.EXPORT)
    @PostMapping("/export")
    public void export(HttpServletResponse response, TComments tComments)
    {
        List<TComments> list = tCommentsService.selectTCommentsList(tComments);
        ExcelUtil<TComments> util = new ExcelUtil<TComments>(TComments.class);
        util.exportExcel(response, list, "博客评论数据");
    }

    /**
     * 获取博客评论详细信息
     */
    @PreAuthorize("@ss.hasPermi('common:comments:query')")
    @GetMapping(value = "/{postId}")
    public AjaxResult getInfo(@PathVariable("postId") String postId) {
        long number = Long.parseLong(postId);
        if (number <= 0) {
            return error("无效的 postId 参数");
        }

        TComments comment = new TComments();
        comment.setPostId(number);
        System.out.println(comment);
        List<TComments> comments = tCommentsService.selectTCommentsByPostId(number);

        if (comments == null || comments.isEmpty()) {
            return success("暂无评论");
        }

        return success(comments);
    }


    /**
     * 新增博客评论
     */
    @PreAuthorize("@ss.hasPermi('common:comments:add')")
    @Log(title = "博客评论", businessType = BusinessType.INSERT)
    @PostMapping
    public AjaxResult add(@RequestBody TComments tComments)
    {
        System.out.println(tComments);
        return toAjax(tCommentsService.insertTComments(tComments));
    }

    /**
     * 修改博客评论
     */
    @PreAuthorize("@ss.hasPermi('common:comments:edit')")
    @Log(title = "博客评论", businessType = BusinessType.UPDATE)
    @PutMapping
    public AjaxResult edit(@RequestBody TComments tComments)
    {
        return toAjax(tCommentsService.updateTComments(tComments));
    }

    /**
     * 删除博客评论
     */
    @PreAuthorize("@ss.hasPermi('common:comments:remove')")
    @Log(title = "博客评论", businessType = BusinessType.DELETE)
	@DeleteMapping("/{commentIds}")
    public AjaxResult remove(@PathVariable Long[] commentIds)
    {
        return toAjax(tCommentsService.deleteTCommentsByCommentIds(commentIds));
    }
}
