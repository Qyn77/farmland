<template>

  <view class="container">
    <!-- 文章列表 -->
    <view class="article-list" v-if="articles.length > 0">
      <view class="article-item" v-for="article in articles" :key="article.id" @click="goToArticleDetail(article.id)">
        <view class="article-title">{{ article.title }}</view>
        <view class="article-summary">{{ article.summary }}</view>
        <view class="article-time">{{ article.publishTime }}</view>
      </view>
    </view>
    <view class="article-list" v-else>
      <view class="no-posts">暂无收藏...</view>
    </view>
  </view>
</template>

<script>
import { useUserIdStore } from '@/stores/userId';
import { getMyCollectList } from '@/api/mine.js';
import { removeHtmlTags } from '@/utils/removeHtml';
export default {
  data() {
    return {
      articles: [
        {
          id: 1,
          title: "第一篇文章标题",
          summary: "这是第一篇文章的简要内容。",
          publishTime: "2024-10-01"
        },
        {
          id: 2,
          title: "第二篇文章标题",
          summary: "这是第二篇文章的简要内容。",
          publishTime: "2024-10-02"
        }
      ]
    };
  },
  async onLoad() {
    // 获取用户id
    const userIdStore = useUserIdStore();
    const userId = userIdStore.getUserId();
    console.log(userId);
    // 获取收藏列表
    const res = await getMyCollectList(userId);
    // console.log(res);
    // 显示加载效果
    uni.showLoading({
      title: '加载中...',
      mask: true
    });
    try {
      if (res.code === 200 && res.rows && res.rows.length > 0) {
        // 直接替换整个articles数组，而不是修改第一个元素
        this.articles = res.rows.map(item => ({
          id: item.id,
          title: item.title,
          summary: removeHtmlTags(item.content, 100),
          publishTime: item.publishTime || "2024-10-01"
        }));
        console.log(this.articles);
      }
    } catch (error) {
      uni.showToast({
        title: error.msg || '获取收藏列表失败',
        icon: 'none'
      });
    } finally {
      // 无论成功或失败，都隐藏加载效果
      uni.hideLoading();
    }
  },
  methods: {
    goToArticleDetail(articleId) {
      uni.navigateTo({
        url: `/pages/community/articleDetail?id=${articleId}`
      });
    },
  }
};
</script>

<style lang="less" scoped>
.navbar {
  height: 50px;
  background-color: #4caf50;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
  /* 防止导航栏被压缩 */
}

.container {
  padding: 20px;

  .article-list {
    .article-item {
      border: 1px solid #eee;
      border-radius: 10px;
      padding: 20px;
      margin-bottom: 20px;
      cursor: pointer;
      background-color: #fff;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
      transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;

      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
      }

      .article-title {
        font-weight: 600;
        font-size: 18px;
        margin-bottom: 8px;
        color: #222;
      }

      .article-summary {
        color: #666;
        font-size: 14px;
        line-height: 1.4;
      }

      .article-time {
        color: #999;
        font-size: 12px;
        margin-top: 10px;
      }
    }
  }

  .publish-button {
    position: fixed;
    bottom: 80px;
    right: 20px;
    padding: 12px;
    background-color: #00bf1c;
    color: #fff;
    border: none;
    border-radius: 30px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    display: flex;
    align-items: center;
    gap: 8px;
    transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;

    &:hover {
      transform: scale(1.05);
      box-shadow: 0 6px 12px rgba(0, 0, 0, 0.25);
    }
  }
}
</style>