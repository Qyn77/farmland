<template>
	<view class="settings-container">
		<!-- 密码修改 -->
		<view class="setting-item">
			<view class="title-button-row">
				<text class="item-label">密码修改</text>
				<button @click="togglePasswordInput" class="seeting">
					{{ showPasswordInput ? '取消' : '编辑' }}
				</button>
			</view>
			<view class="input-container" :class="{ 'fade-in': showPasswordInput, 'fade-out': !showPasswordInput }"
				v-if="showPasswordInput">
				<input v-model="email" type="text" placeholder="请输入邮箱" class="input-field" />
				<input v-model="oldPassword" type="password" placeholder="请输入旧密码" class="input-field" />
				<input v-model="newPassword" type="password" placeholder="请输入新密码" class="input-field" />
				<button @click="changePassword" class="action-button">修 改</button>
			</view>
		</view>
		<!-- 清除缓存 -->
		<view class="setting-item">
			<text class="item-label">清除缓存</text>
			<button @click="clearCache" class="action-button">清 除</button>
		</view>
		<!-- 账号注销 -->
		<view class="setting-item">
			<text class="item-label">账号注销</text>
			<button @click="deleteAccount" class="action-button danger-button">注销</button>
		</view>
		<!-- 版本展示 -->
		<view class="setting-item version">
			<text class="item-label">版本信息</text>
			<text class="item-value">{{ appVersion }}</text>
		</view>
	</view>
</template>

<script>
import { updatePassword } from '@/api/mine';
export default {
	components: {},
	data() {
		return {
			email: '',
			oldPassword: '',
			newPassword: '',
			appVersion: '1.0.0', // 假设应用版本为 1.0.0
			messageNotification: true, // 消息通知默认开启
			showPasswordInput: false // 控制密码输入框显示状态
		};
	},
	methods: {
		async changePassword() {
			// 这里可以添加调用后端接口修改密码的逻辑
			console.log('邮箱:', this.email, '旧密码:', this.oldPassword, '新密码:', this.newPassword);
			if (this.email === '' || this.oldPassword === '' || this.newPassword === '') {
				uni.showToast({
					title: '请输入完整信息',
					icon: 'none'
				});
				return;
			}

			// 校验邮箱格式
			const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
			if (!emailRegex.test(this.email)) {
				uni.showToast({
					title: '请输入正确的邮箱格式',
					icon: 'none'
				});
				return;
			}

			// 校验密码长度
			if (this.newPassword.length < 6) {
				uni.showToast({
					title: '新密码不能少于6位',
					icon: 'none'
				});
				return;
			}

			uni.showLoading({
				title: '修改中...',
				mask: true
			});
			try {
				const data = new URLSearchParams({
					oldPassword: this.oldPassword,
					newPassword: this.newPassword,
					email: this.email,
				}).toString();
				const res = await updatePassword(data);

				if (res.code === 200) {
					uni.showToast({
						title: '密码修改成功',
						icon: 'success'
					});
					this.email = '';
					this.oldPassword = '';
					this.newPassword = '';
					this.showPasswordInput = false;
				} else {
					uni.showToast({
						title: res.msg || '修改失败，请重试',
						icon: 'none',
						duration: 2000
					});
				}
			} catch (error) {
				uni.showToast({
					title: error.msg || '修改失败，请重试',
					icon: 'none',
					duration: 2000
				});
			} finally {
				uni.hideLoading();
			}
		},
		clearCache() {
			// 这里可以添加清除缓存的逻辑，如 uni.clearStorageSync()
			uni.clearStorageSync();
			uni.showToast({
				title: '缓存清除成功',
				icon: 'success'
			});
		},
		deleteAccount() {
			uni.showModal({
				title: '提示',
				content: '确定要注销账号吗？此操作不可逆！',
				success: (res) => {
					if (res.confirm) {
						// 这里可以添加调用后端接口注销账号的逻辑
						console.log('用户点击确定，执行账号注销操作');
						uni.showToast({
							title: '账号注销成功',
							icon: 'success'
						});
						// 注销成功后跳转到登录页等操作
						uni.reLaunch({
							url: '/pages/login/index'
						});
					} else if (res.cancel) {
						console.log('用户点击取消');
					}
				}
			});
		},
		togglePasswordInput() {
			this.showPasswordInput = !this.showPasswordInput;
			this.email = '';
			this.oldPassword = '';
			this.newPassword = '';
		}
	}
};
</script>

<style lang="less" scoped>
.settings-container {
	background-color: #f8f8f8;
	padding: 24rpx;
	min-height: 100vh;
	font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif;
}

.setting-item {
	padding: 32rpx;
	margin-bottom: 24rpx;
	background: #ffffff;
	border-radius: 16rpx;
	box-shadow: 0 6rpx 18rpx rgba(0, 0, 0, 0.02);
	transition: all 0.2s ease;

	&:active {
		transform: scale(0.98);
	}
}

.title-button-row {
	display: flex;
	justify-content: space-between;
	align-items: center;

	.seeting {
		margin-right: 15px;
		background-color: #4CAF50;
		color: #fff;
		border-radius: 12rpx;
		font-size: 28rpx;

	}
}

.item-label {
	flex: 0 0 auto;
	font-weight: 500;
	font-size: 30rpx;
	color: #303133;
	display: flex;
	align-items: center;

	&::before {
		content: '';
		display: inline-block;
		width: 8rpx;
		height: 36rpx;
		background: #4CAF50;
		border-radius: 4rpx;
		margin-right: 16rpx;
	}
}

.input-field {
	box-sizing: border-box;
	width: 100%;
	height: 80rpx;
	padding: 24rpx;
	font-size: 28rpx;
	color: #606266;
	border: 2rpx solid #e4e7ed;
	border-radius: 12rpx;
	margin: 30rpx 0;
	transition: all 0.3s;

	&:focus {
		border-color: #4CAF50;
		box-shadow: 0 0 8rpx rgba(76, 175, 80, 0.2);
	}
}

.action-button {
	flex-shrink: 0;
	padding: 16rpx 48rpx;
	font-size: 28rpx;
	border-radius: 12rpx;
	transition: all 0.3s;
	position: relative;
	overflow: hidden;
	margin-top: 24rpx;

	&:active::after {
		opacity: 1;
	}

	// 主按钮样式，将背景颜色改为绿色
	background-color: #4CAF50;
	color: #fff;

	// 危险操作样式，保持红色不变
	&.danger-button {
		background-color: #ed4014;
	}
}

.item-value {
	flex: 1;
	text-align: right;
	font-size: 28rpx;
	color: #606266;
}

// 版本信息
.version {
	display: flex;
	align-items: center;
	justify-content: center;
}

.input-container {
	max-height: 0;
	overflow: hidden;
	opacity: 0;
	transition: all 0.3s ease;
}

.fade-in {
	max-height: 1000rpx;
	opacity: 1;
}

.fade-out {
	max-height: 0;
	opacity: 0;
}
</style>