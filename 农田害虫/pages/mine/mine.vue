<template>
    <view class="mine-container">
        <!-- 导航栏 -->
        <NavBar nav-title="我的" />

        <!-- 用户信息部分 -->
        <view class="profile-section">
            <view class="profile-bg"></view>
            <view class="user-info">
                <view class="avatar-container">
                    <image class="avatar" :src="avatarUrl" @click="handleAvatarClick"></image>
                    <view class="edit-badge" @click="handleAvatarClick">
                        <text class="iconfont icon-edit"></text>
                    </view>
                </view>
                <view class="user-details">
                    <text class="username">{{ username }}</text>
                    <text class="user-email">{{ email }}</text>
                </view>
            </view>
        </view>

        <!-- 功能列表 -->
        <view class="card-container">
            <view class="function-list">
                <view class="function-item" @click="handleFunctionClick('setting')">
                    <view class="function-icon setting-icon">
                        <text class="iconfont icon-setting"></text>
                    </view>
                    <view class="function-info">
                        <text class="function-name">账号设置</text>
                    </view>
                    <text class="arrow iconfont icon-right"></text>
                </view>

                <view class="function-item" @click="handleFunctionClick('person')">
                    <view class="function-icon person-icon">
                        <text class="iconfont icon-person"></text>
                    </view>
                    <view class="function-info">
                        <text class="function-name">个人资料</text>
                    </view>
                    <text class="arrow iconfont icon-right"></text>
                </view>

                <view class="function-item" @click="handleFunctionClick('favourite')">
                    <view class="function-icon favourite-icon">
                        <text class="iconfont icon-favorite"></text>
                    </view>
                    <view class="function-info">
                        <text class="function-name">我的收藏</text>
                    </view>
                    <text class="arrow iconfont icon-right"></text>
                </view>

                <view class="function-item" @click="handleFunctionClick('community')">
                    <view class="function-icon community-icon">
                        <text class="iconfont icon-community"></text>
                    </view>
                    <view class="function-info">
                        <text class="function-name">社区动态</text>
                    </view>
                    <text class="arrow iconfont icon-right"></text>
                </view>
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
                    } catch (e) { }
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
                    } catch (e) { }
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
    min-height: 100vh;
    background-color: #f7f9fc;
    position: relative;
    display: flex;
    flex-direction: column;
    padding-bottom: 40rpx;
}

.profile-section {
    position: relative;
    padding-top: 0;
    margin-bottom: 20rpx;
    overflow: hidden;
}

.profile-bg {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 230rpx;
    background: #4caf50;
    z-index: 1;
}

.user-info {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    padding: 30rpx 24rpx;
}

.avatar-container {
    position: relative;
}

.avatar {
    width: 120rpx;
    height: 120rpx;
    border-radius: 50%;
    margin-right: 15rpx;
    border: 3rpx solid #ffffff;
    box-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.1);
}

.edit-badge {
    position: absolute;
    right: 20rpx;
    bottom: 5rpx;
    width: 36rpx;
    height: 36rpx;
    background-color: #fff;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.1);

    .iconfont {
        font-size: 22rpx;
        color: #4caf50;
    }
}

.user-details {
    display: flex;
    flex-direction: column;
}

.username {
    font-size: 32rpx;
    font-weight: 600;
    color: #fff;
    margin-bottom: 4rpx;
}

.user-email {
    font-size: 24rpx;
    color: rgba(255, 255, 255, 0.9);
}

.card-container {
    padding: 0 20rpx;
    margin-top: 20rpx;
}

.function-list {
    background-color: #fff;
    border-radius: 20rpx;
    overflow: hidden;
    box-shadow: 0 6rpx 16rpx rgba(0, 0, 0, 0.05);
}

.function-item {
    display: flex;
    align-items: center;
    padding: 30rpx 24rpx;
    position: relative;

    &:not(:last-child)::after {
        content: "";
        position: absolute;
        left: 24rpx;
        right: 24rpx;
        bottom: 0;
        height: 1rpx;
        background-color: #f0f0f0;
    }

    &:active {
        background-color: #f9f9f9;
    }
}

.function-icon {
    width: 80rpx;
    height: 80rpx;
    min-width: 80rpx;
    border-radius: 16rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 24rpx;

    .iconfont {
        font-size: 40rpx;
        color: #fff;
    }

    &.setting-icon {
        background: linear-gradient(135deg, #4fc3f7, #2196f3);
    }

    &.person-icon {
        background: linear-gradient(135deg, #81c784, #4caf50);
    }

    &.favourite-icon {
        background: linear-gradient(135deg, #ffb74d, #ff9800);
    }

    &.community-icon {
        background: linear-gradient(135deg, #9575cd, #673ab7);
    }
}

.function-info {
    flex: 1;
    min-width: 0;
}

.function-name {
    font-size: 30rpx;
    color: #333;
    font-weight: 500;
}

.arrow {
    margin-left: 20rpx;
    font-size: 32rpx;
    color: #bbb;
}

.logout-btn {
    margin: 80rpx 40rpx 30rpx;
    height: 90rpx;
    line-height: 90rpx;
    background: linear-gradient(135deg, #f5f5f5, #e0e0e0);
    color: #f44336;
    font-weight: 500;
    font-size: 32rpx;
    border-radius: 45rpx;
    box-shadow: 0 4rpx 10rpx rgba(0, 0, 0, 0.05);

    &:active {
        transform: translateY(2rpx);
        box-shadow: 0 2rpx 6rpx rgba(0, 0, 0, 0.05);
    }
}

/* 兼容图标字体 */
.iconfont {
    &.icon-edit::before {
        content: "✎";
    }

    &.icon-right::before {
        content: ">";
    }

    &.icon-setting::before {
        content: "⚙️";
    }

    &.icon-person::before {
        content: "👤";
    }

    &.icon-favorite::before {
        content: "⭐";
    }

    &.icon-community::before {
        content: "💬";
    }
}
</style>