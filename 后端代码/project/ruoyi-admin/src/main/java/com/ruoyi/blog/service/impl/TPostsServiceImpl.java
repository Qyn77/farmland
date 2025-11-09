package com.ruoyi.blog.service.impl;

import java.util.List;
import java.util.Optional;

import com.ruoyi.blog.domain.BlogRequest;

import com.ruoyi.blog.domain.TUsers;
import com.ruoyi.blog.service.ITUsersService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.ruoyi.blog.mapper.TPostsMapper;
import com.ruoyi.blog.domain.TPosts;
import com.ruoyi.blog.service.ITPostsService;
import org.springframework.transaction.annotation.Transactional;

/**
 * 记录博客Service业务层处理
 * 
 * @author ruoyi
 * @date 2025-03-01
 */
@Service
public class TPostsServiceImpl implements ITPostsService 
{
    @Autowired
    private TPostsMapper tPostsMapper;
    @Autowired
    private ITUsersService tUsersService;

    /**
     * 查询记录博客
     * 
     * @param postId 记录博客主键
     * @return 记录博客
     */
    @Override
    public TPosts selectTPostsByPostId(Long postId)
    {
        return tPostsMapper.selectTPostsByPostId(postId);
    }

    /**
     * 查询记录博客
     *
     * @param userId 记录博客主键
     * @return 记录博客
     */
    @Override
    public List<TPosts> selectTPostsByUserId(Long userId)
    {
        return tPostsMapper.selectTPostsByUserId(userId);
    }

    /**
     * 查询记录博客列表
     * 
     * @param
     * @return 记录博客
     */
    @Override
    public List<TPosts> selectTPostsList( )
    {
        return tPostsMapper.selectTPostsList();
    }

    /**
     * 新增记录博客
     * 
     * @param tPosts 记录博客
     * @return 结果
     */
    @Override
    public int insertTPosts(TPosts tPosts)
    {
        return tPostsMapper.insertTPosts(tPosts);
    }

    /**
     * 修改记录博客
     * 
     * @param tPosts 记录博客
     * @return 结果
     */
    @Override
    public int updateTPosts(TPosts tPosts)
    {
        return tPostsMapper.updateTPosts(tPosts);
    }

    /**
     * 批量删除记录博客
     * 
     * @param postIds 需要删除的记录博客主键
     * @return 结果
     */
    @Override
    public int deleteTPostsByPostIds(Long[] postIds)
    {
        return tPostsMapper.deleteTPostsByPostIds(postIds);
    }

    /**
     * 删除记录博客信息
     * 
     * @param postId 记录博客主键
     * @return 结果
     */
    @Override
    public int deleteTPostsByPostId(Long postId)
    {
        return tPostsMapper.deleteTPostsByPostId(postId);
    }


    /**
     * 新增收藏/点赞
     *
     * @param blogRequest 记录博客主键
     * @return 结果
     */
    @Override
    @Transactional
    public int insertLikes(BlogRequest blogRequest) {
        TUsers tUsers = new TUsers();
        TPosts tPosts = new TPosts();
        tUsers.setUserId(blogRequest.getUserId());
        //post
        tPosts.setPostId(blogRequest.getPostId());
        tPosts.setLikes(blogRequest.getLikes());
        tPosts.setCollects(blogRequest.getCollects());

        List<TPosts> tPosts1 = tPostsMapper.selectTPostsList();
        // 检查 collects是否改变
        Optional<TPosts> existingUser = tPosts1.stream()
                .filter(post -> post.getCollects()==tPosts.getCollects())
                .findFirst();

        if (existingUser.isPresent()) {
            //相同直接不用改user
            System.out.println("用户没有收藏");
        } else {
            //操作user表修改我的收藏
            String collect = blogRequest.getPostId().toString();
            tUsersService.collectBlog(collect, blogRequest.getUserId());
        }

        //操作likes
        return tPostsMapper.updateTPosts(tPosts);
    }
}
