package com.ruoyi.news.service;

import com.ruoyi.news.domain.NTable;
import java.util.List;

/**
 * 新闻表Service接口
 * 
 * @author ruoyi
 */
public interface INTableService 
{
    /**
     * 查询新闻表
     * 
     * @param id 新闻表主键
     * @return 新闻表
     */
    public NTable selectNTableById(Long id);

    /**
     * 根据nId查询新闻表
     * 
     * @param nId 新闻ID
     * @return 新闻表
     */
    public NTable selectNTableByNId(Integer nId);

    /**
     * 查询新闻表列表
     * 
     * @param nTable 新闻表
     * @return 新闻表集合
     */
    public List<NTable> selectNTableList(NTable nTable);

    /**
     * 新增新闻表
     * 
     * @param
     * @return 结果
     */
    public int insertNTable();

    /**
     * 修改新闻表
     * 
     * @param
     * @return 结果
     */
    public int updateNTable();

    /**
     * 批量删除新闻表
     * 
     * @param ids 需要删除的新闻表主键集合
     * @return 结果
     */
    public int deleteNTableByIds(Long[] ids);

    /**
     * 删除新闻表信息
     * 
     * @param id 新闻表主键
     * @return 结果
     */
    public int deleteNTableById(Long id);
} 