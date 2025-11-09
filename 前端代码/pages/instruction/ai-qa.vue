<template>
	<view class="ai-qa-container">
		<!-- 聊天历史区域 -->
		<scroll-view class="chat-history" :scroll-y="contentScrollable" :scroll-top="scrollTop"
			:scroll-into-view="scrollToView" :style="{ height: chatHistoryHeight + 'px' }" @scroll="handleScroll"
			@scrolltoupper="loadMoreHistory">

			<!-- 欢迎信息 -->
			<view v-if="chatHistory.length === 0" class="welcome-message">
				<text>欢迎使用智能问答系统！在这里，您可以随时提出任何问题，我会尽力为您解答。</text>
			</view>

			<!-- 消息列表 -->
			<view v-else class="message-container" id="messageContainer">
				<!-- 加载更多提示 -->
				<view v-if="chatHistory.length > 0" class="load-more-tip">
					<text>{{ isLoadingMore ? '加载中...' : '下拉加载更多' }}</text>
				</view>

				<!-- 消息列表 -->
				<view v-for="(message, index) in chatHistory" :key="index" :id="'msg-' + index" class="chat-message"
					:class="{ 'user-message': message.isUser, 'ai-message': !message.isUser }">

					<!-- 头像 -->
					<view class="avatar">
						<image :src="message.isUser ? userAvatar : aiAvatar" mode="aspectFit"></image>
					</view>

					<!-- 消息内容 -->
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

				<!-- 清除记录按钮 -->
				<view v-if="chatHistory.length > 0" class="clear-history-button" @click="showClearConfirm">
					<text class="clear-history-icon">🗑️</text>
					<text class="clear-history-text">清除聊天记录</text>
				</view>

				<!-- 底部占位，确保滚动空间充足 -->
				<view class="bottom-spacer" id="message-end"></view>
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

		<!-- 清除历史记录确认弹窗 -->
		<view v-if="showClearDialog" class="dialog-overlay" @click.stop="showClearDialog = false">
			<view class="clear-dialog" @click.stop>
				<view class="dialog-header">
					<text class="dialog-title">确认清除</text>
				</view>
				<view class="dialog-content">
					<text>确定要清除所有聊天记录吗？此操作不可撤销。</text>
				</view>
				<view class="dialog-footer">
					<button class="dialog-btn cancel-btn" @click="showClearDialog = false">取消</button>
					<button class="dialog-btn confirm-btn" @click="clearChatHistory">确认清除</button>
				</view>
			</view>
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
			scrollTop: 0,
			scrollToView: '', // 使用scrollIntoView来定位到特定元素
			textareaHeight: 30, // 默认高度，改为40px更符合UI
			minTextareaHeight: 30, // 最小高度
			maxTextareaHeight: 90, // 最大高度，限制在100px
			lastQuestionTime: 0,
			throttleDelay: 3000, // 3秒节流时间
			page: 1,
			pageSize: 20,
			chatBottom: 0, // 聊天内容底部位置
			isUserScrolling: false, // 用户是否正在滚动
			forceScroll: false, // 是否强制滚动到底部
			scrollTimer: null, // 用于处理滚动状态
			lastScrollTop: 0, // 用于判断滚动方向
			isScrolling: false, // 新增滚动状态
			isAdjustingHeight: false, // 新增高度调整状态
			debouncedScroll: null, // 新增防抖函数
			newMessageAdded: false, // 新增消息添加标志
			showClearDialog: false, // 是否显示清除确认对话框
			contentScrollable: true // 新增contentScrollable变量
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
		// 先设置初始高度
		this.setChatHistoryHeight();

		// 确保输入框初始高度正确
		this.textareaHeight = this.minTextareaHeight;

		// 强制第一次加载时自动滚动到底部
		this.$nextTick(() => {
			// 确保DOM已更新
			setTimeout(() => {
				this.checkContentScrollable();
				this.forceScroll = true;
				this.scrollToBottom();
			}, 500); // 给足够的延迟确保布局完成
		});

		// 防抖处理输入框高度调整
		this.debouncedAdjustHeight = debounce(this.adjustTextareaHeight, 100);
	},
	onResize() {
		this.setChatHistoryHeight();
		this.checkContentScrollable();
	},
	// 页面显示时重新计算高度
	onShow() {
		this.setChatHistoryHeight();

		// 添加延时确保DOM更新完成
		setTimeout(() => {
			this.checkContentScrollable();
		}, 300);

		// 页面重新显示时，强制滚动到底部
		this.$nextTick(() => {
			setTimeout(() => {
				this.forceScroll = true;
				this.scrollToBottom();
			}, 300);
		});
	},
	// 修改监听逻辑，避免多次触发滚动
	watch: {
		chatHistory: {
			handler(newVal, oldVal) {
				// 只在消息数量变化时触发滚动
				if (!oldVal || newVal.length !== oldVal.length) {
					console.log('聊天历史变化，消息数量:', newVal.length);

					// 使用防抖函数延迟执行滚动
					if (!this.debouncedScroll) {
						this.debouncedScroll = debounce(() => {
							if (!this.isUserScrolling) {
								this.forceScroll = true;
								this.scrollToBottom();
							}
						}, 200);
					}

					this.debouncedScroll();

					// 消息数量变化时，检查是否应该允许滚动
					this.$nextTick(() => {
						setTimeout(() => {
							this.checkContentScrollable();
						}, 300);
					});
				}
			},
			deep: true
		},
		// 监听问题变化，自动调整高度
		question(newVal) {
			if (!newVal || newVal.trim() === '') {
				// 如果输入框为空，重置为默认高度
				this.textareaHeight = this.minTextareaHeight;
			} else {
				// 否则调整高度
				this.adjustTextareaHeight();
			}
		}
	},
	methods: {
		// 检查内容是否需要滚动
		checkContentScrollable() {
			const query = uni.createSelectorQuery().in(this);

			// 获取消息容器的高度
			query.select('#messageContainer').boundingClientRect(messageRect => {
				if (messageRect) {
					console.log('消息容器高度:', messageRect.height);
					console.log('聊天区域高度:', this.chatHistoryHeight);

					// 如果内容高度小于或等于可视区域高度，则不允许滚动
					if (messageRect.height <= this.chatHistoryHeight) {
						console.log('内容不足以滚动，禁用滚动');
						this.contentScrollable = false;
					} else {
						console.log('内容超出可视区域，允许滚动');
						this.contentScrollable = true;
					}
				}
			}).exec();
		},
		setChatHistoryHeight() {
			try {
				// 使用uni-app API获取系统信息
				const systemInfo = uni.getSystemInfoSync();
				console.log('系统信息:', systemInfo);

				// 获取输入容器的高度
				const query = uni.createSelectorQuery().in(this);
				query.select('.input-container').boundingClientRect(inputRect => {
					if (inputRect) {
						console.log('输入容器高度:', inputRect.height);

						// 计算可用高度 = 屏幕高度 - 输入容器高度 - 上下padding - 额外安全边距
						const inputContainerHeight = inputRect.height || 70; // 如果获取失败，使用默认值
						const padding = 40; // 页面上下的总padding
						const safetyMargin = 20; // 额外安全边距

						// 设置聊天区域高度
						this.chatHistoryHeight = systemInfo.windowHeight - inputContainerHeight - padding - safetyMargin;
						console.log('计算的聊天区域高度:', this.chatHistoryHeight);

						// 在高度设置后，触发一次滚动
						this.$nextTick(() => {
							setTimeout(() => {
								if (this.chatHistory.length > 0) {
									this.forceScroll = true;
									this.scrollToBottom();
								}
							}, 100);
						});
					} else {
						// 如果获取失败，使用默认计算方式
						const inputContainerHeight = 70;
						const padding = 30;
						this.chatHistoryHeight = systemInfo.windowHeight - inputContainerHeight - padding;
						console.log('使用默认计算的聊天区域高度:', this.chatHistoryHeight);
					}
				}).exec();
			} catch (e) {
				console.error('计算聊天区域高度出错:', e);
				// 发生错误时使用默认值
				this.chatHistoryHeight = 500;
			}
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

			// 标记新消息添加
			this.newMessageAdded = true;

			// 始终强制滚动到底部，无论用户是否在滚动
			this.forceScroll = true;
			this.scrollToBottom();

			// 消息添加后检查是否需要滚动
			this.$nextTick(() => {
				setTimeout(() => {
					this.checkContentScrollable();
				}, 300);
			});

			// 清空输入框
			this.question = ''
			// 重置输入框高度为默认值
			this.textareaHeight = this.minTextareaHeight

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
					// 标记新消息添加
					this.newMessageAdded = true;
					// 标记为强制滚动，确保新消息添加后一定会滚动到底部
					this.forceScroll = true;
					// 再次调用滚动，确保AI回答显示在可见区域
					this.scrollToBottom();

					// AI回复后再次检查滚动状态
					this.$nextTick(() => {
						setTimeout(() => {
							this.checkContentScrollable();
						}, 300);
					});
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
				// 标记新消息添加
				this.newMessageAdded = true;

				uni.showToast({
					title: error.message || '请求失败',
					icon: 'none'
				})
				// 错误信息也需要滚动到底部
				this.forceScroll = true;
				this.scrollToBottom();

				// 错误回复后再次检查滚动状态
				this.$nextTick(() => {
					setTimeout(() => {
						this.checkContentScrollable();
					}, 300);
				});
			} finally {
				this.isLoading = false
				this.lastQuestionTime = Date.now()
				this.saveLocalHistory()
			}
		},
		scrollToBottom() {
			console.log('执行scrollToBottom');

			// 防止短时间内多次触发
			if (this.isScrolling) {
				console.log('滚动操作正在进行中，忽略重复调用');
				return;
			}

			this.isScrolling = true;

			// 不再检查用户是否在滚动，强制标志为true时总是滚动
			if (this.forceScroll) {
				// 重置强制滚动标志
				this.forceScroll = false;

				// 确保用户不再被标记为正在滚动
				this.isUserScrolling = false;

				// 延迟执行滚动，等待DOM和布局完全更新
				setTimeout(() => {
					// 确保所有可能引起高度变化的操作已经完成
					this.$nextTick(() => {
						// 使用scrollIntoView方式
						this.scrollToView = '';  // 先清空

						setTimeout(() => {
							this.scrollToView = 'message-end';

							// 延迟后再设置scrollTop
							setTimeout(() => {
								// 使用一个很大的数值确保滚到底部
								this.scrollTop = 9999999;
								console.log('设置scrollTop为最大值:', this.scrollTop);

								// 滚动完成后，重置标志
								setTimeout(() => {
									this.isScrolling = false;
								}, 300);
							}, 300);  // 延迟时间加长
						}, 100);
					});
				}, 200);  // 给足够时间等待布局变化
			} else {
				this.isScrolling = false;
				console.log('非强制滚动，用户可能正在浏览历史消息');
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
					// 强制滚动到底部查看重新生成的回答
					this.forceScroll = true;
					this.scrollToBottom();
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
		adjustTextareaHeight() {
			// 如果正在调整输入框高度，可能会影响滚动，先标记
			this.isAdjustingHeight = true;

			// 获取当前输入框
			const query = uni.createSelectorQuery().in(this);
			query.select('.input-textarea').boundingClientRect(res => {
				if (!res) {
					this.isAdjustingHeight = false;
					return;
				}

				try {
					// 记录旧高度
					const oldHeight = this.textareaHeight;

					// 1. 如果内容为空，设置为最小高度
					if (!this.question || this.question.trim() === '') {
						this.textareaHeight = this.minTextareaHeight;
						this.isAdjustingHeight = false;
						return;
					}

					// 2. 创建一个临时的textarea来计算实际内容高度
					const tempTextarea = document.createElement('textarea');

					// 设置和原输入框相同的样式属性
					tempTextarea.style.width = res.width + 'px';
					tempTextarea.style.padding = '12px';
					tempTextarea.style.lineHeight = '1.5';
					tempTextarea.style.fontSize = '28rpx';
					tempTextarea.style.boxSizing = 'border-box';
					tempTextarea.style.border = '1px solid #ddd';
					tempTextarea.style.position = 'absolute';
					tempTextarea.style.top = '-9999px';
					tempTextarea.style.left = '-9999px';
					tempTextarea.style.height = 'auto';
					tempTextarea.style.minHeight = this.minTextareaHeight + 'px';
					tempTextarea.style.maxHeight = this.maxTextareaHeight + 'px';

					// 设置内容
					tempTextarea.value = this.question;

					// 添加到DOM并计算高度
					document.body.appendChild(tempTextarea);

					// 获取实际内容高度
					let scrollHeight = tempTextarea.scrollHeight;

					// 在某些浏览器中可能包含padding，确保只计算内容高度
					const paddingTop = parseInt(getComputedStyle(tempTextarea).paddingTop) || 0;
					const paddingBottom = parseInt(getComputedStyle(tempTextarea).paddingBottom) || 0;

					// 移除padding影响
					scrollHeight = scrollHeight - paddingTop - paddingBottom;

					// 调试信息
					console.log('内容实际高度:', scrollHeight, '当前高度:', oldHeight);

					// 清理临时元素
					document.body.removeChild(tempTextarea);

					// 3. 根据内容高度设置textarea高度（限制在最小和最大高度之间）
					let newHeight = Math.max(this.minTextareaHeight, Math.min(scrollHeight, this.maxTextareaHeight));

					// 应用新高度
					if (oldHeight !== newHeight) {
						this.textareaHeight = newHeight;

						// 如果高度变化且用户没有在滚动，触发一次滚动到底部
						if (!this.isUserScrolling) {
							this.$nextTick(() => {
								setTimeout(() => {
									this.forceScroll = true;
									this.scrollToBottom();
								}, 100);
							});
						}
					}
				} catch (e) {
					console.error('计算输入框高度出错:', e);
					// 出错时设置为默认高度
					this.textareaHeight = this.minTextareaHeight;
				} finally {
					this.isAdjustingHeight = false;
				}
			}).exec();
		},
		handleEnterPress(e) {
			if (e.shiftKey) {
				// Shift + Enter 允许换行
				return
			}
			e.preventDefault()
			this.askAI()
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

			try {
				// 显示完整的年月日时分
				return date.getFullYear() + '/' +
					String(date.getMonth() + 1).padStart(2, '0') + '/' +
					String(date.getDate()).padStart(2, '0') + ' ' +
					String(date.getHours()).padStart(2, '0') + ':' +
					String(date.getMinutes()).padStart(2, '0');
			} catch (e) {
				// 如果格式化失败，返回原始字符串
				console.error('时间格式化失败:', e);
				return timestamp;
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
		},
		handleScroll(e) {
			// 如果正在强制滚动，忽略用户滚动
			if (this.isScrolling) {
				return;
			}

			// 获取滚动位置
			const scrollTop = e.detail.scrollTop;

			// 尝试获取滚动区域总高度和可见区域高度
			let scrollHeight = 9999; // 默认很大
			let clientHeight = 500; // 默认值

			try {
				scrollHeight = e.detail.scrollHeight || 9999;
				clientHeight = e.detail.scrollHeight - e.detail.deltaY || 500;
			} catch (err) {
				console.log('获取滚动区域尺寸失败:', err);
			}

			// 记录当前滚动位置，用于判断滚动方向
			const lastScrollTop = this.lastScrollTop || 0;
			this.lastScrollTop = scrollTop;

			// 滚动方向 (向上/向下)
			const isScrollingDown = scrollTop > lastScrollTop;
			// 标记用户正在滚动
			this.isUserScrolling = true;

			// 清除之前的定时器
			if (this.scrollTimer) clearTimeout(this.scrollTimer);

			// 设置定时器，短时间内没有滚动则认为滚动结束
			this.scrollTimer = setTimeout(() => {
				// 检测是否已经滚动到底部或接近底部
				const isAtBottom = scrollTop + clientHeight >= scrollHeight - 20;

				if (isAtBottom) {
					console.log('滚动到底部，允许自动滚动');
					this.isUserScrolling = false;

					// 滚动到底部且有新消息时，允许自动滚动
					if (this.chatHistory.length > 0 && this.newMessageAdded) {
						this.newMessageAdded = false;
						this.forceScroll = true;
						this.scrollToBottom();
					}
				} else {
					this.isUserScrolling = true; // 保持用户滚动状态
				}
			}, 300);
		},
		// 显示清除确认对话框
		showClearConfirm() {
			this.showClearDialog = true;
		},

		// 清除聊天历史记录
		clearChatHistory() {
			// 清空聊天记录
			this.chatHistory = [];

			// 重置页码
			this.page = 1;

			// 清除本地存储
			try {
				uni.removeStorageSync('chatHistory');

				// 显示清除成功提示
				uni.showToast({
					title: '聊天记录已清除',
					icon: 'success'
				});

				// 关闭确认对话框
				this.showClearDialog = false;

				// 清除历史记录后检查滚动状态
				this.$nextTick(() => {
					setTimeout(() => {
						this.checkContentScrollable();
					}, 300);
				});
			} catch (e) {
				console.error('清除历史记录失败:', e);

				uni.showToast({
					title: '清除失败，请重试',
					icon: 'none'
				});
			}
		}
	}
};
</script>

<style lang="less" scoped>
.ai-qa-container {
	display: flex;
	flex-direction: column;
	height: 100vh;
	min-height: 100%;
	box-sizing: border-box;
	background-color: #f0f7f1; // 更柔和的浅绿色背景
	background-image: url('data:image/svg+xml,%3Csvg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z" fill="%23c5e1c8" fill-opacity="0.3" fill-rule="evenodd"/%3E%3C/svg%3E');
	padding: 10px 0 40px 0; // 底部增加足够空间避免输入框遮挡
	position: relative;
	overflow: hidden;

	.welcome-message {
		position: fixed;
		top: 44%;
		left: 50%;
		transform: translate(-50%, -50%);
		padding: 20px;
		background-color: #e8f5e9; // 绿色背景
		border-radius: 12px;
		box-shadow: 0 4px 12px rgba(76, 175, 80, 0.15);
		text-align: center;
		font-size: 36rpx;
		color: #2e7d32; // 深绿色文字
		width: 80%;
		max-width: 500px;
		z-index: 10;
	}

	.chat-history {
		flex: 1;
		width: 100%;
		border: 1px solid #e0f2e1;
		border-radius: 12px;
		background-color: rgba(255, 255, 255, 0.92);
		box-shadow: 0 3px 8px rgba(76, 175, 80, 0.1);
		box-sizing: border-box;
		padding: 10px 0;
		margin: 0 auto;
		width: 95%;

		// 优化滚动视图
		&::-webkit-scrollbar {
			display: none;
			width: 0;
			height: 0;
			background: transparent;
		}
	}

	.message-container {
		padding: 10px 15px;
		display: flex;
		flex-direction: column;
		// 增加底部空间，确保滚动到底部时有足够空间
	}

	.load-more-tip {
		text-align: center;
		padding: 10px 0;
		color: #689f69;
		font-size: 28rpx;
	}

	.chat-message {
		display: flex;
		margin-bottom: 20px;
		animation: fadeIn 0.3s ease-in-out;
		max-width: 100%;

		&.user-message {
			flex-direction: row-reverse;

			.avatar {
				margin-left: 15px;
			}

			.message-content {
				background-color: #c8e6c9; // 浅绿色
				color: #1b5e20; // 深绿色文字
				max-width: 70%; // 确保消息气泡不会太宽

				&::before {
					content: '';
					position: absolute;
					top: 20px;
					right: -10px;
					border-style: solid;
					border-width: 10px 0 10px 10px;
					border-color: transparent transparent transparent #c8e6c9;
				}
			}
		}

		&.ai-message {
			.avatar {
				margin-right: 15px;
			}

			.message-content {
				background-color: #e8f5e9; // 更浅的绿色
				color: #1b5e20; // 深绿色文字
				max-width: 70%; // 确保消息气泡不会太宽

				&::before {
					content: '';
					position: absolute;
					top: 20px;
					left: -10px;
					border-style: solid;
					border-width: 10px 10px 10px 0;
					border-color: transparent #e8f5e9 transparent transparent;
				}
			}
		}

		.avatar {
			width: 80rpx;
			height: 80rpx;
			border-radius: 50%;
			overflow: hidden;
			flex-shrink: 0;
			border: 2px solid #a5d6a7; // 绿色边框

			image {
				width: 100%;
				height: 100%;
			}
		}

		.message-content {
			padding: 15px;
			border-radius: 12px;
			position: relative;
			box-shadow: 0 2px 4px rgba(76, 175, 80, 0.1);
			word-break: break-all; // 确保长单词能够换行
			word-wrap: break-word; // 支持长单词换行

			.message-text {
				white-space: pre-wrap;
				word-break: break-word;
				font-size: 30rpx;
				line-height: 1.5;
				overflow-wrap: break-word; // 确保长文本能够换行
			}

			.message-meta {
				display: flex;
				justify-content: space-between;
				align-items: center;
				margin-top: 10px;
				flex-wrap: wrap; // 允许元素在需要时换行

				.timestamp {
					font-size: 24rpx;
					color: #66bb6a;
					margin-right: 10px;
					font-weight: 500;
					background-color: rgba(76, 175, 80, 0.06);
					padding: 2px 6px;
					border-radius: 10px;
					display: inline-block;
				}

				.action-buttons {
					display: flex;
					gap: 8px;
					margin-top: 4px; // 如果换行，给按钮一些顶部间距

					.action-button {
						margin: 0;
						padding: 0 20rpx;
						height: 56rpx;
						line-height: 56rpx;
						font-size: 12px;
						background-color: #4caf50; // 绿色按钮
						color: white;
						border: none;
						border-radius: 15px;
						cursor: pointer;
						white-space: nowrap; // 防止按钮文字换行
						transition: all 0.2s ease;
						box-shadow: 0 2px 4px rgba(76, 175, 80, 0.2);
						min-width: 50px; // 确保按钮有最小宽度
						text-align: center;

						&:active {
							transform: scale(0.95);
							opacity: 0.85;
						}

						// 复制按钮特别样式
						&:first-child {
							background-color: #66bb6a;
						}

						// 重新生成按钮特别样式
						&:last-child {
							background-color: #43a047;
						}
					}
				}
			}
		}
	}

	.bottom-spacer {
		height: 50px; // 增加底部空间
		width: 100%;
	}

	.input-container {
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		display: flex;
		align-items: center;
		padding: 10px 15px;
		background-color: rgba(255, 255, 255, 0.95);
		box-shadow: 0 -2px 10px rgba(76, 175, 80, 0.1);
		z-index: 20;
		border-top: 1px solid #e8f5e9;

		.input-textarea {
			flex: 1;
			padding: 10px 12px;
			border: 1px solid #a5d6a7; // 绿色边框
			border-radius: 8px;
			margin-right: 10px;
			font-size: 28rpx;
			background-color: #ffffff;
			line-height: 1.5;
			overflow-y: auto;
			word-break: break-word;
			transition: all 0.2s ease;
			color: #2e7d32; // 绿色文本

			&:focus {
				border-color: #4caf50;
				box-shadow: 0 0 0 2px rgba(76, 175, 80, 0.2);
				outline: none;
			}

			&::-webkit-scrollbar {
				width: 4px;
				background-color: transparent;
				display: block;
			}

			&::-webkit-scrollbar-thumb {
				background-color: #a5d6a7;
				border-radius: 4px;
			}

			&::-webkit-scrollbar-track {
				background-color: #f1f8f2;
				border-radius: 4px;
			}

			&::placeholder {
				color: #a5d6a7;
			}
		}

		.ask-button {
			padding: 0 20px;
			height: 80rpx;
			line-height: 80rpx;
			background-color: #4caf50;
			color: white;
			border: none;
			border-radius: 8px;
			font-size: 30rpx;
			font-weight: 500;
			box-shadow: 0 2px 6px rgba(76, 175, 80, 0.3);
			white-space: nowrap;
			transition: all 0.2s ease;

			&:active {
				transform: translateY(2px);
				box-shadow: 0 1px 3px rgba(76, 175, 80, 0.2);
			}

			&:disabled {
				background-color: #c8e6c9;
				color: #81c784;
				box-shadow: none;
			}

			.loading-spinner {
				display: inline-block;
				width: 40rpx;
				height: 40rpx;
				border: 3px solid rgba(255, 255, 255, 0.3);
				border-top-color: white;
				border-radius: 50%;
				animation: spin 1s ease-in-out infinite;
			}
		}
	}

	.clear-history-button {
		display: flex;
		align-items: center;
		justify-content: center;
		margin: 10px auto 20px;
		padding: 10px 20px;
		background-color: rgba(244, 67, 54, 0.08);
		border: 1px dashed #e53935;
		border-radius: 20px;
		width: fit-content;
		cursor: pointer;
		transition: all 0.2s ease;

		&:active {
			transform: scale(0.95);
			background-color: rgba(244, 67, 54, 0.15);
		}

		.clear-history-icon {
			font-size: 32rpx;
			margin-right: 10px;
		}

		.clear-history-text {
			font-size: 28rpx;
			color: #e53935;
			font-weight: 500;
		}
	}

	// 弹窗相关样式
	.dialog-overlay {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background-color: rgba(0, 0, 0, 0.5);
		z-index: 100;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.clear-dialog {
		width: 80%;
		max-width: 600rpx;
		background-color: #ffffff;
		border-radius: 12px;
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
		overflow: hidden;
		animation: dialogIn 0.3s ease-out;

		.dialog-header {
			padding: 20px 20px 10px;
			border-bottom: 1px solid #f1f8f2;

			.dialog-title {
				font-size: 36rpx;
				font-weight: 500;
				color: #2e7d32;
			}
		}

		.dialog-content {
			padding: 30px 20px;
			font-size: 32rpx;
			color: #333;
			text-align: center;
		}

		.dialog-footer {
			display: flex;
			border-top: 1px solid #f1f8f2;

			.dialog-btn {
				flex: 1;
				height: 100rpx;
				line-height: 100rpx;
				text-align: center;
				font-size: 32rpx;
				border: none;
				background: none;

				&.cancel-btn {
					color: #757575;
					border-right: 1px solid #f1f8f2;
				}

				&.confirm-btn {
					color: #e53935;
					font-weight: 500;
				}

				&:active {
					background-color: #f5f5f5;
				}
			}
		}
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

@keyframes dialogIn {
	from {
		opacity: 0;
		transform: translateY(20px) scale(0.9);
	}

	to {
		opacity: 1;
		transform: translateY(0) scale(1);
	}
}

/* 屏蔽所有滚动条 */
::-webkit-scrollbar {
	display: none;
	width: 0;
	height: 0;
	background: transparent;
}
</style>