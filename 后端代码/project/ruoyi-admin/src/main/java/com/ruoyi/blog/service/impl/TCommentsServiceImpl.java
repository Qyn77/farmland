package com.ruoyi.blog.service.impl;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.ruoyi.blog.mapper.TCommentsMapper;
import com.ruoyi.blog.domain.TComments;
import com.ruoyi.blog.service.ITCommentsService;

/**
 * 博客评论Service业务层处理
 * 
 * @author ruoyi
 * @date 2025-03-01
 */
@Service
public class TCommentsServiceImpl implements ITCommentsService 
{
    @Autowired
    private TCommentsMapper tCommentsMapper;

    /**
     * 查询博客评论
     * 
     * @param postId 博客评论主键
     * @return 博客评论
     */
    @Override
    public List<TComments> selectTCommentsByPostId(Long postId)
    {
        return tCommentsMapper.selectTCommentsByPostId(postId);
    }

    /**
     * 查询博客评论列表
     * 
     * @param tComments 博客评论
     * @return 博客评论
     */
    @Override
    public List<TComments> selectTCommentsList(TComments tComments)
    {
        return tCommentsMapper.selectTCommentsList(tComments);
    }

    /**
     * 新增博客评论
     * 
     * @param tComments 博客评论
     * @return 结果
     */
    @Override
    public int insertTComments(TComments tComments)
    {
        return tCommentsMapper.insertTComments(tComments);
    }

    /**
     * 修改博客评论
     * 
     * @param tComments 博客评论
     * @return 结果
     */
    @Override
    public int updateTComments(TComments tComments)
    {
        return tCommentsMapper.updateTComments(tComments);
    }

    /**
     * 批量删除博客评论
     * 
     * @param commentIds 需要删除的博客评论主键
     * @return 结果
     */
    @Override
    public int deleteTCommentsByCommentIds(Long[] commentIds)
    {
        return tCommentsMapper.deleteTCommentsByCommentIds(commentIds);
    }

    /**
     * 删除博客评论信息
     * 
     * @param commentId 博客评论主键
     * @return 结果
     */
    @Override
    public int deleteTCommentsByCommentId(Long commentId)
    {
        return tCommentsMapper.deleteTCommentsByCommentId(commentId);
    }
}
