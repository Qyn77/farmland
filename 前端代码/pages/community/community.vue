<template>
  <view>
    <NavBar nav-title="社区" />
    <scroll-view class="container" scroll-y="true" refresher-enabled="true" :refresher-triggered="isRefreshing"
      @refresherrefresh="onRefresh" refresher-threshold="80" refresher-background="#f2f2f2">
      <!-- 刷新提示 -->
      <view class="refresh-tip" v-if="isRefreshing">
        <view class="refresh-icon">
          <text class="iconfont icon-refresh loading"></text>
        </view>
        <text class="refresh-text">正在刷新...</text>
      </view>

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
              <i class="iconfont icon-shoucang"></i> {{ article.collects || 0 }}
            </view>
          </view>
        </view>

        <!-- 空状态提示 -->
        <view class="empty-state" v-if="articles.length === 0">
          <text class="empty-text">暂无文章内容</text>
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
import { removeHtmlTags } from '@/utils/removeHtml';
// 引入导航栏组件
import NavBar from '@/components/NavBar.vue';
export default {
  components: {
    NavBar
  },
  data() {
    return {
      articles: [],
      isRefreshing: false,
      refreshLock: false, // 添加刷新锁，防止频繁触发
      lastRefreshTime: null // 记录上次刷新时间
    };
  },
  async onLoad() {
    await this.fetchArticleList();
    // 初始化上次刷新时间
    this.lastRefreshTime = new Date();
  },
  onPullDownRefresh() {
    // 兼容原生下拉刷新
    this.onRefresh();
    setTimeout(() => {
      uni.stopPullDownRefresh();
    }, 1000);
  },
  methods: {
    async onRefresh() {
      // 如果已经在刷新或者刷新锁激活，则不执行
      if (this.isRefreshing || this.refreshLock) return;

      // 检查是否在短时间内重复刷新
      const now = new Date();
      if (this.lastRefreshTime && (now - this.lastRefreshTime) < 3000) {
        uni.showToast({
          title: '刷新太频繁，请稍后再试',
          icon: 'none',
          duration: 1500
        });
        this.isRefreshing = false;
        return;
      }

      // 激活刷新锁并设置状态
      this.refreshLock = true;
      this.isRefreshing = true;

      // 显示刷新提示
      uni.showLoading({
        title: '刷新中...',
        mask: false
      });

      // 延迟执行，防止误触发
      setTimeout(async () => {
        try {
          await this.fetchArticleList();
          // 更新上次刷新时间
          this.lastRefreshTime = new Date();

          // 显示刷新成功提示
          uni.showToast({
            title: '刷新成功',
            icon: 'success',
            duration: 1500
          });
        } catch (error) {
          console.error('刷新数据失败:', error);
          uni.showToast({
            title: '刷新失败，请重试',
            icon: 'error',
            duration: 1500
          });
        } finally {
          // 隐藏加载提示
          uni.hideLoading();
          // 完成后重置状态
          this.isRefreshing = false;

          // 延迟释放刷新锁，防止连续触发
          setTimeout(() => {
            this.refreshLock = false;
          }, 500);
        }
      }, 800);
    },
    async fetchArticleList() {
      try {
        const res = await getArticleList();

        if (res.code === 200) {
          this.articles = res.rows.map(item => ({
            id: item.id,
            title: item.title,
            summary: removeHtmlTags(item.content, 100),
            publishTime: item.createTime || "2024-10-01",
            likes: item.likes || 0,
            comments: item.comments || 0,
            collects: item.collects || 0,
            postId: item.postId
          }));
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
  height: calc(100vh - 50px);
  /* 减去顶部导航栏和底部导航栏高度 */
  padding-bottom: 60rpx;
  /* 增加底部内边距，确保内容不被遮挡 */

  /* 刷新提示样式 */
  .refresh-tip {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 20rpx 0;

    .refresh-icon {
      margin-bottom: 10rpx;

      .loading {
        display: inline-block;
        animation: rotate 1s linear infinite;
      }

      @keyframes rotate {
        from {
          transform: rotate(0deg);
        }

        to {
          transform: rotate(360deg);
        }
      }
    }

    .refresh-text {
      color: #666;
      font-size: 24rpx;
    }
  }

  .article-list {
    padding: 15px;
    min-height: 100%;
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
        word-wrap: break-word;
        /* 允许长单词换行 */
        word-break: break-all;
        /* 在任意字符间断行 */
        overflow: hidden;
        /* 溢出隐藏 */
      }

      .article-summary {
        color: #666;
        font-size: 14px;
        line-height: 1.4;
        word-wrap: break-word;
        /* 允许长单词换行 */
        word-break: break-all;
        /* 在任意字符间断行 */
        overflow: hidden;
        /* 溢出隐藏 */
      }

      .article-time {
        display: flex;
        justify-content: space-between;
        color: #999;
        font-size: 12px;
        margin-top: 10px;
        flex-wrap: wrap;
        /* 允许在需要时换行 */

        .iconfont {
          font-size: 12px;
          margin-left: 2px;
        }
      }
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 50px 0;
      color: #999;

      .empty-text {
        font-size: 16px;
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
    z-index: 10;
    /* 确保按钮在内容上方 */
  }
}
</style>