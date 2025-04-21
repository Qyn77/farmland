import request from '@/utils/request';

// 获取新闻信息
export const getNewsInfo = () => {
    return request({
      url: '/news/table/list',
      method: 'get'
    })
}


