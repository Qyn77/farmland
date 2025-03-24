<template>
  <view class="content">
    <view class="article-item" v-for="article in articles" :key="article.id" @click="goToArticleDetail(article.id)">
      <text class="article-title">{{ article.title }}</text><br>
      <text class="article-summary">{{ article.summary }}</text><br>
      <text class="article-time">{{ article.time }}</text>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      articles: [
        {
          id: 1,
          title: '常见农田害虫及防治方法',
          summary: '本文介绍了几种常见的农田害虫及其有效的防治措施。',
          time: '2024-10-01'
        },
        {
          id: 2,
          title: '如何预防农田害虫滋生',
          summary: '分享了一些预防农田害虫滋生的实用技巧。',
          time: '2024-10-02'
        }
      ]
    };
  },
  methods: {
    goToArticleDetail(articleId) {
      uni.navigateTo({
        url: `/pages/instruction/article_detail?id=${articleId}`
      });
    }
  }
};
</script>

<style lang="less" scoped>

.content {
  padding: 20px;
  font-family: 'Poppins', sans-serif;
  background-color: #f9f9f9;
  min-height: 100%;
  box-sizing: border-box;

  .article-item {
    background-color: #fff;
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    padding: 20px;
    margin-bottom: 20px;
    cursor: pointer;
    transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;

    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
    }

    .article-title {
      font-size: 20px;
      font-weight: 600;
      color: #333;
      margin-bottom: 10px;
    }

    .article-summary {
      color: #666;
      font-size: 16px;
      line-height: 1.5;
      margin-bottom: 15px;
    }

    .article-time {
      color: #999;
      font-size: 14px;
      text-align: right;
    }
  }
}
</style>