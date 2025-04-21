<template>
	<view class="back">
		<form class="form" @submit="handleLogin">
			<text class="title">登 录</text>
			<view class="input-style">
				<view>
					<i class="iconfont icon-user"></i>
				</view>
				<input type="text" placeholder="请输入你的账号" class="in" v-model="username">
			</view>
			<view class="input-style">
				<view>
					<i class="iconfont icon-mima"></i>
				</view>
				<input type="password" placeholder="请输入你的密码" class="in" v-model="password">
			</view>
			<text @click="ToForget" class="forget">忘记密码</text>
			<view class="btn" type="submit" :disabled="isLoading" @click="handleLogin">
				{{ isLoading ? '登录中...' : '登 录' }}
			</view>
		</form>
	</view>
</template>

<script>
import {
	loginUser,
	getInfo
} from "@/api/login.js"
import { useAccountStore } from '@/stores/account'
import { useUserIdStore } from '@/stores/userId'

export default {
	data() {
		return {
			username: '',
			password: '',
			isLoading: false
		};
	},
	methods: {
		ToForget() {
			uni.navigateTo({
				url: '/pages/login/forget'
			});
		},
		// 登录
		async handleLogin(e) {
			e.preventDefault();
			if (this.isLoading) return;
			this.isLoading = true;

			// 表单校验
			if (!this.username || !this.password) {
				uni.showToast({
					title: '账号和密码不能为空',
					icon: 'none'
				});
				this.isLoading = false;
				return;
			}

			// 使用API登录，移除硬编码登录逻辑
			try {
				const data = {
					"username": this.username,
					"password": this.password
				}
				const res = await loginUser(data)

				// 登录成功处理
				if (res.code === 200) {
					// 存储token
					const backendToken = res.token;
					uni.setStorage({
						key: 'token',
						data: backendToken,
						success: function () {
							console.log('Token 存储成功');
						},
						fail: function (err) {
							console.error('Token 存储失败:', err);
						}
					});

					// 存储用户信息到Pinia
					const accountStore = useAccountStore()
					accountStore.setAccount(this.username)
					console.log('用户信息已存储到 Pinia');

					// 获取用户信息
					const userIdStore = useUserIdStore()
					const Info = await getInfo()
					if (Info.code === 200) {
						userIdStore.setUserId(Info.user.userId)
						console.log('用户ID已存储到 Pinia');
						console.log(userIdStore.getUserId());
					}
					uni.showToast({
						title: '登录成功',
						icon: 'success'
					});
					// 跳转首页
					uni.switchTab({
						url: '/pages/home/home',
						complete: () => {
							this.isLoading = false;
						}
					});
				} else {
					uni.showToast({
						title: '账号或密码错误',
						icon: 'none'
					});
				}
			} catch (error) {
				console.error('登录失败:', error);
				uni.showToast({
					title: error.msg,
					icon: 'none'
				});
			} finally {
				this.isLoading = false;
			}
		}
	}
};
</script>

<style scoped lang="less">
@import "font/iconfont.css";

.back {
	position: relative;
	width: 100vw;
	height: 90vh;

	.form {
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
			margin: 2.5vh 0;
			padding-left: 10rpx;
		}

		.title {
			display: block;
			margin-bottom: 50rpx;
			width: 100%;
			font-size: 10vw;
			font-weight: 600;
			text-align: center;
		}

		.in {
			padding: 1.8vh 1.8vh;
			font-size: 4vw;
			height: 3vh;
			line-height: 60rpx;
			color: #333;
			flex: 1;

			::-webkit-input-placeholder {
				color: #999;
			}

			&:focus {
				outline: none;
				border-color: #007aff;
			}
		}

		.forget {
			display: block;
			margin-bottom: 7vh;
			width: 100%;
			text-align: center;
		}

		.btn {
			font-size: 5vw;
			background-color: #4CAF50;
			/* 设置为绿色背景，这里使用了经典的绿色 #4CAF50 */
			color: #fff;
			border: none;
			border-radius: 10rpx;
			padding: 10px;
			cursor: pointer;
			text-align: center;

			&:disabled {
				background-color: #ccc;
				cursor: not-allowed;
			}
		}
	}
}
</style>