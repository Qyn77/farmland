package com.ruoyi.common.core.domain.model;

/**
 * 用户登录对象
 * 
 * @author ruoyi
 */
public class LoginBody
{
    /**
     * 用户名
     */
    private String username;

    /**
     * 用户密码
     */
    private String password;

    /**
     * 验证码
     */
    private String code;

    /**
     * 唯一标识
     */
    private String uuid;


    //电话
    private String phonenumber;

    //邮箱
    private String email;

    public LoginBody() {
    }

    public LoginBody(String username, String password, String code, String uuid, String phonenumber, String email) {
        this.username = username;
        this.password = password;
        this.code = code;
        this.uuid = uuid;
        this.phonenumber = phonenumber;
        this.email = email;
    }

    public String getUsername()
    {
        return username;
    }
    public String getEmail()
    {
        return email;
    }
    public String getPhoneNumber()
    {
        return phonenumber;
    }

    public void setUsername(String username)
    {
        this.username = username;
    }

    public String getPassword()
    {
        return password;
    }

    public void setPassword(String password)
    {
        this.password = password;
    }

    public String getCode()
    {
        return code;
    }

    public void setCode(String code)
    {
        this.code = code;
    }

    public String getUuid()
    {
        return uuid;
    }

    public void setUuid(String uuid)
    {
        this.uuid = uuid;
    }


    public String getPhonenumber() {
        return phonenumber;
    }


    public void setPhonenumber(String phonenumber) {
        this.phonenumber = phonenumber;
    }


    public void setEmail(String email) {
        this.email = email;
    }

    public String toString() {
        return "LoginBody{username = " + username + ", password = " + password + ", code = " + code + ", uuid = " + uuid + ", phonenumber = " + phonenumber + ", email = " + email + "}";
    }
}
