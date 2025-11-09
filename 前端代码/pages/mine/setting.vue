<template>
	<scroll-view scroll-y class="settings-container">
		<!-- 背景装饰元素 -->
		<view class="bg-decoration"></view>
		<view class="bg-circle circle-1"></view>
		<view class="bg-circle circle-2"></view>

		<!-- 关于我们(移到顶部) -->
		<view class="about-section">
			<view class="about-icon">
				<text class="about-icon-text">🌱</text>
			</view>
			<view class="about-title">农田害虫识别系统</view>
			<view class="about-desc">专业的农业害虫识别与防治平台</view>
		</view>

		<!-- 页面顶部标题 -->
		<view class="page-header">
			<text class="page-title">系统设置</text>
		</view>

		<!-- 内容区域 -->
		<view class="content-container">
			<!-- 密码修改 -->
			<view class="setting-card" :class="{ 'active': showPasswordInput }">
				<view class="title-button-row">
					<view class="item-label">
						<text class="icon-text">🔐</text>
						<text>密码修改</text>
					</view>
					<view @click="togglePasswordInput" class="edit-button" :class="{ 'cancel': showPasswordInput }">
						<text class="button-text">{{ showPasswordInput ? '取消' : '编辑' }}</text>
					</view>
				</view>
				<view class="divider" v-if="showPasswordInput"></view>
				<view class="input-container" :class="{ 'fade-in': showPasswordInput, 'fade-out': !showPasswordInput }"
					v-if="showPasswordInput">
					<view class="input-wrapper">
						<text class="input-icon">📧</text>
						<input v-model="email" type="text" placeholder="请输入邮箱" class="input-field" />
					</view>
					<view class="input-wrapper">
						<text class="input-icon">🔒</text>
						<input v-model="oldPassword" type="password" placeholder="请输入旧密码" class="input-field" />
					</view>
					<view class="input-wrapper">
						<text class="input-icon">🔑</text>
						<input v-model="newPassword" type="password" placeholder="请输入新密码" class="input-field" />
					</view>
					<button @click="changePassword" class="action-button pulse">
						<text>确认修改</text>
					</button>
				</view>
			</view>

			<!-- 清除缓存 -->
			<view class="setting-card">
				<view class="setting-row">
					<view class="item-label">
						<text class="icon-text">🗑️</text>
						<text>清除缓存</text>
						<view class="badge">
							<text>缓存可释放</text>
						</view>
					</view>
					<view class="card-right">
						<button @click="clearCache" class="action-button mini btn-effect">
							<text>清除</text>
						</button>
					</view>
				</view>
			</view>

			<!-- 账号注销 -->
			<view class="setting-card danger-card">
				<view class="setting-row">
					<view class="item-label">
						<text class="icon-text">❌</text>
						<text>账号注销</text>
					</view>
					<view class="card-right">
						<button @click="deleteAccount" class="action-button mini danger btn-effect">
							<text>注销</text>
						</button>
					</view>
				</view>
				<view class="tip-text">注销账号将永久删除您的所有数据，请谨慎操作</view>
			</view>

			<!-- 版本展示 -->
			<view class="setting-card">
				<view class="setting-row">
					<view class="item-label">
						<text class="icon-text">ℹ️</text>
						<text>版本信息</text>
					</view>
					<text class="version-value">{{ appVersion }}</text>
				</view>
			</view>

			<!-- 底部版权信息 -->
			<view class="footer">
				<text>农田害虫识别系统 © 2023</text>
				<text>保护农作物，守护丰收</text>
			</view>
		</view>
	</scroll-view>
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
			uni.showLoading({
				title: '清除中...',
				mask: true
			});

			setTimeout(() => {
				uni.clearStorageSync();
				uni.hideLoading();
				uni.showToast({
					title: '缓存清除成功',
					icon: 'success'
				});
			}, 800);
		},
		deleteAccount() {
			uni.showModal({
				title: '账号注销',
				content: '确定要注销账号吗？此操作不可逆，您的所有数据将被永久删除！',
				confirmColor: '#f5222d',
				cancelColor: '#666',
				success: (res) => {
					if (res.confirm) {
						// 这里可以添加调用后端接口注销账号的逻辑
						uni.showLoading({
							title: '处理中...',
							mask: true
						});

						setTimeout(() => {
							uni.hideLoading();
							uni.showToast({
								title: '账号注销成功',
								icon: 'success'
							});
							// 注销成功后跳转到登录页等操作
							setTimeout(() => {
								uni.reLaunch({
									url: '/pages/login/index'
								});
							}, 1500);
						}, 1000);
					}
				}
			});
		},
		togglePasswordInput() {
			this.showPasswordInput = !this.showPasswordInput;
			if (!this.showPasswordInput) {
				this.email = '';
				this.oldPassword = '';
				this.newPassword = '';
			}
		}
	}
};
</script>

<style lang="less" scoped>
.settings-container {
	height: 100vh;
	background-color: #f5f7fa;
	font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif;
	position: relative;
}

// 背景装饰
.bg-decoration {
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	height: 45vh;
	background: linear-gradient(135deg, rgba(66, 185, 131, 0.8), rgba(43, 153, 105, 0.7));
	clip-path: polygon(0 0, 100% 0, 100% 70%, 0 100%);
	z-index: 0;
}

.bg-circle {
	position: absolute;
	border-radius: 50%;
	opacity: 0.1;
	background-color: #fff;
	z-index: 0;

	&.circle-1 {
		width: 300rpx;
		height: 300rpx;
		top: -100rpx;
		right: -100rpx;
	}

	&.circle-2 {
		width: 400rpx;
		height: 400rpx;
		bottom: 10%;
		left: -200rpx;
	}
}

// 关于我们顶部部分
.about-section {
	position: relative;
	z-index: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 60rpx 30rpx 10rpx;
	color: #fff;
}

.about-icon {
	width: 120rpx;
	height: 120rpx;
	background: linear-gradient(135deg, #42b983, #2b9969);
	border-radius: 30rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-bottom: 20rpx;
	box-shadow: 0 12rpx 24rpx rgba(43, 153, 105, 0.25);
}

.about-icon-text {
	font-size: 60rpx;
}

.about-title {
	font-size: 36rpx;
	font-weight: 600;
	margin-bottom: 8rpx;
	text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.2);
}

.about-desc {
	font-size: 28rpx;
	opacity: 0.9;
}

.page-header {
	background: transparent;
	padding: 30rpx 40rpx 20rpx;
	color: #fff;
	position: relative;
	z-index: 1;
	display: flex;
	align-items: center;
	justify-content: center;

	.page-title {
		font-size: 36rpx;
		font-weight: 600;
		letter-spacing: 2rpx;
		position: relative;

		&::after {
			content: '';
			position: absolute;
			bottom: -10rpx;
			left: 50%;
			transform: translateX(-50%);
			width: 60rpx;
			height: 4rpx;
			background-color: rgba(255, 255, 255, 0.6);
			border-radius: 2rpx;
		}
	}
}

.content-container {
	position: relative;
	z-index: 1;
	padding: 0 30rpx 50rpx;
	box-sizing: border-box;
}

.setting-card {
	padding: 40rpx 30rpx;
	margin-bottom: 30rpx;
	background: rgba(255, 255, 255, 0.9);
	backdrop-filter: blur(10px);
	border-radius: 24rpx;
	box-shadow: 0 12rpx 32rpx rgba(0, 0, 0, 0.05);
	transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
	position: relative;
	overflow: hidden;
	border: 1px solid rgba(255, 255, 255, 0.2);

	&:active {
		transform: scale(0.98);
	}

	&.active {
		background: #fff;
		box-shadow: 0 16rpx 48rpx rgba(66, 185, 131, 0.15);
		border-color: rgba(66, 185, 131, 0.2);
	}

	&.danger-card {
		border-left: 6rpx solid #ff7875;
	}

	&::after {
		content: '';
		position: absolute;
		width: 120rpx;
		height: 120rpx;
		border-radius: 50%;
		background: radial-gradient(circle, rgba(66, 185, 131, 0.1) 0%, rgba(66, 185, 131, 0) 70%);
		top: -30rpx;
		right: -30rpx;
	}
}

.title-button-row {
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.setting-row {
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.divider {
	height: 1px;
	background: linear-gradient(to right, rgba(66, 185, 131, 0.1), rgba(66, 185, 131, 0.3), rgba(66, 185, 131, 0.1));
	margin: 30rpx 0 20rpx;
}

.item-label {
	display: flex;
	align-items: center;
	font-size: 32rpx;
	color: #333;
	font-weight: 500;
}

.icon-text {
	font-size: 38rpx;
	margin-right: 16rpx;
}

.badge {
	font-size: 22rpx;
	color: #42b983;
	background: rgba(66, 185, 131, 0.1);
	padding: 4rpx 16rpx;
	border-radius: 20rpx;
	margin-left: 16rpx;
}

.edit-button {
	padding: 12rpx 30rpx;
	background: linear-gradient(135deg, #42b983, #2b9969);
	color: #fff;
	border-radius: 50rpx;
	font-size: 28rpx;
	transition: all 0.3s ease;
	display: flex;
	align-items: center;
	box-shadow: 0 6rpx 12rpx rgba(66, 185, 131, 0.2);

	.button-text {
		margin-right: 10rpx;
	}

	&.cancel {
		background: linear-gradient(135deg, #ff7875, #f5222d);
		box-shadow: 0 6rpx 12rpx rgba(245, 34, 45, 0.2);
	}

	&:active {
		transform: scale(0.95) translateY(2rpx);
		box-shadow: 0 2rpx 6rpx rgba(66, 185, 131, 0.2);
	}
}

.input-wrapper {
	position: relative;
	margin-bottom: 30rpx;
}

.input-icon {
	position: absolute;
	left: 24rpx;
	top: 50%;
	transform: translateY(-50%);
	font-size: 36rpx;
}

.input-field {
	width: 100%;
	height: 88rpx;
	padding: 0 24rpx 0 80rpx;
	font-size: 28rpx;
	color: #333;
	background-color: rgba(245, 247, 250, 0.8);
	border: 2rpx solid transparent;
	border-radius: 44rpx;
	transition: all 0.3s;

	&:focus {
		border-color: #42b983;
		background-color: #fff;
		box-shadow: 0 0 12rpx rgba(66, 185, 131, 0.2);
	}
}

.action-button {
	width: 100%;
	height: 88rpx;
	line-height: 88rpx;
	background: linear-gradient(135deg, #42b983, #2b9969);
	color: #fff;
	border-radius: 44rpx;
	font-size: 32rpx;
	font-weight: 500;
	text-align: center;
	transition: all 0.3s;
	position: relative;
	overflow: hidden;
	margin-top: 30rpx;
	border: none;
	display: flex;
	align-items: center;
	justify-content: center;
	box-shadow: 0 8rpx 16rpx rgba(43, 153, 105, 0.25);

	&:active {
		transform: scale(0.95) translateY(4rpx);
		box-shadow: 0 4rpx 8rpx rgba(43, 153, 105, 0.2);
	}

	&.pulse {
		animation: pulse 2s infinite;
	}

	&.mini {
		width: auto;
		height: 70rpx;
		line-height: 70rpx;
		padding: 0 40rpx;
		font-size: 28rpx;
		border-radius: 35rpx;
		margin-top: 0;
	}

	&.btn-effect {
		position: relative;
		overflow: hidden;

		&::after {
			content: '';
			position: absolute;
			top: -50%;
			left: -50%;
			width: 200%;
			height: 200%;
			background: rgba(255, 255, 255, 0.1);
			transform: rotate(45deg);
			transition: all 0.3s;
			opacity: 0;
		}

		&:active::after {
			opacity: 1;
		}
	}

	&.danger {
		background: linear-gradient(135deg, #ff7875, #f5222d);
		box-shadow: 0 8rpx 16rpx rgba(245, 34, 45, 0.25);

		&:active {
			box-shadow: 0 4rpx 8rpx rgba(245, 34, 45, 0.2);
		}
	}
}

@keyframes pulse {
	0% {
		box-shadow: 0 0 0 0 rgba(66, 185, 131, 0.4);
	}

	70% {
		box-shadow: 0 0 0 15rpx rgba(66, 185, 131, 0);
	}

	100% {
		box-shadow: 0 0 0 0 rgba(66, 185, 131, 0);
	}
}

.version-value {
	font-size: 28rpx;
	color: #999;
	background-color: #f0f2f5;
	padding: 8rpx 20rpx;
	border-radius: 20rpx;
}

.input-container {
	max-height: 0;
	overflow: hidden;
	opacity: 0;
	transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.fade-in {
	max-height: 1000rpx;
	opacity: 1;
}

.fade-out {
	max-height: 0;
	opacity: 0;
}

.tip-text {
	font-size: 24rpx;
	color: #ff7875;
	margin-top: 16rpx;
	padding-left: 60rpx;
}

.footer {
	padding: 40rpx 0 60rpx;
	text-align: center;
	display: flex;
	flex-direction: column;
	align-items: center;

	text {
		font-size: 24rpx;
		color: #999;
		line-height: 1.8;

		&:last-child {
			color: #42b983;
			opacity: 0.8;
		}
	}
}
</style>