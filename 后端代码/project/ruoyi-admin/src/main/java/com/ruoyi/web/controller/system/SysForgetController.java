package com.ruoyi.web.controller.system;

import com.ruoyi.common.annotation.Anonymous;
import com.ruoyi.common.core.controller.BaseController;
import com.ruoyi.common.core.domain.AjaxResult;
import com.ruoyi.common.core.domain.entity.SysUser;
import com.ruoyi.common.core.redis.RedisCache;
import com.ruoyi.common.exception.user.CaptchaException;
import com.ruoyi.common.exception.user.CaptchaExpireException;
import com.ruoyi.common.utils.SecurityUtils;
import com.ruoyi.common.utils.StringUtils;
import com.ruoyi.common.utils.uuid.IdUtils;
import com.ruoyi.system.service.ISysUserService;
import com.ruoyi.web.controller.domain.Email;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Random;
import java.util.concurrent.TimeUnit;

/**
 * 忘记密码控制器
 * 
 * @author ruoyi
 */
@RestController
@RequestMapping("/system/forget")
public class SysForgetController extends BaseController {
    @Autowired
    private ISysUserService userService;

    @Autowired
    private RedisCache redisCache;

    /**
     * 重置密码
     */
    @Anonymous
    @PostMapping("/resetPwd")
    public AjaxResult resetPwd(@RequestBody ResetPwdRequest request) {
        // 验证码校验
        String verifyKey = "captcha_codes:" + request.getUuid();
        String captcha = redisCache.getCacheObject(verifyKey);
        redisCache.deleteObject(verifyKey);
        
        if (captcha == null) {
            throw new CaptchaExpireException();
        }
        if (!request.getCode().equalsIgnoreCase(captcha)) {
            throw new CaptchaException();
        }

        // 验证用户名和邮箱是否匹配
        SysUser user = userService.selectUserByUserName(request.getUsername());
        if (user == null) {
            return error("用户不存在");
        }
        
        if (!request.getEmail().equals(user.getEmail())) {
            return error("邮箱与用户名不匹配");
        }

        // 加密新密码
        String encryptedPassword = SecurityUtils.encryptPassword(request.getNewPassword());
        
        // 重置密码
        if (userService.resetUserPwd(request.getUsername(), encryptedPassword) > 0) {
            return success("密码重置成功");
        }
        
        return error("密码重置失败，请联系管理员");
    }
    
    /**
     * 生成指定长度的随机数字验证码
     * 
     * @param length 验证码长度
     * @return 随机数字验证码
     */
    private String generateRandomCode(int length) {
        Random random = new Random();
        StringBuilder code = new StringBuilder();
        for (int i = 0; i < length; i++) {
            code.append(random.nextInt(10));
        }
        return code.toString();
    }
}

/**
 * 重置密码请求对象
 */
class ResetPwdRequest {
    private String username;
    private String email;
    private String code;
    private String uuid;
    private String newPassword;

    // Getters and Setters
    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getUuid() {
        return uuid;
    }

    public void setUuid(String uuid) {
        this.uuid = uuid;
    }

    public String getNewPassword() {
        return newPassword;
    }

    public void setNewPassword(String newPassword) {
        this.newPassword = newPassword;
    }
} 