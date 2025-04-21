<template>
	<view class="page-wrapper">
		<scroll-view scroll-y="true" class="scroll-container">
			<view class="container">
				<view class="article-content">
					<view class="article-title">{{ article.title }}</view>
					<view class="article-meta">
						<text class="publish-time">{{ article.publishTime }}</text>
					</view>
					<div class="article-body" v-html="article.content"></div>
					<!-- 互动按钮组 -->
					<view class="interaction-buttons">
						<button @tap="likeArticle" :class="['action-btn', { 'liked': article.isLiked }]"
							:style="{ animation: article.isLiked ? 'likeAnimation 0.3s' : '' }">
							<span>
								<i class="iconfont icon-dianzan"></i> <span>{{ article.likes }}</span>
							</span>
						</button>
						<button class="action-btn" @tap="showCommentInput"
							:style="{ animation: showCommentBox ? 'bounceIn 0.3s' : '' }">
							<span>
								<i class="iconfont icon-pinglun"></i> <span>{{ article.comments.length }}</span>
							</span>
							<!-- <span>评论</span> -->
						</button>
						<button @tap="toggleCollect" :class="['action-btn', { 'collected': article.isCollected }]"
							:style="{ animation: article.isCollected ? 'collectAnimation 0.3s' : '' }">
							<span>
								<i class="iconfont icon-shoucang"></i> <span>{{ article.collects }}</span>
							</span>
							<!-- <span>{{ article.isCollected ? '已收藏' : '收藏' }}</span> -->
						</button>
					</view>
				</view>

				<!-- 评论列表 -->
				<view class="comment-list">
					<view class="section-title">
						<uni-icons type="chatboxes" size="18" color="#4CAF50"></uni-icons>
						全部评论（{{ article.comments.length }}）
					</view>
					<view v-if="article.comments.length === 0" class="no-comments">
						暂无评论，快来发表第一条评论吧~
					</view>
					<view class="comment-item" v-for="(comment, index) in article.comments" :key="index">
						<!-- 主评论 -->
						<view class="main-comment" v-if="!comment.isOrphanReply">
							<view class="comment-header" @tap="replyToCommentHandler(comment)">
								<view class="user-info">
									<image :src="comment.avatar ? 'http://123.249.36.252:8082' + comment.avatar : '/static/1.png'"
										class="user-avatar" mode="aspectFill"></image>
									<view class="user-name-content">
										<text class="username">{{ comment.nickName }}</text>
										<text class="comment-content">{{ comment.content }}</text>
										<text class="comment-time">{{ comment.createTime }}</text>
									</view>
								</view>
							</view>
						</view>

						<!-- 孤立的回复显示为特殊样式 -->
						<view class="orphan-reply" v-if="comment.isOrphanReply" @tap="replyToCommentHandler(comment)">
							<view class="user-info">
								<image :src="comment.avatar ? 'http://123.249.36.252:8082' + comment.avatar : '/static/1.png'"
									class="reply-avatar" mode="aspectFill"></image>
								<view class="reply-content-area">
									<view class="reply-user-info">
										<text class="reply-username">{{ comment.nickName }}</text>
									</view>
									<view class="reply-body">
										<text class="reply-text">
											<text v-if="comment.answer" class="at-user">@{{ comment.answer }} </text>
											{{ comment.content }}
										</text>
									</view>
									<text class="reply-time">{{ comment.createTime }}</text>
								</view>
							</view>
						</view>

						<!-- 二级评论（回复） -->
						<view class="reply-list" v-if="!comment.isOrphanReply && comment.replies && comment.replies.length > 0">
							<view class="reply-item" v-for="(reply, replyIndex) in comment.replies" :key="replyIndex"
								@tap="replyToCommentHandler(reply)">
								<image :src="reply.avatar ? 'http://123.249.36.252:8082' + reply.avatar : '/static/1.png'"
									class="reply-avatar" mode="aspectFill"></image>
								<view class="reply-content-area">
									<view class="reply-user-info">
										<text class="reply-username">{{ reply.nickName }}</text>
									</view>
									<view class="reply-body">
										<text class="reply-text">
											<text v-if="reply.answer" class="at-user">@{{ reply.answer }} </text>
											{{ reply.content }}
										</text>
									</view>
									<text class="reply-time">{{ reply.createTime }}</text>
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</scroll-view>

		<!-- 评论输入 -->
		<view v-if="showCommentBox" class="comment-input-box">
			<input v-model="newComment"
				:placeholder="isReplying ? (isReplyingToSecondary ? `回复 @${replyToComment?.nickName || ''}...` : '回复...') : '留下你的宝贵评论...'"
				class="comment-input" placeholder-class="input-placeholder" />
			<text class="submit-btn" @tap="submitComment">发布</text>
		</view>
	</view>
</template>

<script>
import { getArticleDetail, getCommentList, commentArticle, collectArticle } from '@/api/community.js';
import { useUserIdStore } from '@/stores/userId';

export default {
	data() {
		return {
			postId: "",
			userId: "",
			article: {
				title: '示例文章标题',
				content: '这是一篇示例文章的内容，包含了一些关于农事的相关信息，例如如何种植农作物、如何防治病虫害等。',
				isLiked: false,
				likes: 0,
				isCollected: false,
				collects: 0,
				comments: []
			},
			showCommentBox: false,
			newComment: '',
			isEditing: false,
			editorCtx: null,
			replyToComment: null,
			isReplying: false,
			isReplyingToSecondary: false
		};
	},
	async onLoad(options) {
		console.log(options);
		// 获取用户ID
		const userIdStore = useUserIdStore();
		this.userId = userIdStore.getUserId();
		console.log("我要获取用户ID了");
		console.log(this.userId);

		if (options.id) {
			this.postId = options.id;
			// 获取文章详情
			const res = await getArticleDetail(this.postId);
			console.log("我要获取信息了");
			console.log(res);
			try {
				if (res.code === 200) {
					this.article.title = res.data.title;
					this.article.content = res.data.content;
					this.article.publishTime = res.data.publishTime;
					this.article.likes = res.data.likes || 0;
					this.article.collects = res.data.collects || 0;
					// 判断当前用户是否已点赞或收藏
					this.article.isLiked = res.data.isLiked || false;
					this.article.isCollected = res.data.isCollected || false;

					// 获取文章评论
					this.fetchComments();
				}
			} catch (error) {
				console.log(error);
			}
		} else {
			uni.showToast({
				title: '文章ID不存在',
				icon: 'none'
			});
			// 可能返回上一页或其他处理
		}
	},
	methods: {
		/**
		 * 获取当前时间，格式化为 YYYY-MM-DD HH:MM:SS
		 */
		getCurrentTime() {
			const now = new Date();
			const year = now.getFullYear();
			const month = String(now.getMonth() + 1).padStart(2, '0');
			const day = String(now.getDate()).padStart(2, '0');
			const hours = String(now.getHours()).padStart(2, '0');
			const minutes = String(now.getMinutes()).padStart(2, '0');
			const seconds = String(now.getSeconds()).padStart(2, '0');

			return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
		},

		/**
		 * 获取文章评论列表
		 */
		async fetchComments() {
			try {
				const res = await getCommentList(this.postId);
				console.log("获取评论结果：", res);
				if (res.code === 200) {
					// 处理评论数据，整理回复关系
					const comments = res.data || [];
					console.log("原始评论数据:", comments);

					// 打印关键字段，查看数据结构
					if (comments.length > 0) {
						console.log("评论示例数据结构:", {
							id: comments[0].commentId,
							father: comments[0].father,
							所有字段: Object.keys(comments[0])
						});
					}

					// 根据commentId和id创建全量评论映射，便于查找
					const allCommentsMap = {};
					comments.forEach(comment => {
						if (comment.commentId) allCommentsMap[comment.commentId] = comment;
						if (comment.id) allCommentsMap[comment.id] = comment;
					});

					// 找出根评论（一级评论）
					const rootComments = comments.filter(comment => !comment.father || comment.father === 0 || comment.father === "0");
					console.log("一级评论:", rootComments);

					// 为每个根评论初始化replies数组
					rootComments.forEach(comment => {
						comment.replies = [];
					});

					// 创建根评论的ID映射
					const rootCommentMap = {};
					rootComments.forEach(comment => {
						if (comment.commentId) rootCommentMap[comment.commentId] = comment;
						if (comment.id) rootCommentMap[comment.id] = comment;
					});

					// 找出所有回复（非一级评论）
					const replies = comments.filter(comment => comment.father && comment.father !== 0 && comment.father !== "0");
					console.log("回复评论:", replies);

					// 递归查找评论所属的根评论
					function findRootComment(reply) {
						const fatherId = reply.father;
						const father = allCommentsMap[fatherId];

						// 如果父评论不存在，就返回null
						if (!father) return null;

						// 如果父评论是根评论，直接返回
						if (!father.father || father.father === 0 || father.father === "0") {
							return father;
						}

						// 如果父评论也是回复，递归查找
						return findRootComment(father);
					}

					// 处理所有回复，找到它们所属的根评论
					replies.forEach(reply => {
						// 递归查找根评论
						const rootComment = findRootComment(reply);

						if (rootComment) {
							// 将回复添加到根评论的replies数组中
							rootComment.replies.push(reply);
							console.log(`回复[${reply.content}]添加到根评论[${rootComment.content}]下`);
						} else {
							// 找不到根评论，将其作为孤立回复处理
							reply.isOrphanReply = true;
							rootComments.push(reply);
							console.warn("找不到回复对应的根评论:", reply);
						}
					});

					// 对每个根评论的回复按时间排序
					rootComments.forEach(comment => {
						if (comment.replies && comment.replies.length > 0) {
							comment.replies.sort((a, b) => {
								const timeA = new Date(a.createTime || 0);
								const timeB = new Date(b.createTime || 0);
								return timeA - timeB; // 升序，最早的回复在前
							});
						}
					});

					// 按时间排序根评论
					rootComments.sort((a, b) => {
						const timeA = new Date(a.createTime || 0);
						const timeB = new Date(b.createTime || 0);
						return timeB - timeA; // 降序，最新的在前
					});

					console.log("处理后的评论数据:", rootComments);
					this.article.comments = rootComments;
				}
			} catch (error) {
				console.error("获取评论失败：", error);
			}
		},

		/**
		 * 点赞文章
		 */
		async likeArticle() {
			try {
				// 显示加载提示
				uni.showLoading({
					title: this.article.isLiked ? '取消点赞...' : '点赞中...',
					mask: true
				});

				// 构建请求参数
				const data = {
					postId: this.postId,
					likes: this.article.isLiked ? this.article.likes - 1 : this.article.likes + 1,
					collects: this.article.collects,
					userId: this.userId
				};

				console.log('发送点赞请求，参数：', data);
				console.log('当前postId类型:', typeof this.postId);

				// 调用API
				const res = await collectArticle(data);
				console.log('点赞结果:', res);

				if (res.code === 200) {
					// 更新点赞状态和数量
					if (this.article.isLiked) {
						this.article.likes = Math.max(0, this.article.likes - 1);
					} else {
						this.article.likes++;
					}
					this.article.isLiked = !this.article.isLiked;

					uni.showToast({
						title: this.article.isLiked ? '点赞成功' : '已取消点赞',
						icon: 'success'
					});
				} else {
					uni.showToast({
						title: res.msg || '操作失败',
						icon: 'none'
					});
				}
			} catch (error) {
				console.error('点赞操作失败:', error);
				uni.showToast({
					title: '操作失败，请稍后再试',
					icon: 'none'
				});
			} finally {
				uni.hideLoading();
			}
		},

		async showCommentInput() {
			this.showCommentBox = true;
			// 刷新评论列表
			this.fetchComments();
		},

		/**
		 * 处理评论回复事件
		 */
		replyToCommentHandler(comment) {
			this.isReplying = true;
			this.replyToComment = comment;

			// 判断是否为二级评论（回复）
			this.isReplyingToSecondary = !!comment.father && comment.father !== 0 && comment.father !== "0";

			this.showCommentBox = true;
			console.log("回复评论:", comment, "是二级评论:", this.isReplyingToSecondary);
		},

		async submitComment() {
			if (!this.newComment.trim()) {
				uni.showToast({
					title: '评论内容不能为空',
					icon: 'none'
				});
				return;
			}

			try {
				uni.showLoading({
					title: '提交中...'
				});

				const data = {
					postId: this.postId,
					content: this.newComment,
					userId: Number(this.userId),
					nums: 0,
					createTime: this.getCurrentTime()
				};

				// 如果是回复评论
				if (this.isReplying && this.replyToComment) {
					data.father = this.replyToComment.commentId; // 被回复评论的ID

					// 只有回复二级评论时才添加answer
					if (this.isReplyingToSecondary) {
						data.answer = this.replyToComment.nickName;  // 被回复用户的昵称
					}
				}

				console.log("我要提交评论了");
				console.log(data);

				const res = await commentArticle(data);
				console.log("评论提交结果：", res);

				if (res.code === 200) {
					uni.showToast({
						title: this.isReplying ? '回复成功' : '评论成功',
						icon: 'success'
					});

					// 刷新评论列表
					await this.fetchComments();

					// 清空评论内容并隐藏输入框
					this.newComment = '';
					this.showCommentBox = false;
					this.isReplying = false;
					this.replyToComment = null;
					this.isReplyingToSecondary = false;
				} else {
					uni.showToast({
						title: res.msg || (this.isReplying ? '回复失败' : '评论失败'),
						icon: 'none'
					});
				}
			} catch (error) {
				console.error("评论提交失败：", error);
				uni.showToast({
					title: this.isReplying ? '回复提交失败' : '评论提交失败',
					icon: 'none'
				});
			} finally {
				uni.hideLoading();
			}
		},

		/**
		 * 收藏文章
		 */
		async toggleCollect() {
			try {
				// 显示加载提示
				uni.showLoading({
					title: this.article.isCollected ? '取消收藏...' : '收藏中...',
					mask: true
				});

				// 构建请求参数
				const data = {
					postId: this.postId,
					likes: this.article.likes,
					collects: this.article.isCollected ? this.article.collects - 1 : this.article.collects + 1,
					userId: this.userId
				};

				console.log('发送收藏请求，参数：', data);

				// 调用API
				const res = await collectArticle(data);
				console.log('收藏结果:', res);

				if (res.code === 200) {
					// 更新收藏状态和数量
					if (this.article.isCollected) {
						this.article.collects = Math.max(0, this.article.collects - 1);
					} else {
						this.article.collects++;
					}
					this.article.isCollected = !this.article.isCollected;

					uni.showToast({
						title: this.article.isCollected ? '收藏成功' : '已取消收藏',
						icon: 'success'
					});
				} else {
					uni.showToast({
						title: res.msg || '操作失败',
						icon: 'none'
					});
				}
			} catch (error) {
				console.error('收藏操作失败:', error);
				uni.showToast({
					title: '操作失败，请稍后再试',
					icon: 'none'
				});
			} finally {
				uni.hideLoading();
			}
		},

		// 编辑文章
		editArticle() {
			// 跳转到文章编辑页面
			uni.navigateTo({
				url: `/pages/community/articlePublish?id=${this.postId}&mode=edit`
			});
		}
	}
};
</script>

<style lang="less" scoped>
@import "font/iconfont.css";

.page-wrapper {
	height: 100vh;
	overflow: hidden;
	display: flex;
	flex-direction: column;
	position: relative;
}

.scroll-container {
	flex: 1;
	height: 0;
	/* 让flex布局控制高度 */
}

.container {
	padding: 20px;
	box-sizing: border-box;

	.article-content {
		background: #fff;
		border-radius: 12px;
		box-shadow: 0 4px 12px rgba(76, 175, 80, 0.1);
		padding: 24px;
		padding-bottom: 0px;
		margin-bottom: 24px;
		overflow: hidden;

		.article-title {
			font-size: 24px;
			font-weight: 600;
			color: #2d5728;
			margin-bottom: 12px;
			line-height: 1.4;
		}

		.article-meta {
			display: flex;
			gap: 15px;
			margin-bottom: 20px;
			font-size: 12px;
			color: #888;

			.read-count::before {
				content: '•';
				margin-right: 6px;
			}
		}

		.article-body {
			line-height: 1.8;
			color: #444;
			font-size: 16px;
			text-indent: 2em;
			word-break: break-all;
			/* 防止文本溢出 */
		}
	}

	.interaction-buttons {
		float: right;
		display: flex;
		justify-content: space-around;
		margin: 10px 0;
		gap: 10px;

		.action-btn {
			display: flex;
			align-items: center;
			justify-content: center;
			gap: 8px;
			border-radius: 30px;
			background: transparent;
			border: none;
			color: #666;
			transition: all 0.3s ease;
			cursor: pointer;

			&:active {
				transform: scale(1.2);
			}

			&.liked {
				color: #4CAF50;
				border-color: #c8e6c9;
				background: #f1f8f1;
			}

			&.collected {
				color: #FFD54F;
				border-color: #fff3cd;
				background: #fffcf5;
			}

			span {
				font-size: 14px;
			}
		}
	}

	.comment-list {
		clear: both;
		/* 清除浮动 */
		padding-top: 10px;
		padding-bottom: 20px;

		.section-title {
			font-size: 16px;
			color: #4CAF50;
			margin-bottom: 16px;
			display: flex;
			align-items: center;
			gap: 8px;
		}

		.no-comments {
			text-align: center;
			color: #888;
			padding: 30px 0;
			font-size: 14px;
			background: #f8f8f8;
			border-radius: 8px;
		}

		.comment-item {
			background: #fff;
			border-radius: 12px;
			padding: 16px;
			margin-bottom: 12px;
			box-shadow: 0 2px 6px rgba(76, 175, 80, 0.05);

			.comment-header,
			.orphan-reply {
				display: flex;
				width: 100%;
			}

			.user-info {
				display: flex;
				gap: 12px;
				align-items: flex-start;
				width: 100%;
			}

			.user-name-content {
				display: flex;
				flex-direction: column;
				gap: 8px;
				width: 100%;
			}

			.username {
				font-size: 14px;
				color: #888;
				font-weight: 500;
			}

			.comment-content {
				font-size: 16px;
				color: #333;
				line-height: 1.5;
				margin-top: 4px;
				word-break: break-word;
			}

			.comment-time {
				font-size: 12px;
				color: #999;
				margin-top: 4px;
			}

			/* 孤立回复样式 */
			.orphan-reply {
				padding: 10px;
				background-color: #f9f9f9;
				border-radius: 8px;
				border-left: 3px solid #ddd;

				.user-info {
					display: flex;
					gap: 10px;
					width: 100%;
				}
			}

			/* 回复列表样式 */
			.reply-list {
				margin-top: 12px;
				margin-left: 40px;
				padding-left: 10px;
				border-left: 1px solid #f0f0f0;
			}

			.reply-item {
				display: flex;
				gap: 10px;
				margin-bottom: 12px;
				padding: 8px 0;

				&:last-child {
					margin-bottom: 0;
				}
			}

			.reply-avatar {
				width: 60rpx;
				height: 60rpx;
				border-radius: 50%;
				margin-right: 12px;
				flex-shrink: 0;
				overflow: hidden;
				background-color: #f0f0f0;
			}

			.reply-content-area {
				flex: 1;
			}

			.reply-user-info {
				margin-bottom: 4px;
			}

			.reply-username {
				font-size: 14px;
				color: #888;
				font-weight: 500;
			}

			.reply-body {
				margin-bottom: 4px;
			}

			.reply-text {
				font-size: 14px;
				color: #333;
				line-height: 1.4;
				word-break: break-word;
				white-space: normal;
				width: 100%;
				display: inline-block;
			}

			.at-user {
				color: #1976d2;
				font-weight: 500;
			}

			.reply-time {
				font-size: 12px;
				color: #999;
				display: block;
			}
		}
	}
}

.comment-input-box {
	display: flex;
	gap: 12px;
	padding: 12px 20px;
	align-items: center;
	background-color: #fff;
	border-top: 1px solid #e0f2e0;
	box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
	position: relative;
	z-index: 10;

	.comment-input {
		flex: 1;
		padding: 12px 16px;
		border: 1px solid #e0f2e0;
		border-radius: 25px;
		font-size: 14px;
		color: #444;

		&:focus {
			border-color: #4CAF50;
		}
	}

	.input-placeholder {
		color: #aaa;
	}

	i::after {
		content: "" !important;
	}

	.submit-btn {
		padding: 10px 24px;
		border-radius: 25px;
		background: linear-gradient(135deg, #4CAF50, #45a049);
		color: white;
		box-shadow: 0 2px 6px rgba(76, 175, 80, 0.2);
		transition: opacity 0.3s;
		height: 50rpx;
		line-height: 50rpx;
		cursor: pointer;

		&:active {
			opacity: 0.9;
		}
	}
}

@keyframes likeAnimation {
	0% {
		transform: scale(1);
	}

	50% {
		transform: scale(1.2);
	}

	100% {
		transform: scale(1);
	}
}

@keyframes collectAnimation {
	0% {
		transform: scale(1);
	}

	50% {
		transform: scale(1.2);
	}

	100% {
		transform: scale(1);
	}
}

@keyframes bounceIn {
	0% {
		transform: scale(0.9);
		opacity: 0;
	}

	50% {
		transform: scale(1.05);
		opacity: 1;
	}

	100% {
		transform: scale(1);
	}
}

button::after {
	display: none !important;
	/* 禁用所有按钮的after效果 */
}

.edit-btn {
	color: #409eff;

	&:active {
		transform: scale(1.2);
	}
}

page {
	height: 100%;
	overflow: hidden;
}

/* 限制文章内容中的图片大小 */
/deep/ .article-body img,
::v-deep .article-body img,
:deep(.article-body img) {
	max-width: 100% !important;
	width: 100% !important;
	height: auto !important;
	display: block;
	margin: 10px auto;
	object-fit: contain;
}

.article-body img {
	max-width: 100% !important;
	width: 100% !important;
	height: auto !important;
	display: block;
	margin: 10px auto;
	object-fit: contain;
}

.article-body p {
	text-indent: 2em; // 首航缩进两字符
}

.user-avatar {
	width: 80rpx;
	height: 80rpx;
	border-radius: 50%;
	overflow: hidden;
	flex-shrink: 0;
	background-color: #f0f0f0;
}
</style>