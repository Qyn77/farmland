package com.ruoyi.blog.mapper;

import java.util.List;
import com.ruoyi.blog.domain.TUsers;
import org.apache.ibatis.annotations.Mapper;

/**
 * 博客Mapper接口
 * 
 * @author ruoyi
 * @date 2025-03-01
 */
@Mapper
public interface TUsersMapper 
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
     * @param  博客
     * @return 博客集合
     */
    public List<TUsers> selectTUsersList( );

    /**
     * 新增博客
     * 
     * @param tUsers 博客
     * @return 结果
     */
    public int insertTUsers(TUsers tUsers);

    /**
     * 修改博客
     * 
     * @param tUsers 博客
     * @return 结果
     */
    public int updateTUsers(TUsers tUsers);

    /**
     * 删除博客
     * 
     * @param userId 博客主键
     * @return 结果
     */
    public int deleteTUsersByUserId(Long userId);

    /**
     * 批量删除博客
     * 
     * @param userIds 需要删除的数据主键集合
     * @return 结果
     */
    public int deleteTUsersByUserIds(Long[] userIds);
}
