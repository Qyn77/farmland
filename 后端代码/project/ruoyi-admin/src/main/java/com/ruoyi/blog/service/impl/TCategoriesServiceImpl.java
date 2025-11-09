package com.ruoyi.blog.service.impl;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.ruoyi.blog.mapper.TCategoriesMapper;
import com.ruoyi.blog.domain.TCategories;
import com.ruoyi.blog.service.ITCategoriesService;

/**
 * 博客类型Service业务层处理
 * 
 * @author ruoyi
 * @date 2025-03-01
 */
@Service
public class TCategoriesServiceImpl implements ITCategoriesService 
{
    @Autowired
    private TCategoriesMapper tCategoriesMapper;

    /**
     * 查询博客类型
     * 
     * @param categoryId 博客类型主键
     * @return 博客类型
     */
    @Override
    public TCategories selectTCategoriesByCategoryId(Long categoryId)
    {
        return tCategoriesMapper.selectTCategoriesByCategoryId(categoryId);
    }

    /**
     * 查询博客类型列表
     * 
     * @param tCategories 博客类型
     * @return 博客类型
     */
    @Override
    public List<TCategories> selectTCategoriesList(TCategories tCategories)
    {
        return tCategoriesMapper.selectTCategoriesList(tCategories);
    }

    /**
     * 新增博客类型
     * 
     * @param tCategories 博客类型
     * @return 结果
     */
    @Override
    public int insertTCategories(TCategories tCategories)
    {
        return tCategoriesMapper.insertTCategories(tCategories);
    }

    /**
     * 修改博客类型
     * 
     * @param tCategories 博客类型
     * @return 结果
     */
    @Override
    public int updateTCategories(TCategories tCategories)
    {
        return tCategoriesMapper.updateTCategories(tCategories);
    }

    /**
     * 批量删除博客类型
     * 
     * @param categoryIds 需要删除的博客类型主键
     * @return 结果
     */
    @Override
    public int deleteTCategoriesByCategoryIds(Long[] categoryIds)
    {
        return tCategoriesMapper.deleteTCategoriesByCategoryIds(categoryIds);
    }

    /**
     * 删除博客类型信息
     * 
     * @param categoryId 博客类型主键
     * @return 结果
     */
    @Override
    public int deleteTCategoriesByCategoryId(Long categoryId)
    {
        return tCategoriesMapper.deleteTCategoriesByCategoryId(categoryId);
    }
}
