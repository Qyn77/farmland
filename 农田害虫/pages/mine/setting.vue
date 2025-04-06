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
			<view class="input-container" :class="{ 'fade-in': showPasswordInput, 'fade-out':!showPasswordInput }"
				v-if="showPasswordInput">
				<input v-model="oldPassword" type="password" placeholder="请输入旧密码" class="input-field" />
				<input v-model="newPassword" type="password" placeholder="请输入新密码" class="input-field" />
				<button @click="changePassword" class="action-button">修 改</button>
			</view>
		</view>
		<!-- 邮箱修改 -->
		<view class="setting-item">
			<view class="title-button-row">
				<text class="item-label">邮箱修改</text>
				<button @click="toggleEmailInput" class="seeting">
					{{ showEmailInput ? '取消' : '编辑' }}
				</button>
			</view>
			<view class="input-container" :class="{ 'fade-in': showEmailInput, 'fade-out':!showEmailInput }"
				v-if="showEmailInput">
				<input v-model="newEmail" placeholder="请输入新邮箱" class="input-field" />
				<view class="send">
					<input v-model="newEmail" placeholder="请输入验证码" class="input-field" />
					<text @click="sendVerificationCode">发 送</text>
				</view>
				<button @click="changeEmail" class="action-button">修 改</button>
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
				newEmail: '',
				oldPassword: '',
				newPassword: '',
				appVersion: '1.0.0', // 假设应用版本为 1.0.0
				messageNotification: true, // 消息通知默认开启
				showPasswordInput: false, // 控制密码输入框显示状态
				showEmailInput: false // 控制邮箱输入框显示状态
			};
		},
		methods: {
			changeEmail() {
				// 这里可以添加调用后端接口修改邮箱的逻辑
				console.log('修改邮箱为:', this.newEmail);
				uni.showToast({
					title: '邮箱修改成功',
					icon: 'success'
				});
				this.newEmail = '';
				this.showEmailInput = false;
			},
			async changePassword() {
				// 这里可以添加调用后端接口修改密码的逻辑
				console.log('旧密码:', this.oldPassword, '新密码:', this.newPassword);
				const data = {
					oldPassword: this.oldPassword,
					newPassword: this.newPassword
				};
				const res = await updatePassword(data);
				console.log(res);
				uni.showToast({
					title: '密码修改成功',
					icon: 'success'
				});
				this.oldPassword = '';
				this.newPassword = '';
				this.showPasswordInput = false;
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
			toggleMessageNotification() {
				console.log('消息通知状态:', this.messageNotification);
				uni.showToast({
					title: this.messageNotification ? '消息通知已开启' : '消息通知已关闭',
					icon: 'success'
				});
			},
			togglePasswordInput() {
				this.showPasswordInput = !this.showPasswordInput;
			},
			toggleEmailInput() {
				this.showEmailInput = !this.showEmailInput;
			},
			sendVerificationCode() {
				// 这里可以添加发送验证码的逻辑
				console.log('发送验证码到邮箱:', this.newEmail);
				uni.showToast({
					title: '验证码已发送',
					icon: 'success'
				});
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

	.send {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-top: 0;
		margin-bottom: 40rpx;
		height: 80rpx;

		.input-field {
			width: 72%;
		}

		text {
			display: block;
			width: 25%;
			height: 80rpx;
			line-height: 80rpx;
			text-align: center;
			color: #fff;
			border-radius: 12rpx;
			font-size: 28rpx;
			background-color: #4CAF50;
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