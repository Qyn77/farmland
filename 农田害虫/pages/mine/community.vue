<template>
  <view class="container" @tap.stop="onContainerClick">
    <view class="article-list">
      <template v-if="articles.length > 0">
        <view class="article-item" v-for="(article, index) in articles" :key="article.id"
          @tap.stop="goToArticleDetail(article.postId)">
          <view class="article-title">{{ article.title }}</view>
          <view class="article-summary">{{ article.summary }}</view>
          <view class="article-time">{{ article.publishTime }}</view>
          <view class="more-btn" @tap.stop="toggleMenu(index)">
            <text>...</text>
          </view>
          <view v-if="showMenu[index]" class="action-menu">
            <view class="menu-item" @tap.stop="showDeleteConfirm(article.id, index)">删除</view>
            <view class="menu-item" @tap.stop="editArticle(article.postId)">编辑</view>
          </view>
        </view>
      </template>
      <template v-else>
        <view class="no-posts">暂无社区动态...</view>
      </template>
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
      deleteArticleIndex: null
    };
  },
  created() {
    this.initMenuState();
  },
  async onLoad() {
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
  methods: {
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
.container {
  padding: 20px;

  .article-list {
    .article-item {
      border: 1px solid #eee;
      border-radius: 10px;
      padding: 20px;
      margin-bottom: 20px;
      transition: background-color 0.2s;
      position: relative;

      &:active {
        background-color: #f5f5f5;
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

      .more-btn {
        width: 40px;
        height: 40px;
        position: absolute;
        right: 0;
        top: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 28px;
        color: #666;
      }

      .iconfont {
        font-size: 24px;
        color: #666;
      }

      .action-menu {
        position: absolute;
        top: 40px;
        right: 10px;
        background-color: #fff;
        border: 1px solid #eee;
        border-radius: 6px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        z-index: 999;
        min-width: 80px;

        .menu-item {
          padding: 12px 20px;
          color: #333;
          font-size: 14px;
          border-bottom: 1px solid #eee;

          &:active {
            background-color: #f0f0f0;
          }

          &:last-child {
            border-bottom: none;
          }
        }
      }
    }

    .no-posts {
      text-align: center;
      color: #999;
      font-size: 16px;
      padding: 40px 0;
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
    transition: opacity 0.2s;

    &:active {
      opacity: 0.8;
    }
  }
}
</style>