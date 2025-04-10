<template>
    <scroll-view scroll-y class="page-container">
        <view class="image-recognition-container">
            <!-- 顶部说明区域 -->
            <view class="instruction-section">
                <view class="step-item">
                    <uni-icons type="camera" size="24" color="#4CAF50"></uni-icons>
                    <text>1. 上传图片</text>
                </view>
                <view class="step-item">
                    <uni-icons type="search" size="24" color="#4CAF50"></uni-icons>
                    <text>2. 智能识别</text>
                </view>
                <view class="step-item">
                    <uni-icons type="info" size="24" color="#4CAF50"></uni-icons>
                    <text>3. 查看结果</text>
                </view>
            </view>

            <!-- 上传按钮 -->
            <view class="upload-section">
                <button class="upload-btn" @click="chooseImage">
                    <uni-icons type="plus" size="20" color="#fff"></uni-icons>
                    上传害虫图片
                </button>
                <text class="upload-tip">支持jpg/png格式，最大5M</text>
            </view>

            <!-- 图片预览区域 -->
            <view v-if="selectedImage" class="preview-card">
                <view class="card-header">图片预览</view>
                <image :src="selectedImage" mode="aspectFill" class="preview-image" :animation="zoomAnimation"></image>

                <!-- 加载状态 -->
                <view v-if="isLoading" class="loading-overlay">
                    <uni-icons type="spinner-cycle" size="36" color="#fff" class="loading-icon"></uni-icons>
                    <text>识别中...</text>
                </view>

                <!-- 识别结果 -->
                <view v-if="recognitionResult" class="result-section" :animation="fadeAnimation">
                    <view class="result-title">
                        <uni-icons type="checkmark" size="20" color="#4CAF50"></uni-icons>
                        识别结果
                    </view>
                    <view class="result-content">
                        <view class="tag-group">
                            <text class="species-tag">害虫种类：蚜虫</text>
                            <text class="confidence-tag">置信度：92%</text>
                        </view>
                        <view class="detail-list">
                            <view class="detail-item">
                                <text class="label">危害等级：</text>
                                <text class="value danger">★★★</text>
                            </view>
                            <view class="detail-item">
                                <text class="label">防治建议：</text>
                                <text class="value">使用吡虫啉喷雾，及时清除病叶</text>
                            </view>
                        </view>
                    </view>
                </view>
            </view>

            <!-- 历史记录入口 -->
            <view class="history-entry">
                <navigator url="/pages/history/history">
                    <text>查看识别历史</text>
                    <uni-icons type="arrowright" size="16"></uni-icons>
                </navigator>
            </view>
        </view>
    </scroll-view>
</template>

<script>
export default {
    data() {
        return {
            selectedImage: '',
            recognitionResult: '',
            isLoading: false,
            zoomAnimation: {},
            fadeAnimation: {}
        };
    },
    methods: {
        chooseImage() {
            uni.chooseImage({
                count: 1,
                success: async (res) => {
                    this.selectedImage = res.tempFilePaths[0];
                    this.isLoading = true;

                    // 模拟加载动画
                    this.createAnimations();

                    // 模拟API请求
                    await new Promise(resolve => setTimeout(resolve, 1500));

                    this.recognitionResult = {
                        species: '蚜虫',
                        confidence: 92,
                        dangerLevel: 3,
                        solution: '使用吡虫啉喷雾，及时清除病叶'
                    };
                    this.isLoading = false;
                }
            });
        },
        createAnimations() {
            // 图片缩放动画
            this.zoomAnimation = uni.createAnimation({
                duration: 800,
                timingFunction: 'ease'
            }).scale(0.95).step().export();

            // 结果淡入动画
            this.fadeAnimation = uni.createAnimation({
                duration: 1000,
                timingFunction: 'ease'
            }).opacity(1).step().export();
        }
    }
};
</script>

<style scoped>
.page-container {
    height: 100vh;
    background: linear-gradient(180deg, #f5fff5 0%, #f0f9ff 100%);
}

.image-recognition-container {
    padding: 20px;
    min-height: 100%;
}

/* 容器样式 */
.image-recognition-container {
    padding: 20px;
    background: linear-gradient(180deg, #f5fff5 0%, #f0f9ff 100%);
    min-height: 100vh;
    height: auto;
    box-sizing: border-box;
    position: relative;
}

/* 步骤说明 */
.instruction-section {
    display: flex;
    justify-content: space-around;
    margin: 20px 0;
    padding: 15px;
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.step-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    font-size: 12px;
    color: #666;
}

/* 上传区域 */
.upload-section {
    text-align: center;
    margin: 30px 0;
}

.upload-btn {
    background: linear-gradient(135deg, #4CAF50, #45a049);
    color: #fff;
    border-radius: 25px;
    padding: 12px 30px;
    font-size: 16px;
    box-shadow: 0 4px 6px rgba(76, 175, 80, 0.2);
    display: inline-flex;
    align-items: center;
}

.upload-btn:active {
    transform: scale(0.98);
}

.upload-tip {
    display: block;
    margin-top: 8px;
    font-size: 12px;
    color: #999;
}

/* 预览卡片 */
.preview-card {
    background: #fff;
    border-radius: 12px;
    margin: 20px 0;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    /* overflow: hidden; */
    position: relative;
}

.card-header {
    padding: 12px 20px;
    background: #f8f8f8;
    font-weight: 500;
    color: #333;
}

.preview-image {
    width: 100%;
    height: 300px;
    transition: transform 0.3s ease;
}

/* 加载状态 */
.loading-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.6);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: #fff;
}

.loading-icon {
    animation: rotate 2s linear infinite;
    margin-bottom: 8px;
}

@keyframes rotate {
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(360deg);
    }
}

/* 识别结果 */
.result-section {
    padding: 20px;
    background: #f9f9f9;
    opacity: 0;
}

.result-title {
    font-size: 18px;
    font-weight: bold;
    color: #333;
    margin-bottom: 15px;
    display: flex;
    align-items: center;
}

.tag-group {
    display: flex;
    gap: 10px;
    margin-bottom: 15px;
}

.species-tag {
    background: #4CAF50;
    color: #fff;
    padding: 6px 12px;
    border-radius: 18px;
    font-size: 14px;
}

.confidence-tag {
    background: #2196F3;
    color: #fff;
    padding: 6px 12px;
    border-radius: 18px;
    font-size: 14px;
}

.detail-item {
    margin-bottom: 10px;
    font-size: 14px;
}

.label {
    color: #666;
    margin-right: 8px;
}

.value {
    color: #333;
}

.danger {
    color: #f44336;
}

/* 历史记录入口 */
.history-entry {
    margin-top: 20px;
    text-align: center;
}

.history-entry navigator {
    color: #4CAF50;
    font-size: 14px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
}
</style>