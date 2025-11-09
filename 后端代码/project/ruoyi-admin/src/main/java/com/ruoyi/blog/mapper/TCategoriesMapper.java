package com.ruoyi.blog.mapper;

import java.util.List;
import com.ruoyi.blog.domain.TCategories;
import org.apache.ibatis.annotations.Mapper;

/**
 * 博客类型Mapper接口
 * 
 * @author ruoyi
 * @date 2025-03-01
 */
@Mapper
public interface TCategoriesMapper 
{
    /**
     * 查询博客类型
     * 
     * @param categoryId 博客类型主键
     * @return 博客类型
     */
    public TCategories selectTCategoriesByCategoryId(Long categoryId);

    /**
     * 查询博客类型列表
     * 
     * @param tCategories 博客类型
     * @return 博客类型集合
     */
    public List<TCategories> selectTCategoriesList(TCategories tCategories);

    /**
     * 新增博客类型
     * 
     * @param tCategories 博客类型
     * @return 结果
     */
    public int insertTCategories(TCategories tCategories);

    /**
     * 修改博客类型
     * 
     * @param tCategories 博客类型
     * @return 结果
     */
    public int updateTCategories(TCategories tCategories);

    /**
     * 删除博客类型
     * 
     * @param categoryId 博客类型主键
     * @return 结果
     */
    public int deleteTCategoriesByCategoryId(Long categoryId);

    /**
     * 批量删除博客类型
     * 
     * @param categoryIds 需要删除的数据主键集合
     * @return 结果
     */
    public int deleteTCategoriesByCategoryIds(Long[] categoryIds);
}
