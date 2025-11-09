package com.ruoyi.blog.controller;

import java.util.List;
import java.util.stream.Collectors;
import javax.servlet.http.HttpServletResponse;

import com.ruoyi.blog.domain.BlogRequest;
import com.ruoyi.blog.domain.TPosts;
import com.ruoyi.blog.domain.TPostsVO;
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
import com.ruoyi.blog.domain.TUsers;
import com.ruoyi.blog.service.ITUsersService;
import com.ruoyi.common.utils.poi.ExcelUtil;
import com.ruoyi.common.core.page.TableDataInfo;

/**
 * 博客Controller
 * 
 * @author ruoyi
 *
 */
@RestController
@RequestMapping("/blog/blog")
public class TUsersController extends BaseController
{
    @Autowired
    private ITUsersService tUsersService;

    /**
     * 查询博客列表
     */
    @PreAuthorize("@ss.hasPermi('blog:blog:list')")
    @GetMapping("/list")
    public TableDataInfo list( )
    {
        startPage();
        List<TUsers> list = tUsersService.selectTUsersList();
        return getDataTable(list);
    }

    /**
     * 导出博客列表
     */
    @PreAuthorize("@ss.hasPermi('blog:blog:export')")
    @Log(title = "博客", businessType = BusinessType.EXPORT)
    @PostMapping("/export")
    public void export(HttpServletResponse response, TUsers tUsers)
    {
        List<TUsers> list = tUsersService.selectTUsersList();
        ExcelUtil<TUsers> util = new ExcelUtil<TUsers>(TUsers.class);
        util.exportExcel(response, list, "博客数据");
    }

    /**
     * 获取博客详细信息
     */
    @PreAuthorize("@ss.hasPermi('blog:blog:query')")
    @GetMapping(value = "/{userId}")
    public AjaxResult getInfo(@PathVariable("userId") Long userId)
    {
        return success(tUsersService.selectTUsersByUserId(userId));
    }

    /**
     * 新增博客
     */
    @PreAuthorize("@ss.hasPermi('blog:blog:add')")
    @Log(title = "博客", businessType = BusinessType.INSERT)
    @PostMapping
    public AjaxResult add(@RequestBody BlogRequest blogRequest)
    {
        System.out.println(blogRequest);
        return toAjax(tUsersService.insertTUsers(blogRequest));
    }

    /**
     * 修改博客
     */
    @PreAuthorize("@ss.hasPermi('blog:blog:edit')")
    @Log(title = "博客", businessType = BusinessType.UPDATE)
    @PutMapping
    public AjaxResult edit(@RequestBody TUsers tUsers)
    {
        return toAjax(tUsersService.updateTUsers(tUsers));
    }

    /**
     * 删除博客
     */
    @PreAuthorize("@ss.hasPermi('blog:blog:remove')")
    @Log(title = "博客", businessType = BusinessType.DELETE)
	@DeleteMapping("/{userIds}")
    public AjaxResult remove(@PathVariable Long[] userIds)
    {
        return toAjax(tUsersService.deleteTUsersByUserIds(userIds));
    }


    /**
     * 获取我的收藏
     */
    @PreAuthorize("@ss.hasPermi('blog:blog:query')")
    @GetMapping(value = "collect/{userId}")
    public TableDataInfo searchCollect(@PathVariable("userId") Long userId)
    {
        List<TPosts> list = tUsersService.searchCollects(userId);
        // 将 TPosts 转换为 TPostsVO，并将 postId 转换为 String
        List<TPostsVO> postIdVOList = list.stream()
                .map(tPosts -> {
                    TPostsVO postIdVO = new TPostsVO();
                    postIdVO.setId(tPosts.getId());
                    String  postId = tPosts.getPostId().toString();
                    // 将 postId 转换为 String
                    postIdVO.setPostId(postId);
                    postIdVO.setUserId(tPosts.getUserId());
                    postIdVO.setTitle(tPosts.getTitle());
                    postIdVO.setContent(tPosts.getContent());
                    postIdVO.setCategoryId(tPosts.getCategoryId());
                    postIdVO.setLikes(tPosts.getLikes());
                    postIdVO.setCollects(tPosts.getCollects());
                    postIdVO.setCreateTime(tPosts.getCreateTime());
                    return postIdVO;
                })
                .collect(Collectors.toList());
        return getDataTable(postIdVOList);
    }

}
