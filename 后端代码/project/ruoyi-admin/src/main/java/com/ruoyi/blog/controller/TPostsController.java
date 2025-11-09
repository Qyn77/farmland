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
import com.ruoyi.blog.service.ITPostsService;
import com.ruoyi.common.utils.poi.ExcelUtil;
import com.ruoyi.common.core.page.TableDataInfo;

/**
 * 记录博客Controller
 * 
 * @author ruoyi
 *
 */
@RestController
@RequestMapping("/posts/posts")
public class TPostsController extends BaseController
{
    @Autowired
    private ITPostsService tPostsService;

    /**
     * 查询记录博客列表
     */
    @PreAuthorize("@ss.hasPermi('posts:posts:list')")
    @GetMapping("/list")
    public TableDataInfo list() {
        // 从服务层获取 TPosts 列表
        List<TPosts> list = tPostsService.selectTPostsList();

        // 将 TPosts 转换为 TPostsVO，并将 postId 转换为 String
        List<TPostsVO> postIdVOList = list.stream()
                .map(tPosts -> {
                    TPostsVO postIdVO = new TPostsVO();
                    postIdVO.setId(tPosts.getId());
                    postIdVO.setCreateTime(tPosts.getCreateTime());
                    // 将 postId 转换为 String
                    postIdVO.setPostId(String.valueOf(tPosts.getPostId()));
                    postIdVO.setUserId(tPosts.getUserId());
                    postIdVO.setTitle(tPosts.getTitle());
                    postIdVO.setContent(tPosts.getContent());
                    postIdVO.setCategoryId(tPosts.getCategoryId());
                    postIdVO.setLikes(tPosts.getLikes());
                    postIdVO.setCollects(tPosts.getCollects());
                    return postIdVO;
                })
                .collect(Collectors.toList());

        // 返回包含 TPostsVO 的 TableDataInfo
        return getDataTable(postIdVOList);
    }
    /**
     * 导出记录博客列表
     */
    @PreAuthorize("@ss.hasPermi('posts:posts:export')")
    @Log(title = "记录博客", businessType = BusinessType.EXPORT)
    @PostMapping("/export")
    public void export(HttpServletResponse response )
    {
        List<TPosts> list = tPostsService.selectTPostsList();
        ExcelUtil<TPosts> util = new ExcelUtil<TPosts>(TPosts.class);
        util.exportExcel(response, list, "记录博客数据");
    }

    /**
     * 获取记录博客详细信息
     *
     */
    @PreAuthorize("@ss.hasPermi('posts:posts:query')")
    @GetMapping(value = "/{postId}")
    public AjaxResult getInfo(@PathVariable("postId") String postId)
    {

        //转成long类型的number
        long number = Long.parseLong(postId);
        return success(tPostsService.selectTPostsByPostId(number));
    }

    /**
     * 新增记录博客
     */
    @PreAuthorize("@ss.hasPermi('posts:posts:add')")
    @Log(title = "记录博客", businessType = BusinessType.INSERT)
    @PostMapping
    public AjaxResult add(@RequestBody TPosts tPosts)
    {
        return toAjax(tPostsService.insertTPosts(tPosts));
    }

    /**
     * 修改记录博客
     */
    @PreAuthorize("@ss.hasPermi('posts:posts:edit')")
    @Log(title = "记录博客", businessType = BusinessType.UPDATE)
    @PutMapping
    public AjaxResult edit(@RequestBody TPosts tPosts)
    {
        return toAjax(tPostsService.updateTPosts(tPosts));
    }

    /**
     * 删除记录博客
     */
    @PreAuthorize("@ss.hasPermi('posts:posts:remove')")
    @Log(title = "记录博客", businessType = BusinessType.DELETE)
	@DeleteMapping("/{postId}")
    public AjaxResult remove(@PathVariable Long postId)
    {
        return toAjax(tPostsService.deleteTPostsByPostId(postId));
    }

    /**
     * 根据userid查询博客
     */
    @PreAuthorize("@ss.hasPermi('posts:posts:research')")
    @Log(title = "记录博客", businessType = BusinessType.DELETE)
    @GetMapping("/search/{userId}")
    public TableDataInfo list(@PathVariable("userId") Long userId)
    {
        // 从服务层获取 TPosts 列表
        List<TPosts> list = tPostsService.selectTPostsByUserId(userId);

        // 将 TPosts 转换为 TPostsVO，并将 postId 转换为 String
        List<TPostsVO> postIdVOList = list.stream()
                .map(tPosts -> {
                    TPostsVO postIdVO = new TPostsVO();
                    postIdVO.setId(tPosts.getId());
                    // 将 postId 转换为 String
                    postIdVO.setPostId(String.valueOf(tPosts.getPostId()));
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

    /**
     * 修改记录博客
     */
    @PreAuthorize("@ss.hasPermi('posts:posts:edit')")
    @Log(title = "记录博客", businessType = BusinessType.UPDATE)
    @PutMapping("/update")
    public AjaxResult update(@RequestBody BlogRequest blogRequest)
    {

        return toAjax(tPostsService.insertLikes(blogRequest));
    }


}
