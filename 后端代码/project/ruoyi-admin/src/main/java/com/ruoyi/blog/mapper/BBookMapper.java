package com.ruoyi.blog.mapper;


import com.ruoyi.blog.domain.BBook;
import org.apache.ibatis.annotations.Mapper;

/**
 * 博客类型Mapper接口
 *
 * @author ruoyi
 * @date 2025-03-01
 */
@Mapper
public interface BBookMapper
{

    public BBook selectBBookByNum(int num);



    public int insertBBook(BBook book);


    public int updateBBook(BBook book);


    public int deleteBookByNum(int num);

}
