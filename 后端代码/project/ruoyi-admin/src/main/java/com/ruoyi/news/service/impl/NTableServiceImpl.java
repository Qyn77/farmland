package com.ruoyi.news.service.impl;

import java.util.List;

import com.ruoyi.NewsTool;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.ruoyi.news.mapper.NTableMapper;
import com.ruoyi.news.domain.NTable;
import com.ruoyi.news.service.INTableService;

/**
 * 新闻表Service业务层处理
 *
 * @author ruoyi
 */
@Service
public class NTableServiceImpl implements INTableService
{
    @Autowired
    private NTableMapper nTableMapper;

    private NewsTool newsTool;

    /**
     * 查询新闻表
     *
     * @param id 新闻表主键
     * @return 新闻表
     */
    @Override
    public NTable selectNTableById(Long id)
    {
        return nTableMapper.selectNTableById(id);
    }

    /**
     * 根据nId查询新闻表
     *
     * @param nId 新闻ID
     * @return 新闻表
     */
    @Override
    public NTable selectNTableByNId(Integer nId)
    {
        return nTableMapper.selectNTableByNId(nId);
    }

    /**
     * 查询新闻表列表
     *
     * @param nTable 新闻表
     * @return 新闻表
     */
    @Override
    public List<NTable> selectNTableList(NTable nTable)
    {
        return nTableMapper.selectNTableList(nTable);
    }


    /**
     * 新增新闻表
     *
     * @param
     * @return 结果
     */
    @Override
    public int insertNTable( ) {
        // 调用 NewsTool 获取新闻列表
        List<NTable> nTables = newsTool.executeWithRetry();

        if (nTables == null || nTables.isEmpty()) {
            System.err.println("没有获取到新闻数据");
            return 0;
        }
        int count = 0;
        for (NTable news : nTables) {
            // 插入每条新闻到数据库
            news.setNId(count);
            System.out.println(news);
            int result = nTableMapper.insertNTable(news);
            if (result > 0) {
                count++;
                System.out.println("新闻插入成功: " + news.getTitle());
            } else {
                System.err.println("新闻插入失败: " + news.getTitle());
            }
        }
        return count;
    }
    /**
     * 修改新闻表
     *
     * @param
     * @return 结果
     */
    @Override
    public int updateNTable( )
    {
        // 调用 NewsTool 获取新闻列表
        List<NTable> nTables = newsTool.executeWithRetry();

        if (nTables == null || nTables.isEmpty()) {
            System.err.println("没有获取到新闻数据");
            return 0;
        }
        int count = 0;
        for (NTable news : nTables) {
            // 插入每条新闻到数据库
            news.setNId(count);
            System.out.println(news);
            int result = nTableMapper.updateNTable(news);
            if (result > 0) {
                count++;
                System.out.println("新闻插入成功: " + news.getTitle());
            } else {
                System.err.println("新闻插入失败: " + news.getTitle());
            }
        }

        return count;
    }

    /**
     * 批量删除新闻表
     *
     * @param ids 需要删除的新闻表主键
     * @return 结果
     */
    @Override
    public int deleteNTableByIds(Long[] ids)
    {
        return nTableMapper.deleteNTableByIds(ids);
    }

    /**
     * 删除新闻表信息
     *
     * @param id 新闻表主键
     * @return 结果
     */
    @Override
    public int deleteNTableById(Long id)
    {
        return nTableMapper.deleteNTableById(id);
    }
}