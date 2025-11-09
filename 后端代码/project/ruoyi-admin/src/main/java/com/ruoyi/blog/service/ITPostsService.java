package com.ruoyi.blog.service;

import java.util.List;

import com.ruoyi.blog.domain.BlogRequest;
import com.ruoyi.blog.domain.TPosts;


/**
 * 记录博客Service接口
 * 
 * @author ruoyi
 * @date 2025-03-01
 */
public interface ITPostsService 
{
    /**
     * 查询记录博客
     * 
     * @param postId 记录博客主键
     * @return 记录博客
     */
    public TPosts selectTPostsByPostId(Long postId);


    /**
     * 查询记录博客
     *
     * @param userId 记录博客主键
     * @return 记录博客
     */
    public List<TPosts> selectTPostsByUserId(Long userId);

    /**
     * 查询记录博客列表
     * 
     * @param
     * @return 记录博客集合
     */
    public List<TPosts> selectTPostsList( );


    /**
     * 新增记录博客
     * 
     * @param tPosts 记录博客
     * @return 结果
     */
    public int insertTPosts(TPosts tPosts);

    /**
     * 修改记录博客
     * 
     * @param tPosts 记录博客
     * @return 结果
     */
    public int updateTPosts(TPosts tPosts);

    /**
     * 批量删除记录博客
     * 
     * @param postIds 需要删除的记录博客主键集合
     * @return 结果
     */
    public int deleteTPostsByPostIds(Long[] postIds);

    /**
     * 删除记录博客信息
     * 
     * @param postId 记录博客主键
     * @return 结果
     */
    public int deleteTPostsByPostId(Long postId);

    /**
     * 新增收藏/点赞
     *
     * @param blogRequest 记录博客主键
     * @return 结果
     */
    public int insertLikes(BlogRequest blogRequest);
}
