package com.ruoyi.news.mapper;

import java.util.List;
import com.ruoyi.news.domain.NTable;
import org.apache.ibatis.annotations.Mapper;

/**
 * 新闻表Mapper接口
 * 
 * @author ruoyi
 */
@Mapper
public interface NTableMapper 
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
     * @param nTable 新闻表
     * @return 结果
     */
    public int insertNTable(NTable nTable);

    /**
     * 修改新闻表
     * 
     * @param nTable 新闻表
     * @return 结果
     */
    public int updateNTable(NTable nTable);

    /**
     * 删除新闻表
     * 
     * @param id 新闻表主键
     * @return 结果
     */
    public int deleteNTableById(Long id);

    /**
     * 批量删除新闻表
     * 
     * @param ids 需要删除的数据主键集合
     * @return 结果
     */
    public int deleteNTableByIds(Long[] ids);
} 