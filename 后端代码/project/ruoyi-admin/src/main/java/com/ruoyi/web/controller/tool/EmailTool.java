package com.ruoyi.web.controller.tool;

import jakarta.mail.Authenticator;
import jakarta.mail.Message;
import jakarta.mail.MessagingException;
import jakarta.mail.PasswordAuthentication;
import jakarta.mail.Session;
import jakarta.mail.Transport;
import jakarta.mail.internet.AddressException;
import jakarta.mail.internet.InternetAddress;
import jakarta.mail.internet.MimeMessage;

import java.util.Properties;

public class EmailTool {

    /**
     * 发送验证码邮件
     *
     * @param captcha 验证码
     * @param email   收件人邮箱
     */
    public static void sendCaptchaEmail(String captcha, String email) {
        // 邮箱配置信息
        String host = "smtp.qq.com"; // QQ邮箱的SMTP服务器地址
        String port = "465"; // SMTP服务器端口号
        final String username = "2671471276@qq.com"; // 发件人邮箱
        final String password = "nuweecgbxoybebjj"; // 授权码

        // 收件人邮箱、邮件主题和内容
        String to = email;
        String subject = "验证码";
        String content = "您的验证码是：" + captcha + "，请妥善保管，不要泄露给他人。";

        // 设置邮件服务器配置
        Properties props = new Properties();
        props.put("mail.smtp.host", host);
        props.put("mail.smtp.port", port);
        props.put("mail.smtp.auth", "true"); // 开启身份验证
        props.put("mail.smtp.ssl.enable", "true"); // 开启SSL加密

        // 创建Session对象，用于创建邮件会话
        Session session = Session.getInstance(props, new Authenticator() {
            @Override
            protected PasswordAuthentication getPasswordAuthentication() {
                return new PasswordAuthentication(username, password);
            }
        });

        try {
            // 创建MimeMessage对象，用于封装邮件内容
            Message message = new MimeMessage(session);
            message.setFrom(new InternetAddress(username)); // 设置发件人
            message.setRecipients(Message.RecipientType.TO, InternetAddress.parse(to)); // 设置收件人
            message.setSubject(subject); // 设置邮件主题
            message.setText(content); // 设置邮件内容

            // 发送邮件
            Transport.send(message);
            System.out.println("邮件发送成功！");
        } catch (AddressException e) {
            System.err.println("邮件地址格式错误：" + e.getMessage());
        } catch (MessagingException e) {
            System.err.println("邮件发送失败：" + e.getMessage());
        } catch (Exception e) {
            System.err.println("发生未知错误：" + e.getMessage());
        }
    }
}