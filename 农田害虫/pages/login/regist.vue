<template>
	<view class="back">
		<form class="from">
			<text class="title">注 册</text>
			<view class="input-style">
				<view><i class="iconfont icon-user"></i></view>
				<input type="text" placeholder="请输入你的账号" class="in" v-model="account" ref="accountInput">
			</view>
			<view class="input-style">
				<view><i class="iconfont icon-mima"></i></view>
				<input type="password" placeholder="请输入你的密码" class="in" v-model="password" ref="passwordInput">
			</view>
			<view class="input-style">
				<view><i class="iconfont icon-mima"></i></view>
				<input type="password" placeholder="请再次输入你的密码" class="in" v-model="confirmPassword"
					ref="confirmPasswordInput">
			</view>
			<view class="input-style">
				<view><i class="iconfont icon-youxiang"></i></view>
				<input type="text" placeholder="请输入你的邮箱号" class="in" v-model="email" ref="emailInput">
			</view>
			<view class="input-style">
				<view><i class="iconfont icon-yanzhengma" style="font-size: 26px;"></i> </view>
				<view class="email">
					<input type="text" placeholder="请输入验证码" class="email_in" v-model="verificationCode"
						ref="verificationCodeInput">
					<text class="send" @click="sendVerificationCode">
						{{ isSendingCode? `${countdown}s 后重试` : '发 送' }}
					</text>
				</view>
			</view>
			<view class="btn" @click="register">注 册</view>
		</form>
	</view>
</template>

<script>
	import {
		registerUser,
		sendCodeRegister,
		verifyCaptcha
	} from "@/api/login.js"
	export default {
		data() {
			return {
				account: '',
				password: '',
				confirmPassword: '',
				email: '',
				verificationCode: '',
				isSendingCode: false,
				countdown: 60,
				timer: null,
				uuid:''
			};
		},
		computed: {
			isEmailValid() {
				const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
				return emailRegex.test(this.email);
			}
		},
		methods: {
			async sendVerificationCode() {
				if (!this.isEmailValid) {
					uni.showToast({
						title: '请输入正确的邮箱格式',
						icon: 'none'
					});
					this.$refs.emailInput.focus();
					return;
				}
				
				const res = await sendCodeRegister({email:this.email})
				if (res.code === 200) {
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
					this.uuid = res.uuid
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
			async register() {
				const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
				if (this.account.trim() === '') {
					uni.showToast({
						title: '请输入账号',
						icon: 'none'
					});
					this.$refs.accountInput.focus();
					return;
				}
				if (this.password.trim() === '') {
					uni.showToast({
						title: '请输入密码',
						icon: 'none'
					});
					this.$refs.passwordInput.focus();
					return;
				}
				if (this.confirmPassword.trim() === '') {
					uni.showToast({
						title: '请再次输入密码',
						icon: 'none'
					});
					this.$refs.confirmPasswordInput.focus();
					return;
				}
				if (this.password !== this.confirmPassword) {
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
                	password: this.password,
                	email: this.email,
                	code: this.verificationCode
                }
				const codeData = {
					code:this.verificationCode,
					uuid:this.uuid
				}
				const resCode = await verifyCaptcha(codeData)
				if (resCode.code === 200){
					// 请求结果
					const res = await registerUser(data)
					if (res.code === 200) {
						uni.showToast({
							title: '注册成功',
							icon: 'success'
						});
						this.account = '';
						this.newPassword = '';
						this.confirmPassword = '';
						this.email = '';
						this.verificationCode = '';
						// 跳转登录页
						uni.navigateTo({
							url: '/pages/login/login',
						});
					} else {
						uni.showToast({
							title: res.msg,
							icon: 'none'
						});
					}
				}else{
					uni.showToast({
						title: "验证码错误",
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
					padding: 1.8vh;
					font-size: 4vw;
					height: 4vh;
					width: 75%;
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