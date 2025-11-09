package com.ruoyi.blog.service.impl;

import com.ruoyi.blog.domain.BBook;
import com.ruoyi.blog.mapper.BBookMapper;
import com.ruoyi.blog.service.IBBookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class BBookServiceImpl implements IBBookService {

    @Autowired

    private BBookMapper bBookMapper;

    //查询
    @Override
    @Transactional
    public BBook selectBBookByNum(int num) {
        return bBookMapper.selectBBookByNum(num);
    }

    //新增
    @Override
    public int insertBBook(BBook book) {
        return bBookMapper.insertBBook(book);
    }

    //更新
    @Override
    public int updateBBook(BBook book) {
        return bBookMapper.updateBBook(book);
    }

    //删除
    @Override
    public int deleteBBookByNum(int num) {
        return bBookMapper.deleteBookByNum(num);
    }
}
