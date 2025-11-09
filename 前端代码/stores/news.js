import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useNewsStore = defineStore('news', () => {
  const newsList = ref([]);

  // 获取新闻列表
  const getNewsList = () => {
    console.log(newsList.value);
    return newsList.value;
  }

  // 设置新闻列表
  const setNewsList = (list) => {
    newsList.value = list;
  }

  // 获取新闻详情
  const getNewsDetail = (id) => {
    // 通过nid查找对应的新闻
    return newsList.value.find(item => item.nid === id);
  }

  return {
    getNewsList,
    setNewsList,
    getNewsDetail
  }
})
