package com.ruoyi.insect.service.impl;

import com.ruoyi.insect.domain.Insect;
import com.ruoyi.insect.mapper.InsectMapper;
import com.ruoyi.insect.service.InsectService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
public class InsectServiceImpl implements InsectService {

    @Autowired
    private InsectMapper insectMapper;


    //查询单个
    @Override
    public Insect selectBInsectByInsectId(int insectId) {
        return insectMapper.selectBInsectByInsectId(insectId);
    }



    //查询全部
    @Override
    public List<Insect> selectBInsectVo() {
        return insectMapper.selectBInsectVo();
    }
}
