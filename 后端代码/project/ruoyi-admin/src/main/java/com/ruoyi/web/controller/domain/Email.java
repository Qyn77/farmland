package com.ruoyi.web.controller.domain;

import com.ruoyi.common.core.domain.BaseEntity;

public class Email extends BaseEntity {
    private static final long serialVersionUID = 1L;

    /** 课程id */
    private String email;

    public Email() {
    }

    public Email(long serialVersionUID, String email) {
        this.email = email;
    }

    /**
     * 获取
     * @return email
     */
    public String getEmail() {
        return email;
    }

    /**
     * 设置
     * @param email
     */
    public void setEmail(String email) {
        this.email = email;
    }

    public String toString() {
        return "email{serialVersionUID = " + serialVersionUID + ", email = " + email + "}";
    }
}
