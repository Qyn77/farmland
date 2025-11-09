package com.ruoyi.blog.mapper;

import java.util.List;
import com.ruoyi.blog.domain.TComments;
import org.apache.ibatis.annotations.Mapper;

/**
 * 博客评论Mapper接口
 * 
 * @author ruoyi
 * @date 2025-03-01
 */
@Mapper
public interface TCommentsMapper 
{
    /**
     * 查询博客评论
     * 
     * @param postId 博客评论主键
     * @return 博客评论
     */
    public List<TComments> selectTCommentsByPostId(Long postId);

    /**
     * 查询博客评论列表
     * 
     * @param tComments 博客评论
     * @return 博客评论集合
     */
    public List<TComments> selectTCommentsList(TComments tComments);

    /**
     * 新增博客评论
     * 
     * @param tComments 博客评论
     * @return 结果
     */
    public int insertTComments(TComments tComments);

    /**
     * 修改博客评论
     * 
     * @param tComments 博客评论
     * @return 结果
     */
    public int updateTComments(TComments tComments);

    /**
     * 删除博客评论
     * 
     * @param commentId 博客评论主键
     * @return 结果
     */
    public int deleteTCommentsByCommentId(Long commentId);

    /**
     * 批量删除博客评论
     * 
     * @param commentIds 需要删除的数据主键集合
     * @return 结果
     */
    public int deleteTCommentsByCommentIds(Long[] commentIds);
}
