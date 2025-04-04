import request from '@/utils/request';

// 用户注册
export const registerUser = async (data) => {
  return request.post('/register', data);
};

// 用户登录
export const loginUser = async (data) => {
  return request.post('/login', data, {
    showLoading: true,
    loadingText: '登录中...'
  });
};

// 忘记密码
export const resetPassword = async (data) => {
  return request.put('/system/user/profile/updatePwd', data);
};

// 发送验证码
export const sendCodeRegister = async (data) => {
  return request.post('/captchaImage', data);
};

// 验证验证码
export const verifyCaptcha = async (data) => {
  return await request.post('/verifyCaptcha', data);
};

