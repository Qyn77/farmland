<template>
	<view class="ai-qa-container">
		<!-- 聊天历史区域 -->
		<scroll-view class="chat-history" scroll-y="true" :scroll-top="scrollTop"
			:style="{ height: chatHistoryHeight + 'px' }" @scrolltoupper="loadMoreHistory">
			<!-- 加载更多 -->
			<view v-if="chatHistory.length > 0" class="load-more" :class="{ loading: isLoadingMore }">
				<text>{{ isLoadingMore ? '加载中...' : '下拉加载更多' }}</text>
			</view>
			<!-- 欢迎信息 -->
			<view v-if="chatHistory.length === 0" class="welcome-message">
				<text>欢迎使用智能问答系统！在这里，您可以随时提出任何问题，我会尽力为您解答。</text>
			</view>
			<view v-else style="margin:0 15px">
				<view class="chat-message" :class="{ 'user-message': message.isUser, 'ai-message': !message.isUser }"
					v-for="(message, index) in chatHistory" :key="index">
					<view class="avatar">
						<image :src="message.isUser ? userAvatar : aiAvatar" mode="aspectFit"></image>
					</view>
					<view class="message-content">
						<view class="message-text">
							<text>{{ message.text }}</text>
						</view>
						<view class="message-meta">
							<text class="timestamp">{{ formatTimestamp(message.timestamp) }}</text>
							<view class="action-buttons" v-if="!message.isUser">
								<button @click="copyToClipboard(message.text)" class="action-button">复制</button>
								<button @click="regenerateAnswer(index)" class="action-button"
									v-if="index === chatHistory.length - 1">重新生成</button>
							</view>
						</view>
					</view>
				</view>
			</view>
		</scroll-view>
		<!-- 输入区域 -->
		<view class="input-container">
			<textarea v-model="question" class="input-textarea" placeholder="请输入你的问题" :disabled="isLoading"
				@keypress.enter.prevent="handleEnterPress" :style="{ height: textareaHeight + 'px' }"
				@input="adjustTextareaHeight" />
			<button @click="askAI" class="ask-button" :disabled="isLoading || !question.trim()">
				<text v-if="!isLoading">提问</text>
				<view v-else class="loading-spinner"></view>
			</button>
		</view>
	</view>
</template>

<script>
import {
	getAi
} from "@/api/instruction.js"
import debounce from 'lodash/debounce'

export default {
	data() {
		return {
			question: '',
			chatHistory: [],
			isLoading: false,
			isLoadingMore: false,
			userAvatar: '/static/1.png', // 用户头像地址
			aiAvatar: '/static/logo.png', // AI 头像地址
			chatHistoryHeight: 0,
			scrollTop: 9999, // 初始化为一个大数值，确保首次显示在底部
			textareaHeight: 40,
			minTextareaHeight: 40,
			maxTextareaHeight: 120,
			lastQuestionTime: 0,
			throttleDelay: 3000, // 3秒节流时间
			page: 1,
			pageSize: 20
		};
	},
	computed: {
		canAskQuestion() {
			return !this.isLoading && Date.now() - this.lastQuestionTime > this.throttleDelay
		}
	},
	created() {
		// 加载本地历史记录
		this.loadLocalHistory()
	},
	onLoad() {
		this.setChatHistoryHeight()
		// 防抖处理输入框高度调整
		this.debouncedAdjustHeight = debounce(this.adjustTextareaHeight, 100)
	},
	onResize() {
		this.setChatHistoryHeight()
	},
	// 页面显示时重新计算高度
	onShow() {
		this.setChatHistoryHeight()
		this.$nextTick(() => {
			this.scrollToBottom()
		})
	},
	// 监听键盘高度变化
	watch: {
		chatHistory: {
			handler() {
				this.$nextTick(() => {
					this.scrollToBottom()
				})
			},
			deep: true
		}
	},
	methods: {
		setChatHistoryHeight() {
			// 使用uni-app API获取系统信息
			const systemInfo = uni.getSystemInfoSync()
			const inputContainerHeight = 70 // 输入区域的大致高度
			const padding = 40 // 页面上下的总 padding
			this.chatHistoryHeight = systemInfo.windowHeight - inputContainerHeight - padding
		},
		async askAI() {
			if (!this.canAskQuestion) {
				uni.showToast({
					title: '请稍后再试',
					icon: 'none'
				})
				return
			}

			if (this.question.trim() === '') {
				uni.showToast({
					title: '请输入问题',
					icon: 'none'
				})
				return
			}

			this.isLoading = true
			const timestamp = new Date().toLocaleString()
			const userQuestion = this.question.trim()

			// 记录用户问题
			this.chatHistory.push({
				text: userQuestion,
				isUser: true,
				timestamp
			})

			// 清空输入框
			this.question = ''
			this.adjustTextareaHeight()

			try {
				const data = { question: userQuestion }
				const res = await getAi(data)

				if (res.code === 200 && res.data) {
					const aiAnswer = res.data
					this.chatHistory.push({
						text: aiAnswer,
						isUser: false,
						timestamp: new Date().toLocaleString()
					})
				} else {
					throw new Error(res.msg || '服务器响应异常')
				}
			} catch (error) {
				console.error('AI回答出错:', error)
				this.chatHistory.push({
					text: '抱歉，我现在无法回答您的问题。请稍后再试。',
					isUser: false,
					timestamp: new Date().toLocaleString()
				})

				uni.showToast({
					title: error.message || '请求失败',
					icon: 'none'
				})
			} finally {
				this.isLoading = false
				this.lastQuestionTime = Date.now()
				this.saveLocalHistory()
			}
		},
		async regenerateAnswer(index) {
			if (!this.canAskQuestion) {
				uni.showToast({
					title: '请稍后再试',
					icon: 'none'
				})
				return
			}

			const userMessage = this.chatHistory[index - 1]
			if (!userMessage || userMessage.isUser === false) return

			this.isLoading = true
			try {
				const data = { question: userMessage.text }
				const res = await getAi(data)

				if (res.code === 200 && res.data) {
					// 替换原来的回答
					this.chatHistory.splice(index, 1, {
						text: res.data,
						isUser: false,
						timestamp: new Date().toLocaleString()
					})
				} else {
					throw new Error(res.msg || '服务器响应异常')
				}
			} catch (error) {
				console.error('重新生成回答出错:', error)
				uni.showToast({
					title: error.message || '重新生成失败',
					icon: 'none'
				})
			} finally {
				this.isLoading = false
				this.lastQuestionTime = Date.now()
				this.saveLocalHistory()
			}
		},
		scrollToBottom() {
			// 使用一个很大的值来确保滚动到底部
			this.scrollTop = 999999
		},
		adjustTextareaHeight() {
			// 移动端适配：使用uni-app提供的方法
			setTimeout(() => {
				// 获取输入框元素
				const query = uni.createSelectorQuery().in(this)
				query.select('.input-textarea').boundingClientRect(rect => {
					if (rect) {
						// 计算适合的高度
						const scrollHeight = rect.height
						this.textareaHeight = Math.min(
							Math.max(scrollHeight, this.minTextareaHeight),
							this.maxTextareaHeight
						)
					}
				}).exec()
			}, 0)
		},
		handleEnterPress(e) {
			// 在移动端，Enter可能有不同的行为
			if (e.key === 'Enter' && !e.shiftKey) {
				e.preventDefault()
				this.askAI()
			}
		},
		async loadMoreHistory() {
			if (this.isLoadingMore) return
			this.isLoadingMore = true

			try {
				// 这里可以实现加载更多历史记录的逻辑
				await new Promise(resolve => setTimeout(resolve, 1000))
				// 示例：从本地存储加载更多历史记录
				const moreHistory = this.loadLocalHistoryPage(this.page + 1)
				if (moreHistory.length > 0) {
					this.chatHistory.unshift(...moreHistory)
					this.page++
				}
			} catch (error) {
				console.error('加载历史记录失败:', error)
			} finally {
				this.isLoadingMore = false
			}
		},
		copyToClipboard(text) {
			uni.setClipboardData({
				data: text,
				success: () => {
					uni.showToast({
						title: '复制成功',
						icon: 'success'
					})
				},
				fail: () => {
					uni.showToast({
						title: '复制失败',
						icon: 'none'
					})
				}
			})
		},
		formatTimestamp(timestamp) {
			const date = new Date(timestamp)
			const now = new Date()
			if (date.toDateString() === now.toDateString()) {
				return date.toLocaleTimeString([], {
					hour: '2-digit',
					minute: '2-digit'
				})
			} else {
				return date.toLocaleDateString()
			}
		},
		// 保存聊天历史到本地存储
		saveLocalHistory() {
			try {
				uni.setStorageSync('chatHistory', JSON.stringify(this.chatHistory))
			} catch (e) {
				console.error('保存历史记录失败:', e)
			}
		},
		// 从本地存储加载聊天历史
		loadLocalHistory() {
			try {
				const history = uni.getStorageSync('chatHistory')
				if (history) {
					this.chatHistory = JSON.parse(history)
					this.$nextTick(() => {
						this.scrollToBottom()
					})
				}
			} catch (e) {
				console.error('加载历史记录失败:', e)
			}
		},
		// 分页加载本地历史记录
		loadLocalHistoryPage(page) {
			try {
				const history = uni.getStorageSync('chatHistory')
				if (history) {
					const allHistory = JSON.parse(history)
					const start = (page - 1) * this.pageSize
					return allHistory.slice(start, start + this.pageSize)
				}
			} catch (e) {
				console.error('加载历史记录页失败:', e)
			}
			return []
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

					.action-buttons {
						display: flex;
						gap: 8px;

						.action-button {
							margin: 0;
							padding: 0 10px;
							height: 24px;
							line-height: 24px;
							font-size: 12px;
							background-color: #07a24d;
							color: white;
							border: none;
							border-radius: 4px;
							cursor: pointer;
						}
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

		.input-textarea {
			flex: 1;
			padding: 10px;
			border: 1px solid #ddd;
			border-radius: 8px;
			margin-right: 10px;
			font-size: 16px;
			background-color: #fafafa;
			box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.1);
			resize: none;
			min-height: 40px;
			max-height: 120px;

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

	.load-more {
		text-align: center;
		padding: 10px 0;
		color: #999;
		font-size: 14px;

		&.loading {
			color: #07a24d;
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