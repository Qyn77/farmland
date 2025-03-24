<template>
    <view class="pest-detail">
        <!-- 全局加载遮罩 -->
        <view v-if="loading" class="loading-mask">
            <uni-load-more status="loading" />
        </view>
        <scroll-view scroll-y class="detail-container">
            <!-- 图片区域 -->
            <view class="detail-header">
                <swiper class="detail-swiper" autoplay circular>
                    <swiper-item v-for="(img, index) in pestDetail.images" :key="index">
                        <image :src="img" mode="aspectFill" class="swiper-img" />
                    </swiper-item>
                </swiper>
                <view class="pest-title">{{ pestDetail.name }}</view>
                <view class="pest-latin">（{{ pestDetail.latinName }}）</view>
            </view>

            <!-- 详细信息 -->
            <view class="detail-section">
                <view class="section-title">形态特征</view>
                <text class="section-content">{{ pestDetail.morphology }}</text>
            </view>

            <view class="detail-section">
                <view class="section-title">危害特点</view>
                <text class="section-content">{{ pestDetail.harm }}</text>
            </view>

            <view class="detail-section">
                <view class="section-title">防治方法</view>
                <view class="prevention-list">
                    <view v-for="(method, index) in pestDetail.prevention" :key="index" class="prevention-item">
                        {{ index + 1 }}. {{ method }}
                    </view>
                </view>
            </view>

            <view class="detail-section">
                <view class="section-title">生活习性</view>
                <view class="habit-grid">
                    <view class="habit-item" v-for="(habit, key) in pestDetail.habits" :key="key">
                        <text class="habit-key">{{ key }}：</text>
                        <text class="habit-value">{{ habit }}</text>
                    </view>
                </view>
            </view>
        </scroll-view>
    </view>
</template>

<script>
import pestData from './data.js';

export default {
    data() {
        return {
            pestDetail: {},
            loading: true
        };
    },
    onLoad(options) {
        const id = options.id;
        if (!id) {
            uni.showToast({
                title: '参数错误',
                icon: 'none'
            });
            return;
        }
        this.loadDetail(id);
    },
    methods: {
        loadDetail(id) {
            this.loading = true;
            try {
                console.log('Loading pest detail with id:', id);
                console.log('Available pest data:', pestData);
                const detail = pestData.find(item => item.id === id);
                if (detail) {
                    // 确保所有必需的数据字段都存在
                    this.pestDetail = {
                        id: detail.id,
                        name: detail.name || '未知害虫',
                        latinName: detail.latinName || '',
                        images: detail.images || [],
                        morphology: detail.morphology || '暂无形态特征描述',
                        harm: detail.harm || '暂无危害特点描述',
                        prevention: detail.prevention || ['暂无防治方法'],
                        habits: detail.habits || {}
                    };
                    uni.setNavigationBarTitle({ title: this.pestDetail.name });
                } else {
                    uni.showToast({
                        title: '未找到相关害虫信息',
                        icon: 'none'
                    });
                    setTimeout(() => {
                        uni.navigateBack();
                    }, 1500);
                }
            } catch (error) {
                console.error('加载害虫详情失败:', error);
                uni.showToast({
                    title: '加载失败',
                    icon: 'none'
                });
                setTimeout(() => {
                    uni.navigateBack();
                }, 1500);
            } finally {
                this.loading = false;
            }
        }
    }
};
</script>

<style scoped lang="less">
.pest-detail {
    position: fixed;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
    background: #f8f8f8;
    display: flex;
    flex-direction: column;

    .detail-container {
        flex: 1;
        height: 100%;
        padding: 20rpx 30rpx;
		padding-bottom:30rpx;
        box-sizing: border-box;
        overflow-y: auto;

        .detail-header {
            background: #fff;
            border-radius: 20rpx;
            padding: 20rpx;
            margin-bottom: 30rpx;

            .detail-swiper {
                height: 400rpx;
                border-radius: 15rpx;
                overflow: hidden;

                .swiper-img {
                    width: 100%;
                    height: 100%;
                }
            }

            .pest-title {
                font-size: 36rpx;
                font-weight: bold;
                color: #333;
                margin-top: 30rpx;
            }

            .pest-latin {
                font-size: 26rpx;
                color: #666;
                margin-top: 10rpx;
            }
        }

        .detail-section {
            background: #fff;
            border-radius: 15rpx;
            padding: 30rpx;
            margin-bottom: 30rpx;

            .section-title {
                font-size: 32rpx;
                color: #4CAF50;
                font-weight: bold;
                margin-bottom: 20rpx;
                position: relative;
                padding-left: 20rpx;

                &::before {
                    content: '';
                    position: absolute;
                    left: 0;
                    top: 50%;
                    transform: translateY(-50%);
                    width: 8rpx;
                    height: 32rpx;
                    background: #4CAF50;
                    border-radius: 4rpx;
                }
            }

            .section-content {
                font-size: 28rpx;
                color: #666;
                line-height: 1.8;
                white-space: pre-wrap;
                text-align: justify;
                word-break: break-all;
            }

            .prevention-list {
                .prevention-item {
                    font-size: 28rpx;
                    color: #666;
                    padding: 15rpx 0;
                    line-height: 1.6;
                }
            }

            .habit-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 20rpx;

                .habit-item {
                    background: #f5f5f5;
                    border-radius: 10rpx;
                    padding: 20rpx;
                    font-size: 26rpx;
                    word-break: break-all;

                    .habit-key {
                        color: #4CAF50;
                        font-weight: bold;
                        display: inline-block;
                        margin-right: 8rpx;
                    }

                    .habit-value {
                        color: #666;
                        display: inline-block;
                        word-wrap: break-word;
                    }
                }
            }
        }
    }
}
</style>