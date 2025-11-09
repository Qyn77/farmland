package com.ruoyi.blog.domain;

import java.util.Date;

import com.fasterxml.jackson.annotation.JsonFormat;
import org.apache.commons.lang3.builder.ToStringBuilder;
import org.apache.commons.lang3.builder.ToStringStyle;
import com.ruoyi.common.annotation.Excel;
import com.ruoyi.common.core.domain.BaseEntity;

/**
 * 记录博客对象 t_posts
 *
 * @author ruoyi
 * @date 2025-03-01
 */
public class TPostsVO extends BaseEntity
{
    private static final long serialVersionUID = 1L;


    //主键
    private Integer id;
    //博客id
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private String postId;

    //账号id
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private Long userId;

    //标题
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private String title;

    //文章内容
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private String content;

    //点赞数
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private int likes;

    //收藏数
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private int collects;

    //类型id
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private int categoryId;

    //创建时间
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    @JsonFormat(pattern = "yyyy-MM-dd' 'HH:mm:ss", timezone = "GMT+8")
    private Date createTime;

    public TPostsVO() {
    }


    public TPostsVO(Integer id, String postId, Long userId, String title, String content, int likes, int collects, int categoryId, Date createTime) {

        this.id = id;
        this.postId = postId;
        this.userId = userId;
        this.title = title;
        this.content = content;
        this.likes = likes;
        this.collects = collects;
        this.categoryId = categoryId;
        this.createTime = createTime;
    }

    public void setPostId(String postId)
    {
        this.postId = postId;
    }

    public String getPostId()
    {
        return postId;
    }
    public void setUserId(Long userId)
    {
        this.userId = userId;
    }

    public Long getUserId()
    {
        return userId;
    }
    public void setTitle(String title)
    {
        this.title = title;
    }

    public String getTitle()
    {
        return title;
    }
    public void setContent(String content)
    {
        this.content = content;
    }

    public String getContent()
    {
        return content;
    }
    public void setCategoryId(int categoryId)
    {
        this.categoryId = categoryId;
    }

    public int getCategoryId()
    {
        return categoryId;
    }
    public void setLikes(int likes)
    {
        this.likes = likes;
    }

    public int getLikes()
    {
        return likes;
    }
    public void setId(int id)
    {
        this.id = id;
    }

    public int getId()
    {
        return id;
    }

    public void setCollects(int collects)
    {
        this.collects = collects;
    }

    public int getCollects()
    {
        return collects;
    }
    @Override
    public String toString() {
        return new ToStringBuilder(this,ToStringStyle.MULTI_LINE_STYLE)
                .append("id",getId())
                .append("postId", getPostId())
                .append("userId", getUserId())
                .append("title", getTitle())
                .append("content", getContent())
                .append("categoryId", getCategoryId())
                .append("likes",getLikes())
                .append("collect",getCollects())
                .toString();
    }


    /**
     * 获取
     * @return createTime
     */
    public Date getCreateTime() {
        return createTime;
    }

    /**
     * 设置
     * @param createTime
     */
    public void setCreateTime(Date createTime) {
        this.createTime = createTime;
    }
}
