package com.ruoyi.insect.mapper;


import com.ruoyi.blog.domain.BBook;
import com.ruoyi.insect.domain.Insect;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface InsectMapper {
    /**
     * 查询昆虫数据
     *
     * @param insectId
     * @return
     */
    public Insect selectBInsectByInsectId(int insectId);


    /**
     * 查询全部昆虫数据
     *
     * @param
     * @return
     */
    public List<Insect> selectBInsectVo();


}
