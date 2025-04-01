import axios from 'axios';

// 获取 baseURL，这里可以根据实际情况修改
const baseURL = 'http://123.249.36.252:8081';

// 创建 Axios 实例
const myAxios = axios.create({
  baseURL: baseURL,
  timeout: 10000,
});

// 请求拦截器
myAxios.interceptors.request.use(
  (config) => {
    config.headers['Content-Type'] = 'application/json;charset=UTF-8';
    const token = uni.getStorageSync('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error('请求异常:', error);
    return Promise.reject(error);
  }
);

// 响应拦截器
myAxios.interceptors.response.use(
  (response) => {
    const res = response.data;
    if (res.code !== 200) {
      console.error('接口请求错误', {
        status: response.statusCode,
        url: response.config.url,
        errorData: res
      });
      uni.showToast({
        title: res.message || '请求失败',
        icon: 'none'
      });
	  console.log(res)
      return Promise.reject(new Error(res.message || '请求失败'));
    }
    return res; // 返回数据部分
  },
  error => {
    console.error('网络请求失败', {
      url: error.config.url,
      status: error.statusCode,
      error: error.errMsg
    });
    console.error('响应异常:', error.message);
    uni.showToast({
      title: '请求失败，请稍后重试',
      icon: 'none'
    });
    return Promise.reject(error);
  }
);

export default myAxios;