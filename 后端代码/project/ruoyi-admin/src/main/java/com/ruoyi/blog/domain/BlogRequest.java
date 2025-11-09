package com.ruoyi.blog.domain;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.ruoyi.common.annotation.Excel;
import com.ruoyi.common.core.domain.BaseEntity;

import java.util.Date;

public class BlogRequest extends BaseEntity {

    private static final long serialVersionUID = 1L;

    // 收藏（以逗号隔开，再拆回来）
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private String collect;

    // 账号姓名
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private String username;

    // 标题
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private String title;

    // 文章内容
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private String content;

    // 点赞数
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private int likes;

    // 收藏数
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private int collects;

    // post-id
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private Long postId;

    // user-id
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private Long userId;

    // 类型id
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private int categoryId;

    //创建时间
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss", timezone = "GMT+8")
    private Date createTime;


    // 添加无参构造函数
    public BlogRequest() {
    }

    // 原有的带参数构造函数
    public BlogRequest(long serialVersionUID, String collect, String username, String title, String content, int likes, int collects, Long postId, Long userId, int categoryId) {

        this.collect = collect;
        this.username = username;
        this.title = title;
        this.content = content;
        this.likes = likes;
        this.collects = collects;
        this.postId = postId;
        this.userId = userId;
        this.categoryId = categoryId;
    }

    public BlogRequest( String collect, String username, String title, String content, int likes, int collects, Long postId, Long userId, int categoryId, Date createTime) {

        this.collect = collect;
        this.username = username;
        this.title = title;
        this.content = content;
        this.likes = likes;
        this.collects = collects;
        this.postId = postId;
        this.userId = userId;
        this.categoryId = categoryId;
        this.createTime = createTime;
    }

    // Getter 和 Setter 方法
    public String getCollect() {
        return collect;
    }

    public void setCollect(String collect) {
        this.collect = collect;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public int getLikes() {
        return likes;
    }

    public void setLikes(int likes) {
        this.likes = likes;
    }

    public int getCollects() {
        return collects;
    }

    public void setCollects(int collects) {
        this.collects = collects;
    }

    public int getCategoryId() {
        return categoryId;
    }

    public void setCategoryId(int categoryId) {
        this.categoryId = categoryId;
    }

    @Override
    public String toString() {
        return "BlogRequest{" +
                "serialVersionUID=" + serialVersionUID +
                ", collect='" + collect + '\'' +
                ", username='" + username + '\'' +
                ", title='" + title + '\'' +
                ", content='" + content + '\'' +
                ", likes=" + likes +
                ", collects=" + collects +
                ", categoryId=" + categoryId +
                '}';
    }

    /**
     * 获取
     * @return postId
     */
    public Long getPostId() {
        return postId;
    }

    /**
     * 设置
     * @param postId
     */
    public void setPostId(Long postId) {
        this.postId = postId;
    }

    /**
     * 获取
     * @return userId
     */
    public Long getUserId() {
        return userId;
    }

    /**
     * 设置
     * @param userId
     */
    public void setUserId(Long userId) {
        this.userId = userId;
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