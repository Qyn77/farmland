package com.ruoyi.blog.domain;

import org.apache.commons.lang3.builder.ToStringBuilder;
import org.apache.commons.lang3.builder.ToStringStyle;
import com.ruoyi.common.annotation.Excel;
import com.ruoyi.common.core.domain.BaseEntity;

/**
 * 博客对象 t_users
 * 
 * @author ruoyi
 * @date 2025-03-01
 */
public class TUsers extends BaseEntity
{

    private static final long serialVersionUID = 1L;

    //用户id（主键）
    private Long userId;

    //收藏（以逗号隔开，再拆回来）
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private String collect;

    //账号姓名
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private String username;


    public void setUserId(Long userId)
    {
            this.userId = userId;

    }

    public Long getUserId()
    {
        return userId;
    }
    public void setCollect(String collect)
    {
        this.collect = collect;
    }

    public String getCollect()
    {
        return collect;
    }
    public void setUsername(String username) 
    {
        this.username = username;
    }

    public String getUsername() 
    {
        return username;
    }

    @Override
    public String toString() {
        return new ToStringBuilder(this,ToStringStyle.MULTI_LINE_STYLE)
            .append("userId", getUserId())
            .append("username", getUsername())
            .append("collect",getCollect())
            .toString();
    }
}
