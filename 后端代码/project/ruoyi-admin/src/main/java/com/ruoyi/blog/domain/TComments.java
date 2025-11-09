package com.ruoyi.blog.domain;

import java.util.Date;
import com.fasterxml.jackson.annotation.JsonFormat;
import org.apache.commons.lang3.builder.ToStringBuilder;
import org.apache.commons.lang3.builder.ToStringStyle;
import com.ruoyi.common.annotation.Excel;
import com.ruoyi.common.core.domain.BaseEntity;

/**
 * 博客评论对象 t_comments
 * 
 * @author ruoyi
 * @date 2025-03-01
 */
public class TComments extends BaseEntity
{
    private static final long serialVersionUID = 1L;


    //评论id
    private Long commentId;


    //被评论文章
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private Long postId;


    //账号id
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private Long userId;


    //评论内容
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private String content;


    //创建索引
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private Long nums;

    //父评论id
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private Long father;
    //创建时间
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    @JsonFormat(pattern = "yyyy-MM-dd' 'HH:mm:ss", timezone = "GMT+8")
    private Date createTime;

    //回复nickname
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private String answer;

    //头像
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private String avatar;
    //昵称
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private String nickName;



    public TComments() {
    }


    public TComments( Long commentId, Long postId, Long userId, String content, Long nums, Long father, Date createTime, String answer, String avatar, String nickName) {

        this.commentId = commentId;
        this.postId = postId;
        this.userId = userId;
        this.content = content;
        this.nums = nums;
        this.father = father;
        this.createTime = createTime;
        this.answer = answer;
        this.avatar = avatar;
        this.nickName = nickName;
    }

    public void setCommentId(Long commentId) 
    {
        this.commentId = commentId;
    }

    public Long getCommentId() 
    {
        return commentId;
    }
    public void setPostId(Long postId) 
    {
        this.postId = postId;
    }

    public Long getPostId() 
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
    public void setContent(String content) 
    {
        this.content = content;
    }

    public String getContent() 
    {
        return content;
    }
    public void setNums(Long nums)
    {
        this.nums = nums;
    }

    public Long getNums()
    {
        return nums;
    }

    @Override
    public String toString() {
        return new ToStringBuilder(this,ToStringStyle.MULTI_LINE_STYLE)
            .append("commentId", getCommentId())
            .append("postId", getPostId())
            .append("userId", getUserId())
            .append("content", getContent())
            .append("nums", getNums())
            .toString();
    }

    /**
     * 获取
     * @return father
     */
    public Long getFather() {
        return father;
    }

    /**
     * 设置
     * @param father
     */
    public void setFather(Long father) {
        this.father = father;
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

    /**
     * 获取
     * @return avatar
     */
    public String getAvatar() {
        return avatar;
    }

    /**
     * 设置
     * @param avatar
     */
    public void setAvatar(String avatar) {
        this.avatar = avatar;
    }

    /**
     * 获取
     * @return nickName
     */
    public String getNickName() {
        return nickName;
    }

    /**
     * 设置
     * @param nickName
     */
    public void setNickName(String nickName) {
        this.nickName = nickName;
    }

    /**
     * 获取
     * @return answer
     */
    public String getAnswer() {
        return answer;
    }

    /**
     * 设置
     * @param answer
     */
    public void setAnswer(String answer) {
        this.answer = answer;
    }
}
