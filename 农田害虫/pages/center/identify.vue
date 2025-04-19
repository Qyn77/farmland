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
                            <text class="species-tag">害虫种类：{{ recognitionResult.species }}</text>
                            <text class="confidence-tag">置信度：{{ recognitionResult.confidence }}%</text>
                        </view>
                        <view class="detail-list">
                            <view class="detail-item">
                                <text class="label">危害等级：</text>
                                <text class="value danger">{{ recognitionResult.dangerLevel === 1 ? '★' :
                                    recognitionResult.dangerLevel === 2 ? '★★' : '★★★' }}</text>
                            </view>
                            <view class="detail-item">
                                <text class="label">防治建议：</text>
                                <text class="value">{{ recognitionResult.solution }}</text>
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
            fadeAnimation: {},
            apiError: null
        };
    },
    methods: {
        chooseImage() {
            uni.chooseImage({
                count: 1,
                success: async (res) => {
                    this.selectedImage = res.tempFilePaths[0];
                    this.isLoading = true;
                    this.apiError = null;

                    // 创建动画效果
                    this.createAnimations();

                    try {
                        // 将图片转换为base64
                        const base64 = await this.imageToBase64(this.selectedImage);

                        // 调用API识别图片
                        const result = await this.recognizeImage(base64);

                        if (result) {
                            this.recognitionResult = {
                                species: result.pestName,
                                confidence: result.confidence,
                                dangerLevel: result.dangerLevel,
                                solution: result.solution
                            };

                            // 保存识别记录
                            this.saveHistory({
                                image: this.selectedImage,
                                result: this.recognitionResult,
                                time: new Date().getTime()
                            });
                        } else {
                            throw new Error('识别失败，未返回有效结果');
                        }
                    } catch (error) {
                        console.error('识别过程出错:', error);
                        this.apiError = error.message || '识别失败，请重试';
                        uni.showToast({
                            title: this.apiError,
                            icon: 'none'
                        });
                        this.recognitionResult = null;
                    } finally {
                        this.isLoading = false;
                    }
                },
                fail: (err) => {
                    console.error('选择图片失败:', err);
                    uni.showToast({
                        title: '选择图片失败',
                        icon: 'none'
                    });
                }
            });
        },

        // 图片转base64
        imageToBase64(filePath) {
            return new Promise((resolve, reject) => {
                try {
                    // 方法1：尝试使用uni.getFileSystemManager (小程序环境)
                    if (typeof uni.getFileSystemManager === 'function') {
                        uni.getFileSystemManager().readFile({
                            filePath,
                            encoding: 'base64',
                            success: (res) => resolve(res.data),
                            fail: (err) => {
                                console.warn('小程序文件系统读取失败，尝试其他方法', err);
                                // 失败时尝试下面的方法
                                this.imageUrlToBase64(filePath).then(resolve).catch(reject);
                            }
                        });
                    } else {
                        // 方法2：使用Canvas API (H5环境)
                        this.imageUrlToBase64(filePath).then(resolve).catch(reject);
                    }
                } catch (err) {
                    console.error('转换base64错误:', err);
                    reject(new Error('图片转换失败'));
                }
            });
        },

        // 通过canvas转换图片为base64
        imageUrlToBase64(url) {
            return new Promise((resolve, reject) => {
                // 创建Image对象
                const image = new Image();
                image.setAttribute('crossOrigin', 'anonymous');
                image.src = url;

                // 图片加载完成后转为base64
                image.onload = () => {
                    try {
                        // 创建canvas并绘制图片
                        const canvas = document.createElement('canvas');

                        // 限制图片大小，防止请求过大
                        const MAX_WIDTH = 800;
                        const MAX_HEIGHT = 800;
                        let width = image.width;
                        let height = image.height;

                        // 计算缩放比例
                        if (width > MAX_WIDTH || height > MAX_HEIGHT) {
                            const ratio = Math.min(MAX_WIDTH / width, MAX_HEIGHT / height);
                            width = Math.floor(width * ratio);
                            height = Math.floor(height * ratio);
                        }

                        canvas.width = width;
                        canvas.height = height;
                        const ctx = canvas.getContext('2d');
                        ctx.drawImage(image, 0, 0, width, height);

                        // 使用较低的质量压缩JPEG
                        const dataURL = canvas.toDataURL('image/jpeg', 0.8);
                        const base64 = dataURL.replace(/^data:image\/(png|jpeg|jpg);base64,/, '');

                        resolve(base64);
                    } catch (error) {
                        console.error('Canvas转换失败:', error);
                        reject(new Error('Canvas转换图片失败'));
                    }
                };

                // 图片加载失败
                image.onerror = () => {
                    reject(new Error('加载图片失败'));
                };
            });
        },

        // 调用OpenRouter API识别图片
        async recognizeImage(base64Image) {
            const apiKey = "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"; // 替换为您的API密钥

            try {
                // 使用模拟数据进行开发测试
                const USE_MOCK_DATA = false; // 设置为false以使用真实API调用
                if (USE_MOCK_DATA) {
                    console.log('使用模拟数据进行测试');
                    // 等待一小段时间模拟网络请求
                    await new Promise(resolve => setTimeout(resolve, 1500));
                    return {
                        pestName: '蚜虫',
                        confidence: 92,
                        dangerLevel: 3,
                        solution: '使用吡虫啉喷雾，及时清除病叶和杂草'
                    };
                }

                console.log('准备调用API，图片长度:', base64Image.length);
                // 图片数据过大警告
                if (base64Image.length > 1000000) {
                    console.warn('图片数据超过1MB，可能导致API请求失败');
                }

                // 构建API请求
                const response = await uni.request({
                    url: 'https://openrouter.ai/api/v1/chat/completions',
                    method: 'POST',
                    header: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${apiKey}`,
                        'HTTP-Referer': 'https://farmland-app.example.com'
                    },
                    data: {
                        // 使用正确的OpenRouter免费模型ID
                        model: "openai/gpt-3.5-turbo",
                        messages: [
                            {
                                role: "system",
                                content: "You are an expert in agricultural pest identification. Analyze the image and identify any pests. Provide the pest name, damage level (1-3), and control methods. Return ONLY JSON format: {\"pestName\":\"pest name\",\"confidence\":confidence level(1-100),\"dangerLevel\":damage level(1-3),\"solution\":\"prevention methods\"}. If unidentifiable, return {\"pestName\":\"Unknown pest\",\"confidence\":0,\"dangerLevel\":1,\"solution\":\"Cannot determine\"}"
                            },
                            {
                                role: "user",
                                content: [
                                    {
                                        type: "text",
                                        text: "Identify the agricultural pest in this image and return the result in JSON format."
                                    },
                                    {
                                        type: "image_url",
                                        image_url: {
                                            url: `data:image/jpeg;base64,${base64Image}`
                                        }
                                    }
                                ]
                            }
                        ],
                        max_tokens: 500
                    },
                    timeout: 30000 // 30秒超时
                });

                console.log('API响应状态码:', response.statusCode);

                if (response.statusCode === 200 && response.data && response.data.choices && response.data.choices.length > 0) {
                    console.log('API响应成功');
                    const content = response.data.choices[0].message.content;
                    console.log('返回内容:', content);

                    // 尝试从返回的消息中提取JSON
                    try {
                        // 查找JSON内容（可能被包含在文本中）
                        const jsonMatch = content.match(/\{[\s\S]*\}/);
                        if (jsonMatch) {
                            const jsonStr = jsonMatch[0];
                            console.log('提取的JSON:', jsonStr);
                            const result = JSON.parse(jsonStr);

                            // 翻译英文结果为中文（如果结果是英文的）
                            if (result.pestName && !this.isChineseChar(result.pestName)) {
                                result.pestName = this.translatePestName(result.pestName);
                            }

                            return result;
                        } else {
                            console.warn('无法从API响应中解析JSON，返回模拟结果');
                            return this.getFallbackResult();
                        }
                    } catch (error) {
                        console.error('解析API返回的JSON失败:', error);
                        return this.getFallbackResult();
                    }
                } else {
                    // 记录更详细的错误信息
                    console.error('API请求失败，状态码:', response.statusCode);

                    // 检查是否是积分不足错误
                    if (response.data && response.data.error &&
                        (response.data.error.code === 402 ||
                            (response.data.error.message && response.data.error.message.includes('credits')))) {
                        console.error('API积分不足，需要充值或使用模拟数据');
                        return {
                            pestName: '演示模式',
                            confidence: 85,
                            dangerLevel: 2,
                            solution: '注意：API积分不足，显示模拟数据。实际使用需充值API或使用自己的API密钥。建议使用噻虫嗪等药剂防治。'
                        };
                    }

                    // 检查是否是模型ID无效错误
                    if (response.data && response.data.error &&
                        response.data.error.message &&
                        response.data.error.message.includes('not a valid model ID')) {
                        console.error('模型ID无效，请查看OpenRouter支持的模型列表');
                        return {
                            pestName: '演示模式',
                            confidence: 88,
                            dangerLevel: 2,
                            solution: '注意：API模型配置错误，显示模拟数据。请使用OpenRouter支持的正确模型ID。'
                        };
                    }

                    if (response.data && response.data.error) {
                        console.error('错误详情:', response.data.error);
                    }
                    return this.getFallbackResult();
                }
            } catch (error) {
                console.error('调用OpenRouter API失败:', error);
                return this.getFallbackResult('API请求异常，请检查网络连接');
            }
        },

        // 检查是否包含中文字符
        isChineseChar(str) {
            const reg = /[\u4e00-\u9fa5]/;
            return reg.test(str);
        },

        // 将英文害虫名称翻译为中文
        translatePestName(name) {
            const pestDict = {
                'aphid': '蚜虫',
                'aphids': '蚜虫',
                'mite': '螨虫',
                'mites': '螨虫',
                'whitefly': '粉虱',
                'whiteflies': '粉虱',
                'thrips': '蓟马',
                'leafhopper': '叶蝉',
                'leafhoppers': '叶蝉',
                'planthopper': '飞虱',
                'planthoppers': '飞虱',
                'caterpillar': '毛虫',
                'caterpillars': '毛虫',
                'bollworm': '棉铃虫',
                'armyworm': '粘虫',
                'armyworms': '粘虫',
                'corn borer': '玉米螟',
                'rice planthopper': '稻飞虱',
                'brown planthopper': '褐飞虱',
                'unknown pest': '未知害虫',
                'cannot identify': '无法识别',
                'cannot determine': '无法确定'
            };

            // 转换为小写并尝试匹配
            const lowerName = name.toLowerCase();
            for (const [eng, chn] of Object.entries(pestDict)) {
                if (lowerName.includes(eng)) {
                    return chn;
                }
            }

            return name; // 如果找不到匹配项，返回原名
        },

        // 获取备用识别结果
        getFallbackResult(message = '请重新上传清晰的害虫图片，或联系农业专家进行人工识别') {
            return {
                pestName: '识别失败-请重试',
                confidence: 0,
                dangerLevel: 1,
                solution: message
            };
        },

        // 保存识别历史
        saveHistory(record) {
            try {
                // 获取现有历史记录
                const historyStr = uni.getStorageSync('pest_recognition_history') || '[]';
                const history = JSON.parse(historyStr);

                // 添加新记录到首位
                history.unshift(record);

                // 限制历史记录数量，最多保存20条
                if (history.length > 20) {
                    history.pop();
                }

                // 保存更新后的历史记录
                uni.setStorageSync('pest_recognition_history', JSON.stringify(history));
            } catch (e) {
                console.error('保存历史记录失败:', e);
            }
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