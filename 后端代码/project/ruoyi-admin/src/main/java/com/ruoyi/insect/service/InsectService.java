package com.ruoyi.insect.service;

import com.ruoyi.blog.domain.BBook;
import com.ruoyi.insect.domain.Insect;

import java.util.List;

public interface InsectService {

    public Insect selectBInsectByInsectId(int insectId);


    public List<Insect> selectBInsectVo();


}
