<template>
  <view class="container">
	  <image :src="news.imageUrl" mode="aspectFill" class="news-image"></image>
    <view class="news-detail-container">
      <view class="news-content">
        <text class="news-title">{{ news.title }}</text> <br>
        <text class="news-summary">{{ news.summary }}</text><br>
        <text class="news-body">{{ news.body }}</text>
        <view class="news-footer">
          <text class="news-time">发布于：{{ news.time }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>

export default {
  components: {
	  
  },
  data() {
    return {
      news: {}, // 存储新闻详情数据
    };
  },
  onLoad(options) {
    // 从 URL 获取新闻的 ID 参数
    const newsId = parseInt(options.id);;
    
    // 根据新闻 ID 从数据源中获取新闻详情
    this.fetchNewsDetail(newsId);
  },
  methods: {
    fetchNewsDetail(newsId) {
      // 假设这是模拟的新闻数据，根据 ID 查找对应的新闻
      const allNews = [
        {
          id: 1,
          title: "现代农业发展新趋势",
          summary: "智慧农业技术正在改变传统种植方式，物联网与大数据应用提升农田管理效率...",
          body: "详细内容：近年来，现代农业取得了快速发展，特别是在智慧农业领域，技术的应用使得农业生产效率得到了提升。物联网、人工智能、大数据等技术的结合，正在推动农业现代化进程...",
          imageUrl: "/static/1.png",
          time: "2025-02-16 12:00",
        },
        {
          id: 2,
          title: "数字化转型带来的商业革命",
          summary: "数字技术正在打破传统商业模式，创造新的商机...",
          body: "详细内容：在全球范围内，数字化转型成为推动经济发展的主要力量。通过技术创新，企业能够更好地适应市场需求和消费者偏好，进行更加精细化的经营管理...",
          imageUrl: "/static/2.png",
          time: "2025-02-16 14:30",
        },
        // 其他新闻数据...
      ];

      // 查找对应 ID 的新闻数据
      this.news = allNews.find(news => news.id == newsId) || {};
    },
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
}

.news-detail-container {
  padding: 30rpx;
}

.news-image {
  width: 100%;
  height: 400rpx;
  object-fit: cover;
}

.news-content {
  margin-top: 20rpx;
}

.news-title {
  display: block;
  text-align: center;
  font-size: 46rpx;
  font-weight: 600;
  color: #333;
  line-height: 1.4;
}

.news-summary {
	display: block;
  margin-top: 20rpx;
  font-size: 30rpx;
  color: #555;
  line-height: 1.6;
  text-indent: 2em;
}

.news-body {
	display: block;
  margin-top: 20rpx;
  font-size: 28rpx;
  color: #444;
  line-height: 1.8;
  text-indent: 2em;
}

.news-footer {
  margin-top: 30rpx;
  display: flex;
  justify-content: flex-end;
}

.news-time {
  color: #999;
  font-size: 24rpx;
}
</style>
