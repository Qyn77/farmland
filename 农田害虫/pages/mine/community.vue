<template>
  <view class="container">
    <view class="article-list">
      <template v-if="articles.length > 0">
        <view class="article-item" v-for="(article, index) in articles" :key="article.id" @click="goToArticleDetail(article.id)">
          <view class="article-title">{{ article.title }}</view>
          <view class="article-summary">{{ article.summary }}</view>
          <view class="article-time">{{ article.publishTime }}</view>
          <view class="more-btn" @click.stop="toggleMenu(index)">
            <view class="dot"></view>
            <view class="dot"></view>
            <view class="dot"></view>
          </view>
          <view v-show="showMenu[index]" class="action-menu">
            <view class="menu-item" @click.stop="deleteArticle(article.id, index)">删除</view>
			<view class="menu-item">编辑</view>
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
      ],
      showMenu: []
    };
  },
  methods: {
    goToArticleDetail(articleId) {
      uni.navigateTo({
        url: `/pages/community/articleDetail?id=${articleId}`
      });
    },
    toggleMenu(index) {
      this.showMenu[index] = !this.showMenu[index];
      // 当显示菜单时，监听 document 的点击事件
      if (this.showMenu[index]) {
        document.addEventListener('click', this.handleDocumentClick);
      } else {
        document.removeEventListener('click', this.handleDocumentClick);
      }
    },
    handleDocumentClick(event) {
      const moreBtns = document.querySelectorAll('.more-btn');
      const actionMenus = document.querySelectorAll('.action-menu');
      let isInsideMenuOrButton = false;
      moreBtns.forEach((btn) => {
        if (btn.contains(event.target)) {
          isInsideMenuOrButton = true;
        }
      });
      actionMenus.forEach((menu) => {
        if (menu.contains(event.target)) {
          isInsideMenuOrButton = true;
        }
      });
      if (!isInsideMenuOrButton) {
        this.showMenu = this.showMenu.map(() => false);
        document.removeEventListener('click', this.handleDocumentClick);
      }
    },
    deleteArticle(articleId, index) {
      this.articles = this.articles.filter(article => article.id !== articleId);
      this.showMenu[index] = false;
      document.removeEventListener('click', this.handleDocumentClick);
    }
  },
  beforeDestroy() {
    document.removeEventListener('click', this.handleDocumentClick);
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
      cursor: pointer;
      background-color: #fff;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
      transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
      position: relative;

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

      .more-btn {
        position: absolute;
        bottom: 10px;
        right: 10px;
        display: flex;
        flex-direction: row; 
        gap: 3px;
        cursor: pointer;
      }

      .dot {
        width: 3px;
        height: 3px;
        background-color: #999;
        border-radius: 50%;
      }

      .action-menu {
        position: absolute;
        bottom: 20px;
        right: 5px;
        background-color: #fff;
        border: 1px solid #eee;
        border-radius: 6px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        .menu-item {
          padding: 8px 16px;
          color: #333;
          font-size: 14px;
          &:hover {
            background-color: #f5f5f5;
          }
        }
      }
    }
    .no-posts {
      text-align: center;
      color: #999;
      font-size: 16px;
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