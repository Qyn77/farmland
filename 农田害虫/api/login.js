import myAxios from '@/utils/request';

// 用户注册
export const registerUser = async (data) => {
  return myAxios.post('/register', data);
};

// 用户登录
export const loginUser = async (data) => {
  return myAxios.post('/login', data);
};


// 忘记密码
export const resetPassword = async (data) => {
  return myAxios.put('/system/user/profile/updatePwd', data);
};

// 发送验证码
export const sendCodeRegister = async (data) => {
  return myAxios.post('/captchaImage', data);
};

// 验证验证码
export const verifyCaptcha = async (data) => {
  try {
    const response = await myAxios.post('/verifyCaptcha', data);
    return response; // 假设服务器返回的数据需要进一步处理
  } catch (error) {
    console.error('验证验证码失败:', error);
  }
};