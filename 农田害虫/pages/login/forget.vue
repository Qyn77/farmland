<template>
	<view class="back">
		<form class="from">
			<text class="title">重 置 密 码</text>
			<view class="input-style">
				<view><i class="iconfont icon-user"></i></view>
				<input type="text" placeholder="请输入你的账号" class="in" v-model="account" ref="accountInput">
			</view>
			<view class="input-style">
				<view><i class="iconfont icon-mima"></i></view>
				<input type="password" placeholder="请输入你的新密码" class="in" v-model="newPassword" ref="passwordInput">
			</view>
			<view class="input-style">
				<view><i class="iconfont icon-mima"></i></view>
				<input type="password" placeholder="请再次输入你的新密码" class="in" v-model="confirmPassword"
					ref="confirmPasswordInput">
			</view>
			<view class="input-style">
				<view><i class="iconfont icon-youxiang"></i></view>
				<input type="text" placeholder="请输入你的邮箱号" class="in" v-model="email" ref="emailInput">
			</view>
			<view class="input-style">
				<view><i class="iconfont icon-yanzhengma"></i> </view>
				<view class="email">
					<input type="text" placeholder="请输入验证码" class="email_in" v-model="verificationCode"
						ref="verificationCodeInput">
					<text class="send" @click="sendVerificationCode">
						{{ isSendingCode? `${countdown}s 后重试` : '发 送' }}
					</text>
				</view>
			</view>
			<view class="btn" @click="resetPassword">重 置 密 码</view>
		</form>
	</view>
</template>

<script>
	import {
		resetPassword,
		sendCodeRegister
	} from "@/api/login.js"
	export default {
		data() {
			return {
				account: '',
				newPassword: '',
				confirmPassword: '',
				email: '',
				verificationCode: '',
				isSendingCode: false,
				countdown: 60,
				timer: null
			};
		},
		computed: {
			isEmailValid() {
				const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
				return emailRegex.test(this.email);
			}
		},
		methods: {
			// 发送验证码
			async sendVerificationCode() {
				if (!this.isEmailValid) {
					uni.showToast({
						title: '请输入正确的邮箱格式',
						icon: 'none'
					});
					this.$refs.emailInput.focus();
					return;
				}

				const res = await sendCodeRegister(this.email)
				if (res.code === 200 && res.data) {
					// 开始倒计时
					this.isSendingCode = true;
					this.timer = setInterval(() => {
						if (this.countdown > 0) {
							this.countdown--;
						} else {
							clearInterval(this.timer);
							this.isSendingCode = false;
							this.countdown = 60;
						}
					}, 1000);
					uni.showToast({
						title: '发送验证码成功',
						icon: 'success'
					});

				} else {
					uni.showToast({
						title: res.msg,
						icon: 'none'
					})
				}
			},
			// 重置密码
			async resetPassword() {
				const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
				if (this.account.trim() === '') {
					uni.showToast({
						title: '请输入账号',
						icon: 'none'
					});
					this.$refs.accountInput.focus();
					return;
				}
				if (this.newPassword.trim() === '') {
					uni.showToast({
						title: '请输入新密码',
						icon: 'none'
					});
					this.$refs.newPasswordInput.focus();
					return;
				}
				if (this.confirmPassword.trim() === '') {
					uni.showToast({
						title: '请再次输入新密码',
						icon: 'none'
					});
					this.$refs.confirmPasswordInput.focus();
					return;
				}
				if (this.newPassword !== this.confirmPassword) {
					uni.showToast({
						title: '两次输入的密码不一致',
						icon: 'none'
					});
					this.$refs.confirmPasswordInput.focus();
					return;
				}
				if (!emailRegex.test(this.email)) {
					uni.showToast({
						title: '请输入正确的邮箱格式',
						icon: 'none'
					});
					this.$refs.emailInput.focus();
					return;
				}
				if (this.verificationCode.trim() === '') {
					uni.showToast({
						title: '请输入验证码',
						icon: 'none'
					});
					this.$refs.verificationCodeInput.focus();
					return;
				}
				// 集合数据
				const data = {
					username: this.account,
					password: this.newPassword,
					email: this.email,
					code: this.verificationCode
				}
				// 请求结果
				const res = resetPassword(data)
				if (res.code === 200 && res.data) {
					uni.showToast({
						title: '重置密码成功',
						icon: 'success'
					});
					this.account = '';
					this.newPassword = '';
					this.confirmPassword = '';
					this.email = '';
					this.verificationCode = '';
					// 跳转登录页
					uni.switchTab({
						url: '/pages/login/login',
					});
				} else {
					uni.showToast({
						title: res.msg,
						icon: 'none'
					});
				}
			}
		},
		beforeDestroy() {
			if (this.timer) {
				clearInterval(this.timer);
			}
		}
	};
</script>

<style lang="less" scoped>
	@import "font/iconfont.css";

	.back {
		position: relative;
		width: 100vw;
		height: 90vh;

		.from {
			position: absolute;
			top: 10%;
			left: 50%;
			transform: translateX(-50%);
			width: 80vw;

			.input-style {
				display: flex;
				align-items: center;
				justify-content: space-between;
				border-bottom: 1px solid #e5e5e5;
				padding-left: 10rpx;
				margin: 2.5vh 0;
			}

			.title {
				display: block;
				margin-bottom: 50rpx;
				width: 100%;
				font-size: 8vw;
				font-weight: 600;
				text-align: center;
			}

			.in {
				flex: 1;
				padding: 1.8vh 1.8vh;
				font-size: 4vw;
				height: 3vh;
				line-height: 60rpx;
			}

			.email {
				flex: 1;
				display: flex;
				justify-content: space-around;

				.email_in {
					display: block;
					padding: 1.8vh 1.8vh;
					font-size: 4vw;
					height: 4vh;
					width: 65%;
					line-height: 4vh;
				}

				.send {
					display: flex;
					justify-content: center;
					align-items: center;
					width: 25%;
					font-size: 4vw;
					text-align: center;
					cursor: pointer;

					&:disabled {
						opacity: 0.5;
						cursor: not-allowed;
					}
				}
			}

			.btn {
				font-size: 5vw;
				background-color: #4CAF50;
				/* 设置为绿色背景，这里使用了经典的绿色 #4CAF50 */
				color: #fff;
				border: none;
				border-radius: 5px;
				padding: 10px;
				cursor: pointer;
				text-align: center;
				margin-top: 7vh;

			}
		}
	}
</style>