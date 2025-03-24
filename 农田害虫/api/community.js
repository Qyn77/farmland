import myAxios from '@/utils/request';

// 新增文章
export const addArticle = async (data) => {
  const res = await myAxios.post('/blog/blog', data);
  return res;
};

// 修改文章
export const updateArticle = async (data) => {
  const res = await myAxios.put('/posts/posts', data);
  return res;
};

// 删除文章// 删除文章
export const deleteArticle = async (postId) => {
  const res = await myAxios.delete(`/posts/posts/${postId}`); // 修正
  return res;
};
// 获取所有文章
export const getArticleList = async () => {
  const res = await myAxios.get('/posts/posts/list');
  return res;
};

// 我的文章
export const getMyArticleList = async (userId) => {
  const res = await myAxios.get(`/posts/posts/search/${userId}`); // 修正
  return res;
};

// 我的收藏
export const getMyCollectList = async (userId) => {
  const res = await myAxios.get(`/blog/blog/collect/${userId}`); // 修正
  return res;
};

// 收藏/点赞
export const collectArticle = async (data) => {
  const res = await myAxios.put('/update', data);
  return res;
};

// 评论
export const commentArticle = async (data) => {
  const res = await myAxios.post('/common/comments', data);
  return res;
};

// 查看评论
export const getCommentList = async (postId) => {
  const res = await myAxios.get(`/common/comments/${postId}`); // 修正
  return res;
};