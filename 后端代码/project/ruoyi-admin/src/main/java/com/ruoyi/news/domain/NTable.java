package com.ruoyi.news.domain;

import com.ruoyi.common.annotation.Excel;
import com.ruoyi.common.core.domain.BaseEntity;

public class NTable extends BaseEntity {
    private static final long serialVersionUID = 1L;

    //id
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private long nId;


    //新闻标题
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private String title;

    //新闻内容
    @Excel(name = "${comment}", readConverterExp = "$column.readConverterExp()")
    private String content;


    //主键
    private Long id;

    public NTable(long serialVersionUID, long nId, String title, String content, Long id) {
        this.nId = nId;
        this.title = title;
        this.content = content;
        this.id = id;
    }

    // Getter 和 Setter 方法
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }
    public NTable() {
    }

    public NTable( String title, String content) {

        this.title = title;
        this.content = content;

    }



    public NTable(long nId, String title, String content) {

        this.nId = nId;
        this.title = title;
        this.content = content;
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
     * @return content
     */
    public String getContent() {
        return content;
    }

    /**
     * 设置
     * @param content
     */
    public void setContent(String content) {
        this.content = content;
    }

    public String toString() {
        return "NTable{, title = " + title + ", content = " + content + "}";
    }

    /**
     * 获取
     * @return nId
     */
    public long getNId() {
        return nId;
    }

    /**
     * 设置
     * @param nId
     */
    public void setNId(long nId) {
        this.nId = nId;
    }
}
