package com.ruoyi.blog.mapper;

import java.util.List;

import com.ruoyi.blog.domain.TPosts;

import org.apache.ibatis.annotations.Mapper;

/**
 * 记录博客Mapper接口
 * 
 * @author ruoyi
 * @date 2025-03-01
 */
@Mapper
public interface TPostsMapper 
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
     * 删除记录博客
     * 
     * @param postId 记录博客主键
     * @return 结果
     */
    public int deleteTPostsByPostId(Long postId);

    /**
     * 批量删除记录博客
     * 
     * @param postIds 需要删除的数据主键集合
     * @return 结果
     */
    public int deleteTPostsByPostIds(Long[] postIds);


    public List<TPosts> selectTPostsByUserIds(Long[] collectIds);
}
