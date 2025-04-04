import request from '@/utils/request';

// 新增文章
export const addArticle = async (data) => {
    return request.post('/posts/posts', data, {
        showLoading: true,
        loadingText: '发布中...'
    });
};

// 修改文章
export const updateArticle = async (data) => {
    return request.put('/posts/posts', data, {
        showLoading: true,
        loadingText: '更新中...'
    });
};

// 删除文章
export const deleteArticle = async (postId) => {
    return request.delete(`/posts/posts/${postId}`);
};

// 获取所有文章
export const getArticleList = async () => {
    return request.get('/posts/posts/list', null, {
        cache: true
    });
};

// 我的文章
export const getMyArticleList = async (userId) => {
    return request.get(`/posts/posts/search/${userId}`);
};

// 我的收藏
export const getMyCollectList = async (userId) => {
    return request.get(`/posts/posts/collect/${userId}`);
};

// 收藏/点赞
export const collectArticle = async (data) => {
    return request.put('/posts/posts/update', data);
};

// 评论
export const commentArticle = async (data) => {
    return request.post('/posts/posts/comments', data);
};

// 查看评论
export const getCommentList = async (postId) => {
    return request.get(`/posts/posts/comments/${postId}`);
};