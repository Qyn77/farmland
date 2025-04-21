<template>
  <view class="container">
    <!-- 页面标题 -->
    <view class="page-header">
      <view class="header-title">
        <text class="title-icon iconfont icon-shoucang"></text>
        <text class="title-text">我的收藏</text>
      </view>
      <view class="header-divider"></view>
    </view>

    <!-- 文章列表 -->
    <view class="article-list" v-if="articles.length > 0">
      <view class="article-item" v-for="article in articles" :key="article.id"
        @click="goToArticleDetail(article.postId)">
        <view class="article-content">
          <view class="article-title">{{ article.title }}</view>
          <view class="article-summary">{{ article.summary }}</view>
          <view class="article-meta">
            <view class="meta-date">
              <text class="iconfont icon-time"></text>
              <text>{{ article.publishTime }}</text>
            </view>
            <view class="meta-stats">
              <view class="stat-item">
                <text class="iconfont icon-dianzan"></text>
                <text>{{ article.likes || 0 }}</text>
              </view>
              <view class="stat-item">
                <text class="iconfont icon-shoucang"></text>
                <text>{{ article.collects || 0 }}</text>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- 空状态 -->
    <view class="empty-state" v-else>
      <view class="empty-icon">
        <text class="iconfont icon-empty"></text>
      </view>
      <view class="empty-text">暂无收藏内容</view>
      <view class="empty-subtext">你的收藏列表空空如也，去社区看看吧</view>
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
      articles: []
    };
  },
  async onLoad() {
    // 获取用户id
    const userIdStore = useUserIdStore();
    const userId = userIdStore.getUserId();
    console.log(userId);

    // 显示加载效果
    uni.showLoading({
      title: '加载中...',
      mask: true
    });

    try {
      // 获取收藏列表
      const res = await getMyCollectList(userId);

      if (res.code === 200 && res.rows && res.rows.length > 0) {
        // 直接替换整个articles数组，而不是修改第一个元素
        this.articles = res.rows.map(item => ({
          id: item.id,
          title: item.title,
          summary: removeHtmlTags(item.content, 100),
          publishTime: item.publishTime || "2024-10-01",
          likes: item.likes,
          collects: item.collects,
          postId: item.postId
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
@import "font/iconfont.css";

.container {
  padding: 30rpx;
  min-height: 100vh;
  background-color: #f8f9fa;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
}

.page-header {
  margin-bottom: 40rpx;

  .header-title {
    display: flex;
    align-items: center;
    margin-bottom: 16rpx;

    .title-icon {
      font-size: 40rpx;
      color: #4caf50;
      margin-right: 12rpx;
    }

    .title-text {
      font-size: 36rpx;
      font-weight: 600;
      color: #333;
    }
  }

  .header-divider {
    height: 6rpx;
    width: 100rpx;
    background: linear-gradient(90deg, #4caf50, #81c784);
    border-radius: 3rpx;
  }
}

.article-list {
  .article-item {
    border-radius: 16rpx;
    margin-bottom: 30rpx;
    background-color: #fff;
    box-shadow: 0 8rpx 20rpx rgba(0, 0, 0, 0.05);
    overflow: hidden;
    transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;

    &:active {
      transform: translateY(-4rpx);
      box-shadow: 0 12rpx 24rpx rgba(0, 0, 0, 0.08);
    }

    .article-content {
      padding: 30rpx;
    }

    .article-title {
      font-weight: 600;
      font-size: 32rpx;
      margin-bottom: 16rpx;
      color: #222;
      line-height: 1.4;
    }

    .article-summary {
      color: #666;
      font-size: 28rpx;
      line-height: 1.5;
      margin-bottom: 24rpx;
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .article-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 16rpx;
      border-top: 1rpx solid #f0f0f0;

      .meta-date {
        color: #999;
        font-size: 24rpx;
        display: flex;
        align-items: center;

        .iconfont {
          margin-right: 6rpx;
          font-size: 24rpx;
        }
      }

      .meta-stats {
        display: flex;
        align-items: center;

        .stat-item {
          display: flex;
          align-items: center;
          color: #999;
          font-size: 24rpx;
          margin-left: 20rpx;

          .iconfont {
            margin-right: 6rpx;
            font-size: 26rpx;
          }
        }
      }
    }
  }
}

.empty-state {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60rpx;

  .empty-icon {
    font-size: 120rpx;
    color: #ddd;
    margin-bottom: 30rpx;

    .iconfont {
      &.icon-empty::before {
        content: "📕";
      }
    }
  }

  .empty-text {
    font-size: 32rpx;
    font-weight: 500;
    color: #666;
    margin-bottom: 12rpx;
  }

  .empty-subtext {
    font-size: 26rpx;
    color: #999;
    text-align: center;
  }
}

/* 兼容图标字体 */
.iconfont {
  &.icon-time::before {
    content: "🕒";
  }

  &.icon-dianzan::before {
    content: "👍";
  }

  &.icon-shoucang::before {
    content: "⭐";
  }
}
</style>