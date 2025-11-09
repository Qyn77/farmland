package com.ruoyi.blog.service;


import com.ruoyi.blog.domain.BBook;
import com.ruoyi.blog.domain.TCategories;

import java.util.List;

/**
 * 书籍Service接口
 *
 * @author ruoyi
 * @date 2025-03-01
 */
public interface IBBookService {
    /**
     * 查询博客类型
     *
     * @param num 博客类型主键
     * @return 博客类型
     */
    public BBook selectBBookByNum(int num);


    /**
     * 新增博客类型
     *
     * @param book 博客类型
     * @return 结果
     */
    public int insertBBook(BBook book);

    /**
     * 修改博客类型
     *
     * @param book 博客类型
     * @return 结果
     */
    public int updateBBook(BBook book);

    /**
     * 删除博客类型信息
     *
     * @param num 博客类型主键
     * @return 结果
     */
    public int deleteBBookByNum(int num);
}
