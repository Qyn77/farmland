<template>
    <view class="mine-container">
        <!-- 导航栏 -->
        <NavBar nav-title="我的" />
        <!-- 用户信息部分 -->
        <view class="user-info">
            <image class="avatar" :src="avatarUrl" @click="handleAvatarClick"></image>
            <view class="user-details">
                <text class="username">张三</text>
                <text class="user-email">zhangsan@example.com</text>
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
// 引入导航栏组件
import NavBar from '@/components/NavBar.vue';

export default {
    components: {
        NavBar
    },
    created() {
        this.avatarCroppedHandler = (url) => {
            console.log('收到裁剪后的头像:', url);
            this.avatarUrl = url;
            // 可以在这里添加上传到服务器的逻辑
            uni.showToast({
                title: '头像更新成功',
                icon: 'success'
            });
        };
        uni.$on('avatarCropped', this.avatarCroppedHandler);
    },
    beforeDestroy() {
        uni.$off('avatarCropped', this.avatarCroppedHandler);
    },
    data() {
        return {
            // 可以在这里存储用户信息，后续可以从接口获取
            userInfo: {
                username: '张三',
                email: 'zhangsan@example.com'
            },
            avatarUrl: '/static/1.png' // 存储头像的 URL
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
        // 更换头像
        changeAvatar() {
            uni.chooseImage({
                count: 1,
                // success: (res) => {
                //     this.avatarUrl = res.tempFilePaths[0];
                //     // 这里可以添加上传头像到服务器的逻辑
                // },
				 success: res => {
				    uni.navigateTo({
				       url: `/pages/mine/avatar?imgPath=${encodeURIComponent(res.tempFilePaths[0])}`
				    })
				  },
                fail: (res) => {
                    console.log(res.errMsg);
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