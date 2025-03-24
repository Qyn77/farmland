<template>
	<view class="ai-qa-container">
		<!-- 聊天历史区域 -->
		<scroll-view class="chat-history" scroll-y="true" :style="{ height: chatHistoryHeight + 'px' }">
			<!-- 欢迎信息 -->
			<view v-if="chatHistory.length === 0" class="welcome-message">
				<text>欢迎使用智能问答系统！在这里，您可以随时提出任何问题，我会尽力为您解答。</text>
			</view>
			<view v-else style="margin:0 15px">
				<view class="chat-message" :class="{ 'user-message': message.isUser, 'ai-message':!message.isUser }"
					v-for="(message, index) in chatHistory" :key="index">
					<view class="avatar">
						<image :src="message.isUser? userAvatar : aiAvatar" mode="aspectFit"></image>
					</view>
					<view class="message-content">
						<view class="message-text">
							<text>{{ message.text }}</text>
						</view>
						<view class="message-meta">
							<text class="timestamp">{{ formatTimestamp(message.timestamp) }}</text>
							<button v-if="!message.isUser" @click="copyToClipboard(message.text)" class="copy-button">复
								制</button>
						</view>
					</view>
				</view>
			</view>

		</scroll-view>
		<!-- 输入区域 -->
		<view class="input-container">
			<input v-model="question" placeholder="请输入你的问题" />
			<button @click="askAI" class="ask-button">
				<text v-if="!isLoading">提问</text>
				<view v-if="isLoading" class="loading-spinner"></view>
			</button>
		</view>
	</view>
</template>

<script>
	import {
		getAi
	} from "@/api/instruction.js"
	export default {
		data() {
			return {
				question: '',
				chatHistory: [],
				isLoading: false,
				userAvatar: '/static/1.png', // 用户头像地址
				aiAvatar: '/static/logo.png', // AI 头像地址
				chatHistoryHeight: 0
			};
		},
		onLoad() {
			this.setChatHistoryHeight();
		},
		onResize() {
			this.setChatHistoryHeight();
		},
		methods: {
			setChatHistoryHeight() {
				const systemInfo = uni.getSystemInfoSync();
				const inputContainerHeight = 70; // 输入区域的大致高度，可根据实际调整
				const padding = 40; // 页面上下的总 padding
				this.chatHistoryHeight = systemInfo.windowHeight - inputContainerHeight - padding;
			},
			async askAI() {
				if (this.question.trim() === '') {
					uni.showToast({
						title: '请输入问题',
						icon: 'none'
					});
					return;
				}
				this.isLoading = true;
				const timestamp = new Date().toLocaleString();
				// 记录用户问题
				this.chatHistory.push({
					text: this.question,
					isUser: true,
					timestamp
				});
				const data = {
					question: this.question
				}
				const res = await getAi(data)
				if (res.code === 200 && res.data) {
					setTimeout(() => {
						const aiAnswer = res.data;
						this.chatHistory.push({
							text: aiAnswer,
							isUser: false,
							timestamp: new Date().toLocaleString()
						});
						this.isLoading = false;
						this.scrollToBottom();
					}, 1500);
				} else {
					setTimeout(() => {
						const aiAnswer = "服务器繁忙，请稍后再试";
						this.chatHistory.push({
							text: aiAnswer,
							isUser: false,
							timestamp: new Date().toLocaleString()
						});
						this.isLoading = false;
						this.scrollToBottom();
					}, 1500);
				}

			},
			scrollToBottom() {
				setTimeout(() => {
					const query = uni.createSelectorQuery().in(this);
					query.select('.chat-history').boundingClientRect((rect) => {
						if (rect) {
							uni.pageScrollTo({
								scrollTop: rect.height,
								duration: 300
							});
						}
					}).exec();
				}, 100);
			},
			copyToClipboard(text) {
				uni.setClipboardData({
					data: text,
					success() {
						uni.showToast({
							title: '复制成功',
							icon: 'success'
						});
					},
					fail() {
						uni.showToast({
							title: '复制失败',
							icon: 'none'
						});
					}
				});
			},
			formatTimestamp(timestamp) {
				const date = new Date(timestamp);
				const now = new Date();
				if (date.toDateString() === now.toDateString()) {
					return date.toLocaleTimeString([], {
						hour: '2-digit',
						minute: '2-digit'
					});
				} else {
					return date.toLocaleDateString();
				}
			}
		}
	};
</script>

<style lang="less" scoped>
	.ai-qa-container {
		display: flex;
		flex-direction: column;
		min-height: 100%;
		box-sizing: border-box;
		/* 减去导航栏和标签栏的高度 */
		background-color: #f9f9f9;
		padding: 10px 0 5px 0;
		position: relative;

		.welcome-message {
			position: fixed;
			top: 44%;
			left: 50%;
			transform: translate(-50%, -50%);
			padding: 20px;
			background-color: #e9f7ff;
			border-radius: 10px;
			box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
			text-align: center;
			font-size: 36rpx;
			color: #3f3f3f;
			width: 80%;
			max-width: 500px;
			z-index: 9999999;
		}

		.chat-history {
			position: relative;
			flex: 1;
			overflow-y: auto;
			border: 1px solid #eee;
			border-radius: 10px;
			background-color: #fff;
			box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
			margin-bottom: 8px;
			box-sizing: border-box;
			padding: 16px 0;


			.chat-message {
				display: flex;
				margin-bottom: 20px;
				animation: fadeIn 0.3s ease-in-out;
				z-index: 1;

				&.user-message {
					flex-direction: row-reverse;

					.avatar {
						margin-left: 15px;
					}
				}

				&.ai-message {
					.avatar {
						margin-right: 15px;
					}
				}

				.avatar {
					width: 100rpx;
					height: 100rpx;
					border-radius: 50%;
					overflow: hidden;
					box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

					image {
						width: 100%;
						height: 100%;
					}
				}

				.message-content {
					max-width: 70%;
					padding-top: 8px;
					border-radius: 12px;
					position: relative;
					font-size: 16px;

					&.user-message {
						background-color: #d4f1ff;
						box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

						&::before {
							content: '';
							position: absolute;
							top: 50%;
							transform: translateY(-50%);
							border-style: solid;
							border-width: 12px 0 12px 12px;
							border-color: transparent #d4f1ff transparent transparent;
							right: -12px;
						}
					}

					&.ai-message {
						background-color: #e8f5e9;
						box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

						&::before {
							content: '';
							position: absolute;
							top: 50%;
							transform: translateY(-50%);
							border-style: solid;
							border-width: 12px 12px 12px 0;
							border-color: transparent transparent transparent #e8f5e9;
							left: -12px;
						}
					}

					.message-text {
						white-space: pre-wrap;
						word-break: break-word;
						font-size: 30rpx;
					}

					.message-meta {
						display: flex;
						justify-content: space-between;
						align-items: center;
						margin-top: 5px;

						.timestamp {
							font-size: 26rpx;
							color: #999;
						}

						.copy-button {
							margin: 0;
							background-color: #07a24d;
							color: white;
							border: none;
							border-radius: 4px;
							cursor: pointer;
							font-size: 16rpx;
							text-align: center;
						}
					}
				}
			}
		}

		.input-container {
			display: flex;
			align-items: center;
			margin: 0 5px;
			padding: 8px;
			background-color: #fff;
			border-radius: 10px;
			box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

			input {
				flex: 1;
				padding: 10px;
				border: 1px solid #ddd;
				border-radius: 8px;
				margin-right: 10px;
				font-size: 16px;
				background-color: #fafafa;
				box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.1);

				&::placeholder {
					color: #999;
				}
			}

			.ask-button {
				padding: 0 20px;
				background-color: #07a24d;
				color: white;
				border: none;
				border-radius: 8px;
				cursor: pointer;
				position: relative;
				box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
				font-size: 15px;

				.loading-spinner {
					display: inline-block;
					margin-top: 4px;
					width: 40rpx;
					height: 40rpx;
					border: 3px solid rgba(255, 255, 255, 0.3);
					border-top-color: white;
					border-radius: 50%;
					animation: spin 1s ease-in-out infinite;
					position: relative;
					top: 3px;
					box-sizing: border-box;

				}
			}
		}
	}

	@keyframes bg {
		0% {
			background-size: 0% 100%;
		}

		100% {
			background-size: 100% 100%;
		}

	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}

	@keyframes fadeIn {
		from {
			opacity: 0;
			transform: translateY(10px);
		}

		to {
			opacity: 1;
			transform: translateY(0);
		}
	}
</style>