<template>
  <view class="page-container">
    <!-- 顶部搜索区域
    <view class="header">
      <view class="search-box">
        <text class="iconfont icon-search">&#xe67d;</text>
        <input type="text" placeholder="搜索农业知识" v-model="searchText" @input="searchArticles" class="search-input" />
      </view>
    </view> -->

    <!-- 内容区域 -->
    <scroll-view scroll-y="true" class="content-scroll">
      <!-- 推荐区域 -->
      <view class="featured-section">
        <view class="section-header">
          <text class="section-title">精选推荐</text>
          <text class="section-more" @click="showMoreFeatured">查看更多</text>
        </view>

        <scroll-view scroll-x="true" class="featured-scroll" show-scrollbar="false">
          <view class="featured-item" v-for="article in featuredArticles" :key="article.id"
            @click="goToArticleDetail(article.id)">
            <view class="featured-image" :style="{ backgroundImage: `url(${article.imageUrl})` }">
              <view class="featured-badge">{{ getCategoryName(article.categoryId) }}</view>
            </view>
            <view class="featured-content">
              <text class="featured-title">{{ article.title }}</text>
              <text class="featured-summary">{{ article.summary }}</text>
            </view>
          </view>
        </scroll-view>
      </view>

      <!-- 文章列表 -->
      <view class="article-list">
        <view class="article-item" v-for="article in filteredArticles" :key="article.id"
          @click="goToArticleDetail(article.id)">
          <view class="article-content">
            <view class="article-header">
              <text class="article-title">{{ article.title }}</text>
              <view class="article-badge">{{ getCategoryName(article.categoryId) }}</view>
            </view>
            <text class="article-summary">{{ article.summary }}</text>
            <view class="article-footer">
              <text class="article-time">{{ article.time }}</text>
              <view class="article-stats">
                <text class="stat-item">阅读 {{ article.views || 0 }}</text>
              </view>
            </view>
          </view>
          <view class="article-image" v-if="article.imageUrl">
            <image :src="article.imageUrl" mode="aspectFill"></image>
          </view>
        </view>

        <!-- 加载更多 -->
        <view class="load-more" v-if="filteredArticles.length > 0">
          <text class="load-more-text">{{ isLoadingMore ? '加载中...' : '已经到底了' }}</text>
        </view>

        <!-- 无数据提示 -->
        <view class="empty-tips" v-if="filteredArticles.length === 0">
          <image src="/static/images/empty.png" mode="aspectFit" class="empty-image"></image>
          <text class="empty-text">暂无相关内容</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      searchText: '',
      isLoadingMore: false,
      categories: [
        { id: 'all', name: '全部' },
        { id: 'pest', name: '害虫防治' },
        { id: 'planting', name: '种植技术' },
        { id: 'eco', name: '生态农业' },
        { id: 'policy', name: '政策法规' },
        { id: 'tech', name: '智慧农业' }
      ],
      articles: [
        {
          id: 1,
          title: '2024年农业补贴政策解读',
          summary: '加大粮食生产补贴，支持绿色农业技术推广，优化资金管理确保精准发放。强化农业保险，推动机械化和智能化转型，促进东中西部均衡发展，助力乡村振兴和农业可持续增长。',
          time: '2024-10-01',
          views: 328,
          categoryId: 'pest',
          imageUrl: 'http://123.249.36.252:8082/profile/upload/2025/04/19/2024年农业补贴政策_20250419184045A028.jpg',
          featured: true
        },
        {
          id: 2,
          title: '测土配方施肥技术指南',
          summary: '有机农业通过生态循环和天然投入品生产安全食品，保护土壤与生物多样性，推动绿色农业转型，助力可持续发展。',
          time: '2024-10-02',
          views: 256,
          categoryId: 'pest',
          imageUrl: 'http://123.249.36.252:8082/profile/upload/2025/04/19/测土配方施肥技术_20250419184521A037.jpg'
        },
        {
          id: 3,
          title: '常见农田害虫防治方法',
          summary: '农田害虫通过啃食、传病威胁作物产量。蚜虫、稻飞虱、棉铃虫等需针对性防治，结合轮作、生物天敌、科学用药等绿色防控技术，构建"预防为主、综合防治"体系，保障农业可持续发展。',
          time: '2024-10-03',
          views: 412,
          categoryId: 'planting',
          imageUrl: 'http://123.249.36.252:8082/profile/upload/2025/04/19/常见农田害虫_20250419184220A030.jpg',
          featured: true
        },
        {
          id: 4,
          title: '农田生态系统中的天敌利用',
          summary: '通过保护瓢虫、寄生蜂等天敌，结合生态种植与科学用药，构建自然控害体系，减少农药使用30%以上，实现绿色防控与农田生态平衡。',
          time: '2024-10-05',
          views: 198,
          categoryId: 'eco',
          imageUrl: 'http://123.249.36.252:8082/profile/upload/2025/04/19/农田生态系统中天敌利用_20250419184239A031.jpg'
        },
        {
          id: 5,
          title: '如何预防农田害虫滋生',
          summary: '优选抗虫品种，改良土壤健康，加强田间管理，配合生物防治与物理阻隔，构建"预防为主、综合防控"体系，实现减药控害、稳产增收的可持续农业目标。',
          time: '2024-10-06',
          views: 235,
          categoryId: 'planting',
          imageUrl: 'http://123.249.36.252:8082/profile/upload/2025/04/19/预防农田害虫_20250419184300A032.jpg'
        },
        {
          id: 6,
          title: '水稻高产栽培技术详解',
          summary: '优选良种、科学肥水、精准防病虫、合理密植，配套绿色栽培技术，实现水稻优质高产稳产，保障粮食安全。',
          time: '2024-10-08',
          views: 520,
          categoryId: 'policy',
          imageUrl: 'http://123.249.36.252:8082/profile/upload/2025/04/19/水稻高产栽培_20250419184314A033.jpg',
          featured: true
        },
        {
          id: 7,
          title: '有机农业与生态循环系统',
          summary: '有机农业拒绝化学合成品，采用堆肥、轮作和天敌防治构建生态循环，确保农产品安全优质，同时改善土壤健康、减少污染，是绿色农业的重要实践。',
          time: '2024-10-10',
          views: 312,
          categoryId: 'tech',
          imageUrl: 'http://123.249.36.252:8082/profile/upload/2025/04/19/有机农业与生态循环系统_20250419184336A034.jpg'
        },
        {
          id: 8,
          title: '智能农业设备应用指南',
          summary: '融合物联网、无人机与自动驾驶技术，实现精准种植、智能灌溉与高效植保，助力农业提质增效，推动产业数字化转型。',
          time: '2024-10-12',
          views: 186,
          categoryId: 'eco',
          imageUrl: 'http://123.249.36.252:8082/profile/upload/2025/04/19/智能农业设备应用_20250419184357A035.jpg'
        }
      ]
    };
  },
  computed: {
    filteredArticles() {
      let result = this.articles;

      // 根据搜索内容筛选
      if (this.searchText) {
        const searchLower = this.searchText.toLowerCase();
        result = result.filter(article =>
          article.title.toLowerCase().includes(searchLower) ||
          article.summary.toLowerCase().includes(searchLower)
        );
      }

      return result;
    },

    featuredArticles() {
      return this.articles.filter(article => article.featured);
    }
  },
  methods: {
    goToArticleDetail(articleId) {
      uni.navigateTo({
        url: `/pages/instruction/article_detail?id=${articleId}`
      });
    },

    getCategoryName(categoryId) {
      const category = this.categories.find(item => item.id === categoryId);
      return category ? category.name : '';
    },

    searchArticles() {
      // 实时搜索，使用计算属性过滤
    },

    showMoreFeatured() {
      uni.showToast({
        title: '查看更多功能开发中',
        icon: 'none'
      });
    }
  }
};
</script>

<style lang="less" scoped>
@import "../community/font/iconfont.css";

.page-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #f8f8f8;
}

/* 顶部导航和搜索区域 */
.header {
  background-color: #e0e4e0;
  padding: 30rpx 30rpx 30rpx;

  .header-title {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 20rpx;

    .title-text {
      color: #fff;
      font-size: 36rpx;
      font-weight: 600;
    }
  }

  .search-box {
    display: flex;
    align-items: center;
    background-color: rgba(255, 255, 255, 0.3);
    border-radius: 40rpx;
    padding: 12rpx 24rpx;

    .icon-search {
      color: #fff;
      font-size: 32rpx;
      margin-right: 10rpx;
    }

    .search-input {
      flex: 1;
      color: #fff;
      font-size: 28rpx;
      height: 60rpx;
      line-height: 60rpx;
    }
  }
}

/* 内容滚动区域 */
.content-scroll {
  flex: 1;
  height: 0;
  overflow: hidden;
}

/* 推荐区域 */
.featured-section {
  padding: 30rpx 0 20rpx;

  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 30rpx;
    margin-bottom: 20rpx;

    .section-title {
      font-size: 32rpx;
      font-weight: 600;
      color: #333;
      position: relative;
      padding-left: 20rpx;

      &:before {
        content: '';
        position: absolute;
        left: 0;
        top: 8rpx;
        width: 6rpx;
        height: 30rpx;
        background-color: #4caf50;
        border-radius: 3rpx;
      }
    }

    .section-more {
      font-size: 24rpx;
      color: #999;
    }
  }

  .featured-scroll {
    padding: 0 30rpx;
    white-space: nowrap;
  }

  .featured-item {
    display: inline-block;
    width: 400rpx;
    margin-right: 24rpx;
    background-color: #fff;
    border-radius: 16rpx;
    overflow: hidden;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);

    &:last-child {
      margin-right: 30rpx;
    }

    .featured-image {
      height: 200rpx;
      background-color: #f0f0f0;
      background-size: cover;
      background-position: center;
      position: relative;

      .featured-badge {
        position: absolute;
        top: 16rpx;
        left: 16rpx;
        background-color: rgba(76, 175, 80, 0.8);
        color: #fff;
        font-size: 20rpx;
        padding: 6rpx 12rpx;
        border-radius: 20rpx;
      }
    }

    .featured-content {
      padding: 20rpx;

      .featured-title {
        font-size: 28rpx;
        font-weight: 600;
        color: #333;
        margin-bottom: 10rpx;
        white-space: normal;
        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }

      .featured-summary {
        font-size: 24rpx;
        color: #999;
        white-space: normal;
        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }
    }
  }
}

/* 文章列表 */
.article-list {
  padding: 20rpx 30rpx;
  overflow: hidden;

  .article-item {
    display: flex;
    margin-bottom: 30rpx;
    background-color: #fff;
    border-radius: 16rpx;
    padding: 24rpx;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.05);

    .article-content {
      flex: 1;
      margin-right: 20rpx;
      overflow: hidden;

      .article-header {
        display: flex;
        align-items: center;
        margin-bottom: 16rpx;

        .article-title {
          font-size: 32rpx;
          font-weight: 600;
          color: #333;
          line-height: 1.4;
          flex: 1;
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
        }

        .article-badge {
          font-size: 20rpx;
          color: #4caf50;
          background-color: #f0f9eb;
          padding: 4rpx 12rpx;
          border-radius: 20rpx;
          margin-left: 16rpx;
          white-space: nowrap;
        }
      }

      .article-summary {
        font-size: 28rpx;
        color: #666;
        line-height: 1.5;
        margin-bottom: 20rpx;
        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }

      .article-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 24rpx;
        color: #999;

        .article-stats {
          display: flex;
          gap: 16rpx;
        }
      }
    }

    .article-image {
      width: 200rpx;
      height: 150rpx;
      border-radius: 8rpx;
      overflow: hidden;
      flex-shrink: 0;

      image {
        width: 100%;
        height: 100%;
      }
    }
  }

  .load-more {
    text-align: center;
    padding: 20rpx 0 40rpx;

    .load-more-text {
      font-size: 24rpx;
      color: #999;
    }
  }

  .empty-tips {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 100rpx 0;

    .empty-image {
      width: 200rpx;
      height: 200rpx;
      margin-bottom: 20rpx;
    }

    .empty-text {
      font-size: 28rpx;
      color: #999;
    }
  }
}

/* 适配iPhoneX底部安全区域 */
@supports (bottom: constant(safe-area-inset-bottom)) or (bottom: env(safe-area-inset-bottom)) {
  .article-list {
    padding-bottom: constant(safe-area-inset-bottom);
    padding-bottom: env(safe-area-inset-bottom);
  }
}
</style>