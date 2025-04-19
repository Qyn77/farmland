<template>
  <!-- 在容器上添加了背景渐变色 -->
  <view class="book-detail-container">
    <!-- 优化目录按钮样式 -->
    <button class="toc-button" @click="toggleTOC">
      <img src="/static/directory.svg" alt="">
    </button>

    <!-- 目录蒙层 - 点击关闭目录 -->
    <view v-if="showTOC" class="toc-mask" @click="closeTOC"></view>

    <!-- 从底部滑出的目录列表 -->
    <view v-if="showTOC" class="toc-drawer" :class="{ 'toc-drawer-show': showTOC }">
      <view class="toc-header">
        <view class="drawer-indicator"></view>
        <text class="toc-title">目录</text>
      </view>
      <scroll-view scroll-y class="toc-scroll" @touchstart="touchStart" @touchend="touchEnd">
        <view v-for="(chapter, index) in book.chapters" :key="index" class="toc-item"
          :class="{ active: currentChapter === index }" @click="goToChapter(index)">
          <text class="chapter-index">第{{ index + 1 }}章</text>
          {{ chapter.title }}
        </view>
      </scroll-view>
    </view>

    <!-- 添加书籍内容区域的卡片式设计 -->
    <view class="book-content" :class="{ 'hide-before-read': !isReading }">
      <!-- 封面添加阴影和悬停效果 -->
      <view class="cover-wrapper" v-if="!isReading">
        <image :src="book.cover" mode="aspectFit" class="book-cover"></image>
      </view>

      <!-- 书籍信息排版优化 -->
      <view class="book-meta" v-if="!isReading">
        <text class="book-title">{{ book.title }}</text>
        <text class="book-author">{{ book.author }}</text>
        <view class="divider"></view>
        <text class="book-description">{{ book.description }}</text>
      </view>
      <view class="star_btn" @click="startReading" v-if="!isReading">开始阅读</view>
      <!-- 章节内容卡片式设计 -->
      <view v-if="currentChapter >= 0 && isReading" class="chapter-card">
        <text class="chapter-title">{{ book.chapters[currentChapter].title }}</text>
        <scroll-view scroll-y class="chapter-scroll">
          <text class="chapter-text">{{ book.chapters[currentChapter].content }}</text>
        </scroll-view>
      </view>
      <!-- 页码显示样式优化 -->
      <view class="pagination" v-if="isReading">
        <view class="page-indicator">
          <text class="current">{{ currentChapter + 1 }}</text>
          <text class="separator">/</text>
          <text class="total">{{ book.chapters.length }}</text>
        </view>
      </view>

      <!-- 翻页按钮样式升级 -->
      <view class="action-buttons" v-if="isReading">
        <button class="btn prev-btn" @click="prevChapter" :disabled="currentChapter === 0">
          <text class="iconfont icon-arrow-left"></text>
          上一章
        </button>
        <button class="btn next-btn" @click="nextChapter" :disabled="currentChapter === book.chapters.length - 1">
          下一章
          <text class="iconfont icon-arrow-right"></text>
        </button>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      book: {
        id: null,
        cover: '',
        title: '',
        author: '',
        description: '',
        chapters: []
      },
      showTOC: false,
      currentChapter: -1,
      isReading: false,
      touchStartY: 0,
      touchEndY: 0
    };
  },
  onLoad(options) {
    const bookId = parseInt(options.id);
    // 模拟根据 id 获取书籍信息，增加章节数据
    const books = [
      {
        id: 1,
        cover: 'https://example.com/book1-cover.jpg',
        title: '《农田害虫防治大全》',
        author: '张三',
        description: '新书的重心在于"构建一个光怪陆离却合理有趣的仙侠世界"，对于一个崭新世界基础构建，即人与精怪鬼魅如何共处人间，会比较花力气和心思。当然，"传统"仙侠的套路，也会有，也是必然是不可或缺的。',
        chapters: [
          {
            title: '第一章 惊蛰',
            content: '在农田中，有许多常见的害虫会对农作物造成危害。例如，蚜虫是一种体型较小的害虫……'
          },
          {
            title: '第二章：防治方法概述',
            content: '针对不同的害虫，有多种防治方法可供选择。物理防治方法包括使用防虫网、诱捕器等……'
          }
        ]
      },
      {
        id: 2,
        cover: 'https://example.com/book2-cover.jpg',
        title: '《农事知识宝典》',
        author: '李四',
        description: '涵盖了丰富的农事知识，从种植到养殖，应有尽有。',
        chapters: [
          {
            title: '第一章：种植基础',
            content: '种植农作物需要掌握一些基础的知识，比如土壤的选择、肥料的使用等……'
          },
          {
            title: '第二章：养殖要点',
            content: '养殖过程中，要注意动物的饮食、居住环境等方面……'
          }
        ]
      }
    ];
    const foundBook = books.find(book => book.id === bookId);
    if (foundBook) {
      this.book = foundBook;
    }
  },
  methods: {
    toggleTOC() {
      this.showTOC = !this.showTOC;
    },
    closeTOC() {
      this.showTOC = false;
    },
    touchStart(e) {
      this.touchStartY = e.changedTouches[0].clientY;
    },
    touchEnd(e) {
      this.touchEndY = e.changedTouches[0].clientY;
      // 如果是向下滑动超过50px，关闭目录
      if (this.touchEndY - this.touchStartY > 50) {
        this.closeTOC();
      }
    },
    goToChapter(index) {
      this.currentChapter = index;
      this.showTOC = false;
      // 确保点击目录时进入阅读状态
      this.isReading = true;
    },
    prevChapter() {
      if (this.currentChapter > 0) {
        this.currentChapter--;
      }
    },
    nextChapter() {
      if (this.currentChapter < this.book.chapters.length - 1) {
        this.currentChapter++;
      }
    },
    startReading() {
      this.isReading = true;
      this.currentChapter = 0;
      // 确保开始阅读时目录收起
      this.showTOC = false;
    }
  }
};
</script>

<style lang="less" scoped>
.book-detail-container {
  padding: 30rpx;
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  font-family: 'Microsoft Yahei', 'PingFang SC', sans-serif;
  position: relative;
  overflow: hidden;

  .toc-button {
    position: fixed;
    top: 100rpx;
    right: 40rpx;
    width: 80rpx;
    height: 80rpx;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 8rpx 20rpx rgba(0, 0, 0, 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9;

    img {
      width: 50rpx;
      height: 50rpx;
    }
  }

  // 目录蒙层
  .toc-mask {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.4);
    z-index: 98;
    animation: fade-in 0.3s ease;
  }

  // 从底部滑出的目录抽屉
  .toc-drawer {
    position: fixed;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 80vh;
    background: #fff;
    border-radius: 30rpx 30rpx 0 0;
    box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.1);
    z-index: 99;
    transform: translateY(100%);
    transition: transform 0.3s ease-out;
    display: flex;
    flex-direction: column;

    &.toc-drawer-show {
      transform: translateY(0);
    }

    .toc-header {
      padding: 20rpx 0 30rpx;
      text-align: center;
      position: relative;
      border-bottom: 1px solid #f0f0f0;

      .drawer-indicator {
        width: 60rpx;
        height: 8rpx;
        background: #ddd;
        border-radius: 4rpx;
        margin: 0 auto 20rpx;
      }

      .toc-title {
        font-size: 34rpx;
        font-weight: 500;
        color: #333;
      }
    }

    .toc-scroll {
      flex: 1;
      padding: 10rpx 0;
    }

    .toc-item {
      padding: 30rpx 40rpx;
      font-size: 30rpx;
      color: #333;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      border-bottom: 1rpx solid #f5f5f5;

      &.active {
        color: #4caf50;
        background: #f8f9ff;
        font-weight: 500;
      }

      .chapter-index {
        color: #999;
        margin-right: 30rpx;
        font-size: 26rpx;
      }

      &:active {
        background-color: #f5f5f5;
      }
    }
  }

  .star_btn {
    margin: 0 auto;
    width: 50%;
    height: 80rpx;
    line-height: 80rpx;
    text-align: center;
    color: #fff;
    font-size: 28rpx;
    border-radius: 50rpx;
    background: #4caf50;
  }

  .book-content {
    background: #fff;
    border-radius: 24rpx;
    padding: 40rpx;
    box-shadow: 0 12rpx 30rpx rgba(0, 0, 0, 0.08);
    margin-top: 30rpx;

    &.hide-before-read {

      .cover-wrapper,
      .book-meta {
        display: block;
      }

      .chapter-card,
      .pagination,
      .action-buttons {
        display: none;
      }
    }

    .cover-wrapper {
      padding: 20rpx;
      background: #fff;
      border-radius: 16rpx;
      box-shadow: 0 8rpx 20rpx rgba(0, 0, 0, 0.06);
      margin: -70rpx auto 40rpx;
      width: fit-content;
      transition: transform 0.3s;

      &:active {
        transform: scale(0.98);
      }

      .book-cover {
        width: 400rpx;
        height: 520rpx;
        border-radius: 12rpx;
      }
    }

    .book-meta {
      text-align: center;
      margin-bottom: 50rpx;

      .book-title {
        display: block;
        font-size: 40rpx;
        font-weight: 600;
        color: #333;
        margin-bottom: 20rpx;
      }

      .book-author {
        display: block;
        font-size: 28rpx;
        color: #888;
        margin-bottom: 30rpx;
      }

      .divider {
        width: 80rpx;
        height: 4rpx;
        background: #4caf50;
        margin: 0 auto 30rpx;
        border-radius: 2rpx;
      }

      .book-description {
        font-size: 26rpx;
        color: #666;
        line-height: 1.8;
        padding: 0 40rpx;
      }
    }

    .chapter-card {
      background: #f8f9ff;
      border-radius: 16rpx;
      padding: 30rpx;
      margin-bottom: 40rpx;

      .chapter-title {
        display: block;
        font-size: 32rpx;
        font-weight: 500;
        color: #333;
        margin-bottom: 30rpx;
        padding-bottom: 20rpx;
        border-bottom: 2rpx solid #eee;
      }

      .chapter-scroll {
        max-height: 600rpx;
      }

      .chapter-text {
        font-size: 28rpx;
        color: #555;
        line-height: 1.8;
        text-indent: 2em;
      }
    }

    .pagination {
      text-align: center;
      margin: 40rpx 0;

      .page-indicator {
        display: inline-flex;
        align-items: baseline;
        background: #f0f2f5;
        padding: 12rpx 40rpx;
        border-radius: 100rpx;

        .current {
          font-size: 36rpx;
          color: #4caf50;
          font-weight: 600;
        }

        .separator {
          font-size: 28rpx;
          color: #999;
          margin: 0 12rpx;
        }

        .total {
          font-size: 28rpx;
          color: #666;
        }
      }
    }

    .action-buttons {
      display: flex;
      gap: 30rpx;
      justify-content: center;

      .btn {
        flex: 1;
        max-width: 300rpx;
        height: 80rpx;
        border: none;
        border-radius: 50rpx;
        font-size: 28rpx;
        transition: all 0.3s;
        display: flex;
        align-items: center;
        justify-content: center;


        &.prev-btn {
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          color: #666;
        }

        &.next-btn {
          background: linear-gradient(135deg, #4CAF50 0%, #388E3C 100%);
          color: #fff;
        }

        &:disabled {
          opacity: 0.6;
          filter: grayscale(0.5);
        }

        &:active {
          transform: scale(0.96);
        }
      }
    }
  }
}

@keyframes fade-in {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}
</style>