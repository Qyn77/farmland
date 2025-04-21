<template>
  <view class="container">
    <!-- 内容滚动区域 -->
    <scroll-view scroll-y class="news-scroll" show-scrollbar="true">
      <!-- 图片在滚动区域内 -->
      <image :src="news.imageUrl || '/static/1.png'" mode="aspectFill" class="header-image"></image>

      <view class="news-detail-container">
        <text class="news-title">{{ news.title }}</text>
        <view class="news-time-bar">
          <text class="news-time">发布于：{{ news.createTime || '最近更新' }}</text>
        </view>
        <rich-text :nodes="formattedContent" class="news-body"></rich-text>
        <!-- 添加底部安全区域 -->
        <view class="safe-bottom-area"></view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
import { useNewsStore } from '@/stores/news';
export default {
  components: {

  },
  data() {
    return {
      news: {}, // 存储新闻详情数据
      newsId: 0,
      formattedContent: ''
    };
  },
  onLoad(options) {
    // 从 URL 获取新闻的 ID 参数
    this.newsId = parseInt(options.id);
    console.log('新闻ID:', this.newsId);
    this.fetchNewsDetail();
  },
  methods: {
    fetchNewsDetail() {
      const newsStore = useNewsStore();
      // 从store获取新闻详情
      const newsDetail = newsStore.getNewsDetail(this.newsId);
      console.log('获取到的新闻详情:', newsDetail);

      if (newsDetail) {
        // 如果找到新闻，直接使用
        this.news = newsDetail;
        // 设置默认图片（如果没有）
        if (!this.news.imageUrl) {
          this.news.imageUrl = '/static/1.png';
        }

        // 处理内容格式，添加段落缩进
        this.formatContent();
      } else {
        // 如果未找到，显示提示并返回
        uni.showToast({
          title: '未找到该新闻',
          icon: 'none'
        });
        setTimeout(() => {
          uni.navigateBack();
        }, 1500);
      }
    },
    // 格式化内容，添加段落缩进
    formatContent() {
      if (!this.news.content) {
        this.formattedContent = '';
        return;
      }

      // 分割段落
      const paragraphs = this.news.content.split('\n').filter(p => p.trim());

      // 构建HTML内容
      let htmlContent = '';

      paragraphs.forEach(paragraph => {
        htmlContent += `<p style="text-indent: 2em; margin-bottom: 20rpx; line-height: 1.8;">${paragraph.trim()}</p>`;
      });

      this.formattedContent = htmlContent;
    },
    // 返回上一页
    goBack() {
      uni.navigateBack();
    }
  },
};
</script>

<style lang="less" scoped>
* {
  box-sizing: border-box;
}

.container {
  display: flex;
  flex-direction: column;
  background: #f5faf5;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  padding: 0;
  height: 100vh;
  overflow: hidden;
  /* 防止整个页面滚动 */
}

/* 导航栏样式 */
.nav-bar {
  display: flex;
  align-items: center;
  height: 90rpx;
  background-color: #fff;
  position: relative;
  padding: 0 20rpx;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.nav-back {
  padding: 20rpx;
  display: flex;
  align-items: center;
}

.back-icon {
  font-family: "iconfont";
  font-size: 38rpx;
  color: #333;
}

.nav-title {
  position: absolute;
  left: 0;
  right: 0;
  text-align: center;
  font-size: 34rpx;
  font-weight: 500;
  color: #333;
}

/* 滚动区域 */
.news-scroll {
  flex: 1;
  height: 100vh;
}

.header-image {
  width: 100%;
  height: 400rpx;
  object-fit: cover;
}

.news-detail-container {
  padding: 30rpx;
  padding-bottom: 120rpx;
  /* 增加底部内边距 */
  background: #f5faf5;
}

.news-title {
  display: block;
  font-size: 42rpx;
  font-weight: 600;
  color: #333;
  line-height: 1.4;
  margin-bottom: 20rpx;
}

.news-time-bar {
  margin-bottom: 30rpx;
  padding-bottom: 20rpx;
  border-bottom: 1px solid #eaeaea;
}

.news-time {
  color: #999;
  font-size: 24rpx;
}

.news-body {
  font-size: 30rpx;
  color: #333;
  line-height: 1.8;
}

/* 底部安全区域 */
.safe-bottom-area {
  height: 50rpx;
  width: 100%;
}
</style>
