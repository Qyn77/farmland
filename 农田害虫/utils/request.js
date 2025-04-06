// 获取 baseURL，这里可以根据实际情况修改
const baseURL = 'http://123.249.36.252:8082';

// 请求队列，用于管理请求
const pendingRequests = new Map();

/**
 * 生成请求的唯一key
 * @param {Object} config 请求配置
 * @returns {String} 请求key
 */
const generateRequestKey = (config) => {
  const { url, method, data } = config;
  return `${method}_${url}_${JSON.stringify(data || {})}`;
};

/**
 * 添加请求到队列
 * @param {Object} config 请求配置
 * @param {Promise} requestTask 请求任务
 */
const addPendingRequest = (config, requestTask) => {
  const requestKey = generateRequestKey(config);
  pendingRequests.set(requestKey, requestTask);
};

/**
 * 从队列中移除请求
 * @param {Object} config 请求配置
 */
const removePendingRequest = (config) => {
  const requestKey = generateRequestKey(config);
  pendingRequests.delete(requestKey);
};

/**
 * 取消重复的请求
 * @param {Object} config 请求配置
 */
const cancelDuplicateRequest = (config) => {
  const requestKey = generateRequestKey(config);
  if (pendingRequests.has(requestKey)) {
    const requestTask = pendingRequests.get(requestKey);
    requestTask.abort(); // 取消请求
    pendingRequests.delete(requestKey);
  }
};

/**
 * 统一的错误处理函数
 * @param {Object} error 错误对象
 * @param {Function} reject Promise的reject函数
 */
const handleError = (error, reject) => {
  console.error('请求失败详情:', error);

  // 网络错误提示
  let message = '网络请求失败';
  if (error.errMsg) {
    if (error.errMsg.includes('timeout')) {
      message = '请求超时，请检查网络';
    } else if (error.errMsg.includes('fail')) {
      message = '网络连接失败，请检查网络设置';
    }
  }

  uni.showToast({
    title: message,
    icon: 'none',
    duration: 2000
  });

  reject(error);
};

/**
 * 封装 uni.request 作为主要请求方法
 * @param {Object} options 请求选项
 * @returns {Promise} 返回Promise对象
 */
const request = (options) => {
  // 合并请求参数
  const config = {
    url: options.url,
    method: options.method || 'GET',
    data: options.data,
    timeout: options.timeout || 30000, // 默认30秒超时
    cancelDuplicate: options.cancelDuplicate !== false, // 默认取消重复请求
    showLoading: options.showLoading || false,          // 是否显示loading
    loadingText: options.loadingText || '加载中...',    // loading文字
    retry: options.retry || 0,                          // 重试次数
    retryDelay: options.retryDelay || 1000,             // 重试延迟
    cache: options.cache || false                       // 是否缓存结果
  };

  // 完整URL
  const fullUrl = baseURL + config.url;

  // 打印请求信息
  console.log(`[请求开始] ${config.method} ${fullUrl}`, config.data || '');

  // 尝试从缓存获取数据
  if (config.cache) {
    const cacheKey = `request_cache_${generateRequestKey(config)}`;
    const cacheData = uni.getStorageSync(cacheKey);
    if (cacheData) {
      const { data, expireTime } = JSON.parse(cacheData);
      if (expireTime > Date.now()) {
        console.log(`[请求缓存] 使用缓存数据: ${config.url}`);
        return Promise.resolve(data);
      } else {
        uni.removeStorageSync(cacheKey);
      }
    }
  }

  // 显示加载提示
  if (config.showLoading) {
    uni.showLoading({
      title: config.loadingText,
      mask: true
    });
  }

  return new Promise((resolve, reject) => {
    // 如果需要取消重复请求
    if (config.cancelDuplicate) {
      cancelDuplicateRequest(config);
    }

    // 获取token
    const token = uni.getStorageSync('token');

    // 发起请求
    const requestTask = uni.request({
      url: fullUrl,
      method: config.method,
      data: config.data,
      timeout: config.timeout,
      header: {
        'Content-Type': 'application/json;charset=UTF-8',
        'Authorization': token ? `Bearer ${token}` : ''
      },
      success: (res) => {
        // 移除请求队列
        removePendingRequest(config);

        // 隐藏加载提示
        if (config.showLoading) {
          uni.hideLoading();
        }

        console.log(`[请求成功] ${config.method} ${fullUrl}`, res);

        if (res.statusCode === 200) {
          if (res.data.code === 200) {
            // 缓存结果
            if (config.cache) {
              const cacheKey = `request_cache_${generateRequestKey(config)}`;
              const cacheData = {
                data: res.data,
                expireTime: Date.now() + 5 * 60 * 1000 // 默认缓存5分钟
              };
              uni.setStorageSync(cacheKey, JSON.stringify(cacheData));
            }
            resolve(res.data);
          } else {
            // 业务错误
            console.error(`[业务错误] ${res.data.message || '请求失败'}`, res.data);
            uni.showToast({
              title: res.data.message || '请求失败',
              icon: 'none'
            });
            reject(res.data);
          }
        } else if (res.statusCode === 401) {
          // 未授权，清除token并跳转到登录页
          uni.removeStorageSync('token');
          uni.showToast({
            title: '登录状态已过期，请重新登录',
            icon: 'none',
            duration: 2000
          });

          setTimeout(() => {
            uni.reLaunch({
              url: '/pages/login/login'
            });
          }, 1000);

          reject(res);
        } else {
          // HTTP错误
          handleError({
            statusCode: res.statusCode,
            errMsg: `HTTP错误 ${res.statusCode}`
          }, reject);
        }
      },
      fail: (err) => {
        // 移除请求队列
        removePendingRequest(config);

        // 隐藏加载提示
        if (config.showLoading) {
          uni.hideLoading();
        }

        // 重试机制
        if (config.retry > 0) {
          config.retry--;
          console.log(`[请求重试] 剩余次数: ${config.retry}`);

          setTimeout(() => {
            request(config).then(resolve).catch(reject);
          }, config.retryDelay);
          return;
        }

        handleError(err, reject);
      },
      complete: () => {
        console.log(`[请求完成] ${config.method} ${fullUrl}`);
      }
    });

    // 添加到请求队列
    addPendingRequest(config, requestTask);
  });
};

// 常用请求方法封装
request.get = (url, data, options = {}) => {
  return request({
    url,
    method: 'GET',
    data,
    ...options
  });
};

request.post = (url, data, options = {}) => {
  return request({
    url,
    method: 'POST',
    data,
    ...options
  });
};

request.put = (url, data, options = {}) => {
  return request({
    url,
    method: 'PUT',
    data,
    ...options
  });
};

request.delete = (url, data, options = {}) => {
  return request({
    url,
    method: 'DELETE',
    data,
    ...options
  });
};

// 导出 request
export default request;