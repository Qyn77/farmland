package com.ruoyi.blog.service;

import java.util.List;

import com.ruoyi.blog.domain.BlogRequest;
import com.ruoyi.blog.domain.TPosts;
import com.ruoyi.blog.domain.TUsers;

/**
 * 博客Service接口
 * 
 * @author ruoyi
 * @date 2025-03-01
 */
public interface ITUsersService 
{
    /**
     * 查询博客
     * 
     * @param userId 博客主键
     * @return 博客
     */
    public TUsers selectTUsersByUserId(Long userId);

    /**
     * 查询博客列表
     * 
     * @param
     * @return 博客集合
     */
    public List<TUsers> selectTUsersList( );

    /**
     * 新增博客
     * 
     * @param blogRequest 博客
     * @return 结果
     */
    public int insertTUsers(BlogRequest blogRequest);

    /**
     * 修改博客
     * 
     * @param tUsers 博客
     * @return 结果
     */
    public int updateTUsers(TUsers tUsers);

    /**
     * 批量删除博客
     * 
     * @param userIds 需要删除的博客主键集合
     * @return 结果
     */
    public int deleteTUsersByUserIds(Long[] userIds);

    /**
     * 删除博客信息
     * 
     * @param userId 博客主键
     * @return 结果
     */
    public int deleteTUsersByUserId(Long userId);

    /**
     * 收藏博客
     *
     * @param
     * @return 结果
     */
    public int collectBlog(String collect,Long userId);

    /**
     * 我的收藏
     *
     * @param
     * @return 结果
     */
    public List<TPosts> searchCollects(Long userId);
}
