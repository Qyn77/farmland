package com.ruoyi.insect.domain;

import com.ruoyi.common.core.domain.BaseEntity;

public class Insect extends BaseEntity {
    private static final long serialVersionUID = 1L;

    //insertId昆虫id
    private int insectId;

    //insertName昆虫名
    private String insectName;

    //insertEnglish昆虫英文名
    private String insectEnglish;

    //feature特征
    private String feature;

    //warn危害
    private String warn;

    //method防治方法
    private String method;

    //distribution分布情况
    private String distribution;

    //event活动时间
    private String event;

    //cycle繁殖周期
    private String cycle;

    //overWinter过冬方式
    private String overWinter;

    public Insect() {
    }

    public Insect(int insectId, String insectName, String insectEnglish, String feature, String warn, String method, String distribution, String event, String cycle, String overWinter) {

        this.insectId = insectId;
        this.insectName = insectName;
        this.insectEnglish = insectEnglish;
        this.feature = feature;
        this.warn = warn;
        this.method = method;
        this.distribution = distribution;
        this.event = event;
        this.cycle = cycle;
        this.overWinter = overWinter;
    }


    /**
     * 获取
     * @return feature
     */
    public String getFeature() {
        return feature;
    }

    /**
     * 设置
     * @param feature
     */
    public void setFeature(String feature) {
        this.feature = feature;
    }

    /**
     * 获取
     * @return warn
     */
    public String getWarn() {
        return warn;
    }

    /**
     * 设置
     * @param warn
     */
    public void setWarn(String warn) {
        this.warn = warn;
    }

    /**
     * 获取
     * @return method
     */
    public String getMethod() {
        return method;
    }

    /**
     * 设置
     * @param method
     */
    public void setMethod(String method) {
        this.method = method;
    }

    /**
     * 获取
     * @return distribution
     */
    public String getDistribution() {
        return distribution;
    }

    /**
     * 设置
     * @param distribution
     */
    public void setDistribution(String distribution) {
        this.distribution = distribution;
    }

    /**
     * 获取
     * @return event
     */
    public String getEvent() {
        return event;
    }

    /**
     * 设置
     * @param event
     */
    public void setEvent(String event) {
        this.event = event;
    }

    /**
     * 获取
     * @return cycle
     */
    public String getCycle() {
        return cycle;
    }

    /**
     * 设置
     * @param cycle
     */
    public void setCycle(String cycle) {
        this.cycle = cycle;
    }

    /**
     * 获取
     * @return overWinter
     */
    public String getOverWinter() {
        return overWinter;
    }

    /**
     * 设置
     * @param overWinter
     */
    public void setOverWinter(String overWinter) {
        this.overWinter = overWinter;
    }

    public String toString() {
        return "Insert{serialVersionUID = " + serialVersionUID + ", insertId = " + insectId + ", insertName = " + insectName + ", insertEnglish = " + insectEnglish + ", feature = " + feature + ", warn = " + warn + ", method = " + method + ", distribution = " + distribution + ", event = " + event + ", cycle = " + cycle + ", overWinter = " + overWinter + "}";
    }

    /**
     * 获取
     * @return insectId
     */
    public int getInsectId() {
        return insectId;
    }

    /**
     * 设置
     * @param insectId
     */
    public void setInsectId(int insectId) {
        this.insectId = insectId;
    }

    /**
     * 获取
     * @return insectName
     */
    public String getInsectName() {
        return insectName;
    }

    /**
     * 设置
     * @param insectName
     */
    public void setInsectName(String insectName) {
        this.insectName = insectName;
    }

    /**
     * 获取
     * @return insectEnglish
     */
    public String getInsectEnglish() {
        return insectEnglish;
    }

    /**
     * 设置
     * @param insectEnglish
     */
    public void setInsectEnglish(String insectEnglish) {
        this.insectEnglish = insectEnglish;
    }
}