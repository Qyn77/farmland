<template>
  <view>
    <NavBar nav-title="社区" />
    <view class="container">
      <!-- 文章列表 -->
      <view class="article-list">
        <view class="article-item" v-for="article in articles" :key="article.id" @click="goToArticleDetail(article.id)">
          <view class="article-title">{{ article.title }}</view>
          <view class="article-summary">{{ article.summary }}</view>
          <view class="article-time">{{ article.publishTime }}</view>
        </view>
      </view>
      <!-- 发布文章按钮 -->
      <button class="publish-button" @click="goToPublishPage">
        <i class="iconfont icon-yongyan"></i>
      </button>
    </view>
  </view>
</template>

<script>
import getArticleList from '@/api/community.js';
// 引入导航栏组件
import NavBar from '@/components/NavBar.vue';
export default {
  components: {
    NavBar
  },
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
    // 调用获取文章列表的接口 
    try {
      const res = await getArticleList(); 
      if (res.code === 200) {
        // 处理 res
        const temp = {
          id: res.rows[0].id,
          title: res.rows[0].title,
          summary: res.rows[0].content,
          publishTime: "2024-10-01"
        };
        this.articles.append(temp);
      }else{
        console.log("获取文章列表失败");
        uni.showToast({
          title: '获取文章列表失败11',
          icon: 'error'
        });
      }
      
      // 处理 res
    } catch (error) {
      console.error("获取文章列表失败:", error);
      uni.showToast({
        title: error,
        icon: 'error' 
      })
    }

  },
  methods: {
    goToArticleDetail(articleId) {
      uni.navigateTo({
        url: `/pages/community/articleDetail?id=${articleId}`
      });
    },
    goToPublishPage() {
      uni.navigateTo({
        url: '/pages/community/articlePublish.vue'
      });
    }
  }
};
</script>

<style lang="less" scoped>
@import "font/iconfont.css";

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
    width: 100rpx;
    height: 100rpx;
    background-color: #00bf1c;
    color: #fff;
    border: none;
    border-radius: 30px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    text-align: center;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>