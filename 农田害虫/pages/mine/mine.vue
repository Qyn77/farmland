<template>
    <view class="mine-container">
        <!-- 导航栏 -->
        <NavBar nav-title="我的" />
        <!-- 用户信息部分 -->
        <view class="user-info">
            <image class="avatar" :src="avatarUrl" @click="handleAvatarClick"></image>
            <view class="user-details">
                <text class="username">{{username}}</text>
                <text class="user-email">{{email}}</text>
            </view>
        </view>

        <!-- 功能列表 -->
        <view class="function-list">
            <view class="function-item" @click="handleFunctionClick('setting')">
                <text>账号设置</text>
            </view>
            <view class="function-item" @click="handleFunctionClick('person')">
                <text>个人资料</text>
            </view>
            <view class="function-item" @click="handleFunctionClick('favourite')">
                <text>我的收藏</text>
            </view>
            <view class="function-item" @click="handleFunctionClick('community')">
                <text>社区动态</text>
            </view>
        </view>

        <!-- 退出登录按钮 -->
        <button class="logout-btn" @click="handleLogout">退出登录</button>
    </view>
</template>

<script>
import { useUserIdStore } from '@/stores/userId';
// 引入导航栏组件
import NavBar from '@/components/NavBar.vue';
import { uploadAvatar } from '@/api/commen.js';
import { getUserInfo } from '@/api/mine';
// import { updateUserInfo } from '@/api/mine';
// import { base64ToFile } from '@/utils/base64';

export default {
    components: {
        NavBar
    },
    created() {
        this.isUploading = false; // 添加上传状态标记
        this.lastAvatarTimestamp = 0; // 添加时间戳记录
        
        this.avatarCroppedHandler = (url) => {
            // 检查时间戳防止短时间内重复触发
            const currentTimestamp = Date.now();
            const lastStoredTimestamp = uni.getStorageSync('avatar_crop_timestamp') || 0;
            
            // 如果与上次时间太近（小于1秒），则忽略
            if (currentTimestamp - this.lastAvatarTimestamp < 1000 || 
                currentTimestamp - lastStoredTimestamp < 1000) {
                console.log('事件太频繁，忽略此次调用', 
                    currentTimestamp - this.lastAvatarTimestamp,
                    currentTimestamp - lastStoredTimestamp);
                return;
            }
            
            this.lastAvatarTimestamp = currentTimestamp;
            
            // 避免重复上传
            if (this.isUploading) {
                console.log('上传已在进行中，忽略重复请求');
                return;
            }
            
            // 显示本地头像预览
            this.avatarUrl = url;
            
            // 上传头像到服务器
            this.uploadAvatarToServer(url);
        };
        
        uni.$on('avatarCropped', this.avatarCroppedHandler);
    },
    // 获取个人信息
    async onLoad() {
        const res = await getUserInfo();
        console.log(res);
        this.username = res.data.nickName;
        this.email = res.data.email;
        console.log(this.email);
        if (res.data.avatar) {
            this.avatarUrl = "http://123.249.36.252:8082" + res.data.avatar;
        }
        const userIdStore = useUserIdStore();
        userIdStore.setUserId(res.data.userId);
        console.log(userIdStore.getUserId());
    },
    beforeDestroy() {
        uni.$off('avatarCropped', this.avatarCroppedHandler);
    },
    data() {
        return {
            // 可以在这里存储用户信息，后续可以从接口获取
            username: '张三',
            email: 'zhangsan@example.com',
            avatarUrl: '/static/1.png', // 存储头像的 URL
            isUploading: false, // 上传状态标记
            lastAvatarTimestamp: 0 // 上次头像更新时间戳
        };
    },
    methods: {
        // 处理头像点击事件
        handleAvatarClick() {
            uni.showActionSheet({
                itemList: ['查看头像', '更换头像'],
                success: (res) => {
                    if (res.tapIndex === 0) {
                        this.viewAvatar();
                    } else if (res.tapIndex === 1) {
                        this.changeAvatar();
                    }
                },
                fail: (res) => {
                    console.log(res.errMsg);
                }
            });
        },
        // 查看头像
        viewAvatar() {
            uni.previewImage({
                urls: [this.avatarUrl]
            });
        },
        // base64转换为类似uni.chooseImage返回的tempFile对象
        async base64ToTempFileObject(base64Data) {
            try {
                // 显示加载提示
                uni.showLoading({
                    title: '处理中...',
                    mask: true
                });
                
                // #ifdef H5
                // H5环境下的处理方式
                try {
                    // 将base64转为Blob
                    const base64Content = base64Data.split(',')[1];
                    const binaryString = window.atob(base64Content);
                    const bytes = new Uint8Array(binaryString.length);
                    for (let i = 0; i < binaryString.length; i++) {
                        bytes[i] = binaryString.charCodeAt(i);
                    }
                    const blob = new Blob([bytes], { type: 'image/png' });
                    
                    // 创建临时URL
                    const tempUrl = URL.createObjectURL(blob);
                    
                    // 计算文件大小
                    const sizeInBytes = Math.round(base64Content.length * 0.75);
                    
                    // 构建与uni.chooseImage相似的对象
                    const tempFile = {
                        path: tempUrl,
                        size: sizeInBytes,
                        type: 'image/png',
                        name: `image_${Date.now()}.png`,
                        
                        // 添加额外属性以便于upload
                        blob: blob,
                        isH5TempFile: true
                    };
                    
                    uni.hideLoading();
                    return tempFile;
                } catch (error) {
                    uni.hideLoading();
                    throw new Error('H5环境处理base64失败: ' + error.message);
                }
                // #endif
                
                // #ifdef MP-WEIXIN || APP-PLUS
                // 小程序和App环境下的处理方式
                try {
                    // 创建临时文件名
                    const tempFilePath = `${uni.env.USER_DATA_PATH}/temp_${Date.now()}.png`;
                    const base64Content = base64Data.split(',')[1];
                    
                    // 写入临时文件
                    await new Promise((resolve, reject) => {
                        uni.getFileSystemManager().writeFile({
                            filePath: tempFilePath,
                            data: base64Content,
                            encoding: 'base64',
                            success: resolve,
                            fail: reject
                        });
                    });
                    
                    // 获取文件信息
                    const fileInfo = await new Promise((resolve, reject) => {
                        uni.getFileInfo({
                            filePath: tempFilePath,
                            success: resolve,
                            fail: reject
                        });
                    });
                    
                    // 构建与uni.chooseImage相似的对象
                    const tempFile = {
                        path: tempFilePath,
                        size: fileInfo.size,
                        type: 'image/png',
                        name: tempFilePath.split('/').pop()
                    };
                    
                    uni.hideLoading();
                    return tempFile;
                } catch (error) {
                    uni.hideLoading();
                    throw new Error('小程序/App环境处理base64失败: ' + error.message);
                }
                // #endif
                
                uni.hideLoading();
                throw new Error('不支持的平台');
            } catch (error) {
                uni.hideLoading();
                console.error('base64转换失败:', error);
                throw error;
            }
        },
        
        // 上传头像到服务器
        async uploadAvatarToServer(avatarUrl) {
            // 防止重复上传
            if (this.isUploading) {
                console.log('上传已在进行中，忽略重复请求');
                return;
            }
            
            this.isUploading = true;
            let loadingShown = false;
            
            try {
                // 显示加载提示
                uni.showLoading({
                    title: '处理中...',
                    mask: true
                });
                loadingShown = true;
                
                let tempFile;
                
                // 如果是base64数据，转换为tempFile对象
                if (typeof avatarUrl === 'string' && avatarUrl.startsWith('data:image')) {
                    tempFile = await this.base64ToTempFileObject(avatarUrl);
                } else {
                    // 如果已经是文件路径，可能是从相册选择的
                    tempFile = {
                        path: avatarUrl,
                        size: 0,
                        type: 'image/png',
                        name: avatarUrl.split('/').pop()
                    };
                }
                console.log('处理后的tempFile:', tempFile);
                
                // 使用uploadAvatar上传图片，从@/api/commen导入
                const result = await uploadAvatar(tempFile);
                
                if (loadingShown) {
                    uni.hideLoading();
                    loadingShown = false;
                }
                
                if (result.code === 200) {
                    // 获取服务器返回的图片URL
                    let newAvatarUrl = '';
                    console.log('上传结果:', result);
                    
                    if (result.data) {
                        if (typeof result.data === 'string') {
                            newAvatarUrl = result.data;
                        } else if (result.data.url) {
                            newAvatarUrl = result.data.url;
                        } else if (result.data.fileName) {
                            newAvatarUrl = 'http://123.249.36.252:8082' + result.data.fileName;
                        }
                    } else if (result.imgUrl) {
                        newAvatarUrl = 'http://123.249.36.252:8082' + result.imgUrl;
                    } else if (result.url) {
                        newAvatarUrl = result.url;
                    }
                    
                    if (!newAvatarUrl) {
                        newAvatarUrl = this.avatarUrl;
                    }
                    
                    // 更新本地头像显示
                    this.avatarUrl = newAvatarUrl;
                    
                    uni.showToast({
                        title: '头像上传成功',
                        icon: 'success'
                    });
                    
                    // 释放临时URL (H5环境)
                    // #ifdef H5
                    if (tempFile.isH5TempFile && tempFile.path) {
                        URL.revokeObjectURL(tempFile.path);
                    }
                    // #endif
                } else {
                    throw new Error(result.msg || '上传失败');
                }
            } catch (error) {
                if (loadingShown) {
                    try {
                        uni.hideLoading();
                    } catch (e) {}
                    loadingShown = false;
                }
                
                console.error('上传错误:', error);
                
                uni.showToast({
                    title: error.message || '头像上传失败',
                    icon: 'none'
                });
            } finally {
                // 无论成功或失败，都重置上传状态
                this.isUploading = false;
                
                // 确保loading被关闭
                if (loadingShown) {
                    try {
                        uni.hideLoading();
                    } catch (e) {}
                }
            }
        },
        // 更换头像
        changeAvatar() {
            uni.chooseImage({
                count: 1,
                success: res => {
                    // 先在本地更新头像预览
                    const tempFilePath = res.tempFilePaths[0];
                    
                    // 跳转到头像裁剪页面
                    uni.navigateTo({
                        url: `/pages/mine/avatar?imgPath=${encodeURIComponent(tempFilePath)}`
                    });
                },
                fail: (res) => {
                    console.log(res.errMsg);
                    uni.showToast({
                        title: '选择图片失败',
                        icon: 'none',
                        duration: 2000
                    });
                }
            });
        },
        // 处理功能项点击事件
        handleFunctionClick(functionName) {
            console.log(`点击了 ${functionName}`);
            if (functionName === 'setting') {
                uni.navigateTo({
                    url: '/pages/mine/setting' // 根据实际路径调整
                });
            } else if (functionName === 'person') {
                uni.navigateTo({
                    url: '/pages/mine/person' // 根据实际路径调整
                });
            } else if (functionName === 'favourite') {
                uni.navigateTo({
                    url: '/pages/mine/favourite' // 根据实际路径调整
                });
            } else if (functionName === 'community') {
                uni.navigateTo({
                    url: '/pages/mine/community' // 根据实际路径调整
                });
            }
        },
        // 处理退出登录事件
        handleLogout() {
            uni.showModal({
                title: '提示',
                content: '确定要退出登录吗？',
                success: (res) => {
                    if (res.confirm) {
                        console.log('用户点击确定');
                        // 这里可以添加退出登录的逻辑，例如清除缓存、跳转到登录页等
                        uni.clearStorageSync();
                        uni.reLaunch({
                            url: '/pages/login/index'
                        });
                    } else if (res.cancel) {
                        console.log('用户点击取消');
                    }
                }
            });
        }
    }
};
</script>

<style lang="less" scoped>
.mine-container {
    /* 设置背景图片 */
    /* background-image: url('/static/background.jpg'); */
    /* 让背景图片覆盖整个容器 */
    background-size: cover; 
    /* 背景图片不重复 */
    background-repeat: no-repeat; 
    /* 背景图片居中显示 */
    background-position: center; 
    height: 80vh;
}

.navbar {
    height: 50px;
    background-color: #4caf50;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    flex-shrink: 0; /* 防止导航栏被压缩 */
}

.user-info {
    display: flex;
    align-items: center;
    background-color: rgba(255, 255, 255, 0.8); /* 设置一定透明度，让背景隐约可见 */
    padding: 20px 10px;
    border-bottom: 2px solid #2e7d32; /* 绿色分隔线 */
    margin: 20px;
}

.avatar {
    width: 160rpx;
    height: 160rpx;
    border-radius: 50%;
    margin-right: 20px;
    border: 2px solid #2e7d32; /* 绿色边框 */
}

.user-details {
    display: flex;
    flex-direction: column;
}

.username {
    font-size: 36rpx;
    font-weight: bold;
    margin-bottom: 5px;
}

.user-email {
    font-size: 28rpx;
    color: #999;
}

.function-list {
    background-color: rgba(255, 255, 255, 0.8); /* 设置一定透明度，让背景隐约可见 */
    margin: 20px;
    border-radius: 8px; /* 添加圆角 */
    overflow: hidden; /* 防止内容溢出圆角 */
}

.function-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 15px 20px;
    border-bottom: 1px solid #e0e0e0;
    transition: background-color 0.3s ease;
	font-size:30rpx;

    &:hover {
        background-color: #e8f5e9; /* 绿色悬停效果 */
    }
}

.arrow {
    width: 12px;
    height: 12px;
}

.logout-btn {
	position: relative;
	top: 10px;
    margin: 100rpx 40rpx;
    background-color: #2e7d32; /* 绿色按钮 */
    color: #fff;
    border-radius: 5px;
    // padding: 12px;
    transition: background-color 0.3s ease;

    &:hover {
        background-color: #1b5e20; /* 加深绿色悬停效果 */
    }
}
</style>