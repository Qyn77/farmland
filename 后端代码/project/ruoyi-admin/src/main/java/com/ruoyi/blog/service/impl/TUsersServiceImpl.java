package com.ruoyi.blog.service.impl;

import java.util.List;
import java.util.Optional;

import com.ruoyi.MachineIdUtils;
import com.ruoyi.SnowFlakeUtils;
import com.ruoyi.blog.domain.BlogRequest;
import com.ruoyi.blog.domain.TPosts;
import com.ruoyi.blog.mapper.TPostsMapper;
import com.ruoyi.common.core.domain.entity.SysUser;
import com.ruoyi.common.core.domain.model.LoginUser;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.ruoyi.blog.mapper.TUsersMapper;
import com.ruoyi.blog.domain.TUsers;
import com.ruoyi.blog.service.ITUsersService;
import org.springframework.transaction.annotation.Transactional;

import static com.ruoyi.common.utils.SecurityUtils.getLoginUser;
//todo：还要新建一个文本传输的接口和对象。

/**
 * 博客Service业务层处理
 *
 * @author ruoyi
 * @date 2025-03-01
 */
@Service
public class TUsersServiceImpl implements ITUsersService {
    @Autowired
    private TUsersMapper tUsersMapper;

    @Autowired
    private TPostsMapper tPostsMapper;


    /**
     * 查询博客
     *
     * @param userId 博客主键
     * @return 博客
     */
    @Override
    public TUsers selectTUsersByUserId(Long userId) {
        return tUsersMapper.selectTUsersByUserId(userId);
    }

    /**
     * 查询博客列表
     *
     * @param
     * @return 博客
     */
    @Override
    public List<TUsers> selectTUsersList( ) {
        return tUsersMapper.selectTUsersList();
    }

    /**
     * 新增博客
     *
     * @param blogRequest 博客
     * @return 结果
     */
    @Override
    @Transactional
    public int insertTUsers(BlogRequest blogRequest) {
        LoginUser loginUser = getLoginUser();
        TUsers tUsers = new TUsers();
        TPosts tPosts = new TPosts();
        tUsers.setCollect(blogRequest.getCollect());
        tUsers.setUserId(loginUser.getUserId());
        tUsers.setUsername(blogRequest.getUsername());

        List<TUsers> tUsers1 = tUsersMapper.selectTUsersList();
         // 检查 tUsers 的 username 是否已经存在于 tUsers1 列表中
        Optional<TUsers> existingUser = tUsers1.stream()
                .filter(user -> user.getUsername().equals(tUsers.getUsername()))
                .findFirst();

        if (existingUser.isPresent()) {
            // 如果用户名已存在，设置与匹配用户相同的 userId
            tUsers.setUserId(existingUser.get().getUserId());
            System.out.println("用户名已存在");
        } else {
            // 如果用户名不存在，插入新的用户记录
            tUsersMapper.insertTUsers(tUsers);
        }
        //post
        Long machine = MachineIdUtils.getMachineIdFromMacAddress();
        SnowFlakeUtils snowFlakeUtils = new SnowFlakeUtils(machine);
        Long postId = snowFlakeUtils.generateId();

        tPosts.setUserId(tUsers.getUserId());
        tPosts.setPostId(postId);
        tPosts.setCollects(blogRequest.getCollects());
        tPosts.setLikes(blogRequest.getLikes());
        tPosts.setContent(blogRequest.getContent());
        tPosts.setTitle(blogRequest.getTitle());
        tPosts.setCategoryId(blogRequest.getCategoryId());
        tPosts.setCreateTime(blogRequest.getCreateTime());
        return tPostsMapper.insertTPosts(tPosts);
    }

    /**
     * 修改博客
     *
     * @param tUsers 博客
     * @return 结果
     */
    @Override
    public int updateTUsers(TUsers tUsers) {
        return tUsersMapper.updateTUsers(tUsers);
    }

    /**
     * 批量删除博客
     *
     * @param userIds 需要删除的博客主键
     * @return 结果
     */
    @Override
    public int deleteTUsersByUserIds(Long[] userIds) {
        return tUsersMapper.deleteTUsersByUserIds(userIds);
    }

    /**
     * 删除博客信息
     *
     * @param userId 博客主键
     * @return 结果
     */
    @Override
    public int deleteTUsersByUserId(Long userId) {
        return tUsersMapper.deleteTUsersByUserId(userId);
    }


    /**
     * 记录收藏博客
     *
     * @param collect,userId 博客主键
     * @return 结果
     */
    @Override
    public int collectBlog(String collect, Long userId) {
        TUsers tUsers = selectTUsersByUserId(userId);
        String collect2 = tUsers.getCollect();
        if (collect2 != null){
        collect2 = collect2 + "," + collect;}
        else {collect2=collect;}
        tUsers.setCollect(collect2);

       return tUsersMapper.updateTUsers(tUsers);
    }


    /**
     * 我收藏的博客
     *
     * @param userId 博客主键
     * @return 结果
     */
    @Override
    public List<TPosts> searchCollects(Long userId) {
        TUsers tUsers = selectTUsersByUserId(userId);
        String collect = tUsers.getCollect();

        // 将 collect 以逗号为间隔切割成字符串数组
        String[] collectStrings = collect.split(",");

        Long[] collectIds = new Long[collectStrings.length];
        for (int i = 0; i < collectStrings.length; i++) {
            collectIds[i] = Long.parseLong(collectStrings[i].trim());
            System.out.println("收藏博客:"+collectIds[i]);
        }

        return  tPostsMapper.selectTPostsByUserIds(collectIds);
    }


}
