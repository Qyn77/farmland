<template>
  <view class="container">
    <!-- 页面标题 -->
    <view class="page-header">
      <view class="header-title">
        <text class="title-icon iconfont icon-community"></text>
        <text class="title-text">我的动态</text>
      </view>
      <view class="header-divider"></view>
    </view>

    <scroll-view scroll-y="true" class="scroll-container" refresher-enabled="true" :refresher-triggered="isRefreshing"
      @refresherrefresh="onRefresh" @tap.stop="onContainerClick">
      <view class="article-list">
        <template v-if="articles.length > 0">
          <view class="article-item" v-for="(article, index) in articles" :key="article.id"
            @tap.stop="goToArticleDetail(article.postId)">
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

            <view class="more-btn" @tap.stop="toggleMenu(index)">
              <text class="iconfont icon-more"></text>
            </view>

            <view v-if="showMenu[index]" class="action-menu">
              <view class="menu-item" @tap.stop="showDeleteConfirm(article.id, index)">
                <text class="iconfont icon-delete"></text>
                <text>删除</text>
              </view>
              <view class="menu-item" @tap.stop="editArticle(article.postId)">
                <text class="iconfont icon-edit"></text>
                <text>编辑</text>
              </view>
            </view>
          </view>
        </template>
        <template v-else>
          <!-- 空状态 -->
          <view class="empty-state">
            <view class="empty-icon">
              <text class="iconfont icon-empty"></text>
            </view>
            <view class="empty-text">暂无社区动态</view>
            <view class="empty-subtext">快去发布你的第一条动态吧</view>
          </view>
        </template>
      </view>
    </scroll-view>

    <!-- 发布按钮 -->
    <view class="publish-button" @tap="goToPublish">
      <text class="button-icon iconfont icon-add"></text>
      <text class="button-text">发布</text>
    </view>
  </view>
</template>

<script>
import { deleteArticle } from '@/api/community.js';
import { useUserIdStore } from '@/stores/userId';
import { getMyArticleList } from '@/api/mine.js';
import { removeHtmlTags } from '@/utils/removeHtml';

export default {

  data() {
    return {
      articles: [],
      showMenu: [false, false],
      deleteArticleId: null,
      deleteArticleIndex: null,
      isRefreshing: false
    };
  },
  created() {
    this.initMenuState();
  },
  async onLoad() {
    await this.loadArticles();
  },
  methods: {
    /**
     * 加载文章列表数据
     */
    async loadArticles() {
      const userIdStore = useUserIdStore();
      const userId = userIdStore.getUserId();
      console.log(userId);

      // 显示加载效果
      uni.showLoading({
        title: '加载中...',
        mask: true
      });

      try {
        const res = await getMyArticleList(userId);
        console.log(res)
        if (res.code === 200) {
          this.articles = res.rows.map(item => ({
            id: item.id,
            title: item.title,
            summary: removeHtmlTags(item.content, 100),
            publishTime: item.createTime || "2024-10-01",
            likes: item.likes || 0,
            comments: item.comments || 0,
            collects: item.collects || 0,
            postId: item.postId,
          }));
          // 初始化菜单状态
          this.initMenuState();
        }
      } catch (error) {
        console.error('获取文章列表失败:', error);
        uni.showToast({
          title: error.msg || '获取文章列表失败',
          icon: 'none'
        });
      } finally {
        // 无论成功或失败，都隐藏加载效果
        uni.hideLoading();
      }
    },

    /**
     * 处理下拉刷新事件
     */
    async onRefresh() {
      this.isRefreshing = true;
      try {
        await this.loadArticles();
        uni.showToast({
          title: '刷新成功',
          icon: 'success',
          duration: 1000
        });
      } catch (error) {
        console.error('刷新失败:', error);
      } finally {
        this.isRefreshing = false;
      }
    },

    /**
     * 处理容器点击事件，关闭所有菜单
     * 当点击页面空白区域时，关闭所有打开的菜单
     */
    onContainerClick() {
      if (this.showMenu.some(state => state === true)) {
        this.closeAllMenus();
      }
    },

    /**
     * 初始化菜单状态数组
     * 根据文章数量创建对应长度的数组，初始值都为false
     */
    initMenuState() {
      this.showMenu = this.articles.map(() => false);
    },

    /**
     * 跳转到文章详情页
     * @param {number} articleId - 文章ID
     */
    goToArticleDetail(articleId) {
      uni.navigateTo({
        url: `/pages/community/articleDetail?id=${articleId}`
      });
    },

    /**
     * 切换指定文章的菜单显示状态
     * @param {number} index - 文章在数组中的索引
     */
    toggleMenu(index) {
      const newMenuState = this.articles.map((_, i) => false);
      newMenuState[index] = !this.showMenu[index];
      this.showMenu = newMenuState;

      if (this.showMenu[index]) {
        this.autoCloseTimer = setTimeout(() => {
          this.showMenu[index] = false;
        }, 5000);
      } else {
        clearTimeout(this.autoCloseTimer);
      }
    },

    /**
     * 关闭所有文章的菜单
     */
    closeAllMenus() {
      this.showMenu = this.showMenu.map(() => false);
      clearTimeout(this.autoCloseTimer);
    },

    /**
     * 显示删除确认弹窗
     * @param {number} articleId - 要删除的文章ID
     * @param {number} index - 文章在数组中的索引
     */
    showDeleteConfirm(articleId, index) {
      this.deleteArticleId = articleId;
      this.deleteArticleIndex = index;
      this.closeAllMenus();
      // 使用uni-app的API显示确认弹窗
      uni.showModal({
        title: '删除文章',
        content: '确定要删除这篇文章吗？',
        success: (res) => {
          if (res.confirm) {
            this.confirmDelete();
          }
        }
      });
    },

    /**
     * 确认删除文章
     * 调用删除API，根据返回结果处理删除逻辑
     */
    async confirmDelete() {
      try {
        uni.showLoading({
          title: '删除中...',
          mask: true
        });

        // 获取要删除的文章对象
        const article = this.articles.find(article => article.id === this.deleteArticleId);
        if (!article) {
          throw new Error('未找到要删除的文章');
        }

        // 使用postId进行删除
        const res = await deleteArticle(article.postId);
        if (res.code === 200) {
          // 从列表中移除已删除的文章
          this.articles = this.articles.filter(article => article.id !== this.deleteArticleId);

          uni.showToast({
            title: '删除成功',
            icon: 'success'
          });
        } else {
          uni.showToast({
            title: res.msg || '删除失败',
            icon: 'none'
          });
        }
      } catch (error) {
        console.error('删除失败:', error);
        uni.showToast({
          title: error.msg || '删除失败',
          icon: 'none'
        });
      } finally {
        uni.hideLoading();
      }
    },

    /**
     * 取消删除操作
     * 重置删除相关的状态
     */
    cancelDelete() {
      this.deleteArticleId = null;
      this.deleteArticleIndex = null;
    },

    /**
     * 编辑文章
     * @param {number} articleId - 要编辑的文章ID
     */
    editArticle(articleId) {
      uni.navigateTo({
        url: `/pages/community/articleUpdata?id=${articleId}`
      });
      this.closeAllMenus();
    },

    /**
     * 跳转到发布页面
     */
    goToPublish() {
      uni.navigateTo({
        url: '/pages/community/articlePublish'
      });
    },

    /**
     * 测试菜单切换功能
     */
    testToggle() {
      this.toggleMenu(0);
    }
  },
  beforeDestroy() {
    clearTimeout(this.autoCloseTimer);
  }
};
</script>

<style lang="less" scoped>
@import "font/iconfont.css";

.container {
  height: 100vh;
  box-sizing: border-box;
  position: relative;
  background-color: #f8f9fa;
  padding-top: 20rpx;
}

.page-header {
  padding: 0 30rpx;
  margin-bottom: 30rpx;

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

.scroll-container {
  height: calc(100% - 100rpx);
  flex: 1;
}

.article-list {
  padding: 0 30rpx 120rpx;

  .article-item {
    background-color: #fff;
    border-radius: 16rpx;
    margin-bottom: 30rpx;
    box-shadow: 0 6rpx 16rpx rgba(0, 0, 0, 0.04);
    position: relative;
    overflow: hidden;
    transition: transform 0.2s, box-shadow 0.2s;

    &:active {
      transform: translateY(-2rpx);
      box-shadow: 0 10rpx 20rpx rgba(0, 0, 0, 0.08);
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
      padding-right: 60rpx; // 为更多按钮留出空间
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
      padding-top: 20rpx;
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

  .more-btn {
    position: absolute;
    right: 16rpx;
    top: 16rpx;
    width: 60rpx;
    height: 60rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 30rpx;

    &:active {
      background-color: rgba(0, 0, 0, 0.05);
    }

    .iconfont {
      font-size: 40rpx;
      color: #777;
    }
  }

  .action-menu {
    position: absolute;
    top: 70rpx;
    right: 20rpx;
    background-color: #fff;
    border-radius: 12rpx;
    box-shadow: 0 6rpx 20rpx rgba(0, 0, 0, 0.15);
    z-index: 999;
    min-width: 180rpx;
    overflow: hidden;

    .menu-item {
      padding: 20rpx 24rpx;
      color: #333;
      font-size: 28rpx;
      display: flex;
      align-items: center;

      &:not(:last-child) {
        border-bottom: 1rpx solid #f0f0f0;
      }

      &:active {
        background-color: #f5f5f5;
      }

      .iconfont {
        margin-right: 10rpx;
        font-size: 30rpx;

        &.icon-delete {
          color: #f44336;
        }

        &.icon-edit {
          color: #4caf50;
        }
      }
    }
  }
}

.empty-state {
  padding: 100rpx 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  .empty-icon {
    font-size: 120rpx;
    color: #ddd;
    margin-bottom: 30rpx;

    .iconfont {
      &.icon-empty::before {
        content: "📃";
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

.publish-button {
  position: fixed;
  bottom: 120rpx;
  right: 40rpx;
  background: linear-gradient(135deg, #4caf50, #388e3c);
  color: #fff;
  width: 180rpx;
  height: 80rpx;
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 16rpx rgba(76, 175, 80, 0.3);
  transition: transform 0.2s;
  z-index: 10;

  &:active {
    transform: scale(0.95);
    box-shadow: 0 4rpx 10rpx rgba(76, 175, 80, 0.2);
  }

  .button-icon {
    font-size: 32rpx;
    margin-right: 8rpx;
  }

  .button-text {
    font-size: 28rpx;
    font-weight: 500;
    letter-spacing: 2rpx;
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

  &.icon-more::before {
    content: "⋮";
  }

  &.icon-delete::before {
    content: "🗑️";
  }

  &.icon-edit::before {
    content: "✎";
  }

  &.icon-add::before {
    content: "+";
  }

  &.icon-community::before {
    content: "💬";
  }
}
</style>