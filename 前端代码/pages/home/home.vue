<template>
    <view class="page-wrapper">
        <!-- 增强导航栏样式 -->
        <NavBar nav-title="新闻资讯" :show-back="false" />

        <view class="container">
            <!-- 搜索框样式升级 -->
            <view class="search-container">
                <view class="search-box">
                    <text></text>
                    <input v-model="searchKeyword" placeholder="请输入关键词搜索" placeholder-class="placeholder-style"
                        @input="handleSearchInput" />
                    <text v-if="searchKeyword" @click="clearSearch" class="cancle-btn">×</text>
                </view>
            </view>

            <!-- 新闻列表视觉优化 -->
            <scroll-view scroll-y class="news-scroll">
                <view class="news-list">
                    <view class="news-card" v-for="news in filteredNews" :key="news.id || news.nid"
                        @click="goToNewsDetail(news)" @touchstart="handleTouchStart" @touchend="handleTouchEnd">
                        <image :src="news.imageUrl || '/static/1.png'" mode="aspectFill" class="news-image"></image>
                        <view class="news-content">
                            <text class="news-title">{{ news.title }}</text>
                            <text class="news-summary">{{ news.content ? news.content.substring(0, 100) + '...' : ''
                                }}</text>
                            <view class="news-footer">
                                <text class="read-more">阅读全文</text>
                                <text class="news-time">3小时前</text>
                            </view>
                        </view>
                    </view>
                </view>
            </scroll-view>
        </view>
    </view>
</template>

<script>
import { getNewsInfo } from '@/api/home';
import { useNewsStore } from '@/stores/news';
import NavBar from '@/components/NavBar.vue';

export default {
    components: {
        NavBar
    },
    data() {
        return {
            newsList: [
                // {
                //     nid: 0,
                //     title: "现代农业发展新趋势",
                //     summary: "智慧农业技术正在改变传统种植方式，物联网与大数据应用提升农田管理效率...",
                //     imageUrl: "/static/1.png"
                // },
                // {
                //     id: 1,
                //     title: "现代农业发展新趋势",
                //     summary: "智慧农业技术正在改变传统种植方式，物联网与大数据应用提升农田管理效率...",
                //     imageUrl: "/static/1.png"
                // },
                // {
                //     id: 2,
                //     title: "现代农业发展新趋势",
                //     summary: "智慧农业技术正在改变传统种植方式，物联网与大数据应用提升农田管理效率...",
                //     imageUrl: "/static/1.png"
                // },
                // {
                //     id: 3,
                //     title: "现代农业发展新趋势",
                //     summary: "智慧农业技术正在改变传统种植方式，物联网与大数据应用提升农田管理效率...",
                //     imageUrl: "/static/1.png"
                // },
                // // 其他新闻数据...
            ],
            searchKeyword: "",
            filteredNews: [],
        };
    },
    created() {
        // 初始化 filteredNews 为 newsList
        this.filteredNews = this.newsList;
    },
    async onLoad() {
        try {
            const newsStore = useNewsStore();
            const res = await getNewsInfo();
            console.log(res);
            if (res.code === 200) {
                newsStore.setNewsList(res.rows);
                console.log('设置新闻列表');
                console.log(newsStore.getNewsList());
            }
            res.rows.forEach(item => {
                console.log(item);
                this.newsList.push(item);
            });
        } catch (error) {
            console.log(error);
        }
    },
    methods: {
        clearSearch() {
            this.searchKeyword = "";
            this.filterNews();
        },
        handleSearchInput() {
            this.filterNews();
        },
        filterNews() {
            if (this.searchKeyword) {
                this.filteredNews = this.newsList.filter(news => {
                    return news.title.includes(this.searchKeyword) || news.summary.includes(this.searchKeyword);
                });
            } else {
                this.filteredNews = this.newsList;
            }
        },
        goToNewsDetail(news) {
            // 跳转到新闻详情页
            uni.navigateTo({
                url: `/pages/home/newsDetail?id=${news.nid}`
            });
        }
    }
};
</script>

<style lang="less" scoped>
/* 全局样式 */
.container {
    display: flex;
    flex-direction: column;
    padding: 0;
    background: #f5faf5;
    /* 浅绿色背景 */
    max-height: 90vh;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    overflow: hidden;
    /* 禁止页面整体滚动 */
}

/* 搜索容器样式 */
.search-container {
    height: 20%;
    padding: 30rpx;
    box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
    position: relative;
    z-index: 1;

    .search-box {
        height: 80rpx;
        background: rgba(255, 255, 255, 0.9);
        border-radius: 40rpx;
        padding: 0 30rpx;
        display: flex;
        align-items: center;
        box-shadow: 0 10rpx 30rpx rgba(0, 0, 0, 0.1);
        transition: all 0.3s ease;

        input {
            flex: 1;
            height: 100%;
            font-size: 28rpx;
            color: #333;
            border: none;
            outline: none;
        }

        .cancle-btn {
            color: #777;
        }
    }
}

/* 新闻列表样式 */
.news-scroll {
    max-height: 80%;
    /* 设置固定高度 */
    overflow-y: auto;
    /* 允许垂直滚动 */
    padding: 30rpx;
    box-sizing: border-box;
}

.news-list {
    padding-bottom: 20rpx;

    .news-card {
        background: #fff;
        border-radius: 24rpx;
        margin-bottom: 30rpx;
        overflow: hidden;
        transition: all 0.3s;
        box-shadow: 0 6rpx 20rpx rgba(0, 0, 0, 0.04);
        position: relative;

        .news-image {
            width: 100%;
            height: 240rpx;
            object-fit: cover;
            transition: transform 0.3s;
        }

        .news-content {
            padding: 10rpx 20rpx;

            .news-title {
                display: block;
                font-size: 34rpx;
                font-weight: 600;
                color: #333;
                line-height: 1.4;
                margin-bottom: 20rpx;
                .text-overflow(2); // 两行省略
            }

            .news-summary {
                display: block;
                font-size: 28rpx;
                color: #666;
                line-height: 1.6;
                margin-bottom: 30rpx;
                .text-overflow(3); // 三行省略
            }

            .news-footer {
                display: flex;
                justify-content: space-between;
                align-items: center;
                border-top: 1rpx solid #eee;
                padding: 10rpx 0 6rpx 0;

                .read-more {
                    color: #66BB6A;
                    /* 阅读全文文字为绿色 */
                    font-size: 26rpx;
                    font-weight: 500;
                    transition: color 0.3s;
                }

                .news-time {
                    color: #999;
                    font-size: 24rpx;
                }
            }
        }
    }
}

/* 文字截取混入 */
.text-overflow(@lines) {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: @lines;
    overflow: hidden;
    text-overflow: ellipsis;
}

/* 占位符样式 */
.placeholder-style {
    color: #ccc !important;
    font-size: 28rpx !important;
}
</style>