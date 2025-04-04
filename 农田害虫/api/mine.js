import request from '@/utils/request';
// 修改个人信息
export const updateUserInfo = async (data) => {
  return request.put('/system/user/profile', data);
};

// 我的文章
export const getMyArticleList = async (userId) => {
    return request.get(`/posts/posts/search/${userId}`);
};

// 我的收藏
export const getMyCollectList = async (userId) => {
  return request.get(`/blog/blog/collect/${userId}`);
};
