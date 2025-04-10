import request from '@/utils/request';

// 获取个人信息
export const getUserInfo = async () => {
  return request.get('/system/user/profile');
};

// 修改个人信息
export const updateUserInfo = async (data) => {
  return request.put('/system/user/profile', data);
};

// 修改密码
export const updatePassword = async (data) => {
  return request.put(`/system/user/profile/updatePwd?${data}`);
};

// 我的文章
export const getMyArticleList = async (userId) => {
  return request.get(`/posts/posts/search/${userId}`);
};

// 我的收藏
export const getMyCollectList = async (userId) => {
  return request.get(`/blog/blog/collect/${userId}`);
};
