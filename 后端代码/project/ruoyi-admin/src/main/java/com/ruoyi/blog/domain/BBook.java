package com.ruoyi.blog.domain;

import com.ruoyi.common.annotation.Excel;
import com.ruoyi.common.core.domain.BaseEntity;

public class BBook extends BaseEntity {
    private static final long serialVersionUID = 1L;
    //类型id（主键）
    private int id;
    //章节数
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private int num;


    //标题
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private String title;

    //内容
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private String body;


    public BBook() {
    }

    public BBook(long serialVersionUID, int id, int num, String title, String body) {
        this.id = id;
        this.num = num;
        this.title = title;
        this.body = body;
    }

    /**
     * 获取
     * @return id
     */
    public int getId() {
        return id;
    }

    /**
     * 设置
     * @param id
     */
    public void setId(int id) {
        this.id = id;
    }

    /**
     * 获取
     * @return num
     */
    public int getNum() {
        return num;
    }

    /**
     * 设置
     * @param num
     */
    public void setNum(int num) {
        this.num = num;
    }

    /**
     * 获取
     * @return title
     */
    public String getTitle() {
        return title;
    }

    /**
     * 设置
     * @param title
     */
    public void setTitle(String title) {
        this.title = title;
    }

    /**
     * 获取
     * @return body
     */
    public String getBody() {
        return body;
    }

    /**
     * 设置
     * @param body
     */
    public void setBody(String body) {
        this.body = body;
    }

    public String toString() {
        return "BBook{serialVersionUID = " + serialVersionUID + ", id = " + id + ", num = " + num + ", title = " + title + ", body = " + body + "}";
    }
}
