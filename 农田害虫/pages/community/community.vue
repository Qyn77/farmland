<template>
  <view>
    <NavBar nav-title="社区" />
    <scroll-view class="container" scroll-y="true" refresher-enabled="true" :refresher-triggered="isRefreshing"
      @refresherrefresh="onRefresh">
      <!-- 文章列表 -->
      <view class="article-list">
        <view class="article-item" v-for="article in articles" :key="article.id"
          @click="goToArticleDetail(article.postId)">
          <view class="article-title">{{ article.title }}</view>
          <view class="article-summary">{{ article.summary }}</view>
          <view class="article-time">
            <view>{{ article.publishTime }}</view>
            <view>
              <i class="iconfont icon-dianzan"></i> {{ article.likes || 0 }}
              <i class="iconfont icon-pinglun"></i> {{ article.comments || 0 }}
              <i class="iconfont icon-shoucang"></i> {{ article.collects || 0 }}
            </view>
          </view>
        </view>
      </view>
      <!-- 发布文章按钮 -->
      <button class="publish-button" @click="goToPublishPage">
        <i class="iconfont icon-yongyan"></i>
      </button>
    </scroll-view>
  </view>
</template>

<script>
import { getArticleList } from '@/api/community.js';
// 引入导航栏组件
import NavBar from '@/components/NavBar.vue';
export default {
  components: {
    NavBar
  },
  data() {
    return {
      articles: [],
      isRefreshing: false
    };
  },
  async onLoad() {
    await this.fetchArticleList();
  },
  methods: {
    async onRefresh() {
      this.isRefreshing = true;
      await this.fetchArticleList();
      this.isRefreshing = false;
    },
    async fetchArticleList() {
      try {
        const res = await getArticleList();
        console.log(res);
        if (res.code === 200) {
          this.articles = res.rows.map(item => ({
            id: item.id,
            title: item.title,
            summary: item.content,
            publishTime: item.createTime || "2024-10-01",
            likes: item.likes || 0,
            comments: item.comments || 0,
            collects: item.collects || 0,
            postId: item.postId
          }));
		   console.log(1111111111111111111111111111111111)
          console.log(this.articles);
        } else {
          uni.showToast({
            title: '获取文章列表失败',
            icon: 'error'
          });
        }
      } catch (error) {
        console.error("获取文章列表失败:", error);
        uni.showToast({
          title: '获取文章列表失败',
          icon: 'error'
        });
      }
    },
    goToArticleDetail(postId) {
      console.log(postId);
      uni.navigateTo({
        url: `/pages/community/articleDetail?id=${postId}`
      });
    },
    goToPublishPage() {
      uni.navigateTo({
        url: '/pages/community/articlePublish'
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
  box-sizing: border-box;

  .article-list {
    padding: 15px;
    height: calc(100vh - 100px);
    overflow-y: auto;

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
        display: flex;
        justify-content: space-between;
        color: #999;
        font-size: 12px;
        margin-top: 10px;

        .iconfont {
          font-size: 12px;
          margin-left: 2px;
        }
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