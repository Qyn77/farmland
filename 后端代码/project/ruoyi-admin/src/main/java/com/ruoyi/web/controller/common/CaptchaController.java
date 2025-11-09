package com.ruoyi.web.controller.common;

import java.awt.image.BufferedImage;
import java.io.IOException;
import java.util.concurrent.TimeUnit;
import javax.annotation.Resource;
import javax.imageio.ImageIO;

import com.ruoyi.common.annotation.Anonymous;
import com.ruoyi.common.exception.user.CaptchaException;
import com.ruoyi.common.exception.user.CaptchaExpireException;
import com.ruoyi.framework.web.service.SysLoginService;
import com.ruoyi.web.controller.domain.CaptchaBody;
import com.ruoyi.web.controller.domain.Email;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.util.FastByteArrayOutputStream;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import com.google.code.kaptcha.Producer;
import com.ruoyi.common.config.RuoYiConfig;
import com.ruoyi.common.constant.CacheConstants;
import com.ruoyi.common.constant.Constants;
import com.ruoyi.common.core.domain.AjaxResult;
import com.ruoyi.common.core.redis.RedisCache;
import com.ruoyi.common.utils.sign.Base64;
import com.ruoyi.common.utils.uuid.IdUtils;
import com.ruoyi.system.service.ISysConfigService;
import com.ruoyi.web.controller.tool.EmailTool;

/**
 * 验证码操作处理
 * 邮箱发送id = nuweecgbxoybebjj
 * @author ruoyi
 */
@RestController
public class CaptchaController {
    @Resource(name = "captchaProducer")
    private Producer captchaProducer;

    @Resource(name = "captchaProducerMath")
    private Producer captchaProducerMath;

    @Autowired
    private RedisCache redisCache;

    @Autowired
    private ISysConfigService configService;


    @Autowired
    private SysLoginService sysLoginService;

    /**
     * 生成验证码
     */
    @PostMapping("/captchaImage")
    public AjaxResult getCode(@RequestBody Email email) throws IOException {
        System.out.println(email.getEmail());
        AjaxResult ajax = AjaxResult.success();
        boolean captchaEnabled = configService.selectCaptchaEnabled();
        ajax.put("captchaEnabled", captchaEnabled);
        if (!captchaEnabled) {
            return ajax;
        }

        // 保存验证码信息
        String uuid = IdUtils.simpleUUID();
        String verifyKey = CacheConstants.CAPTCHA_CODE_KEY + uuid;

        String capStr = null, code = null;
        BufferedImage image = null;

        // 生成验证码
        String captchaType = RuoYiConfig.getCaptchaType();
        if ("math".equals(captchaType)) {
            String capText = captchaProducerMath.createText();
            capStr = capText.substring(0, capText.lastIndexOf("@"));
            code = capText.substring(capText.lastIndexOf("@") + 1);
            image = captchaProducerMath.createImage(capStr);
        } else if ("char".equals(captchaType)) {
            capStr = code = captchaProducer.createText();
            image = captchaProducer.createImage(capStr);
        }

        redisCache.setCacheObject(verifyKey, code, Constants.CAPTCHA_EXPIRATION, TimeUnit.MINUTES);

        // 转换流信息写出
        FastByteArrayOutputStream os = new FastByteArrayOutputStream();
        try {
            ImageIO.write(image, "jpg", os);
        } catch (IOException e) {
            return AjaxResult.error(e.getMessage());
        }

        ajax.put("uuid", uuid);
        ajax.put("img", Base64.encode(os.toByteArray()));

        // 发送验证码到邮箱
        EmailTool.sendCaptchaEmail(code, email.getEmail());

        return ajax;
    }


    @Anonymous
    @PostMapping("/verifyCaptcha")
    public AjaxResult verifyCaptcha(@RequestBody CaptchaBody captchaBody){
        try {
            // 调用验证码校验方法
            sysLoginService.validateCaptcha(captchaBody.getCode(), captchaBody.getUuid());
            // 验证成功，返回成功结果
            return AjaxResult.success("验证码验证成功");
        } catch (CaptchaExpireException | CaptchaException e) {
            // 捕获验证码相关异常，返回错误信息
            return AjaxResult.error(e.getMessage());
        } catch (Exception e) {
            // 捕获其他异常，返回通用错误信息
            return AjaxResult.error("验证码验证失败");
        }
    }

}