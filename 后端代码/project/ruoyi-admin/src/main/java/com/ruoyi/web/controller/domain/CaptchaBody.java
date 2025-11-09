package com.ruoyi.web.controller.domain;

import com.ruoyi.common.core.domain.BaseEntity;

public class CaptchaBody extends BaseEntity {
    private String code;
    private String uuid;

    public CaptchaBody() {
    }

    public CaptchaBody(String code, String uuid) {
        this.code = code;
        this.uuid = uuid;
    }

    /**
     * 获取
     * @return code
     */
    public String getCode() {
        return code;
    }

    /**
     * 设置
     * @param code
     */
    public void setCode(String code) {
        this.code = code;
    }

    /**
     * 获取
     * @return uuid
     */
    public String getUuid() {
        return uuid;
    }

    /**
     * 设置
     * @param uuid
     */
    public void setUuid(String uuid) {
        this.uuid = uuid;
    }

    public String toString() {
        return "CaptchaBody{code = " + code + ", uuid = " + uuid + "}";
    }
}
