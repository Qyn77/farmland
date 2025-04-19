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
						<view class="comment-user">
							<uni-icons type="person" size="16" color="#4CAF50"></uni-icons>
							<text class="username">用户{{ comment.userId }}</text>
						</view>
						<text class="comment-content">{{ comment.content }}</text>
						<text class="comment-time">{{ comment.createTime }}</text>
					</view>
				</view>
			</view>
		</scroll-view>

		<!-- 评论输入 -->
		<view v-if="showCommentBox" class="comment-input-box">
			<input v-model="newComment" placeholder="留下你的宝贵评论..." class="comment-input"
				placeholder-class="input-placeholder" />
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
			editorCtx: null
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
		 * 获取文章评论列表
		 */
		async fetchComments() {
			try {
				const res = await getCommentList(this.postId);
				console.log("获取评论结果：", res);
				if (res.code === 200) {
					this.article.comments = res.data || [];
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
					userId: this.userId,
					nums: 0
				};
				console.log("我要提交评论了");
				console.log(data);

				const res = await commentArticle(data);
				console.log("评论提交结果：", res);

				if (res.code === 200) {
					uni.showToast({
						title: '评论成功',
						icon: 'success'
					});

					// 刷新评论列表
					await this.fetchComments();

					// 清空评论内容并隐藏输入框
					this.newComment = '';
					this.showCommentBox = false;
				} else {
					uni.showToast({
						title: res.msg || '评论失败',
						icon: 'none'
					});
				}
			} catch (error) {
				console.error("评论提交失败：", error);
				uni.showToast({
					title: '评论提交失败',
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

			.comment-user {
				display: flex;
				align-items: center;
				gap: 8px;
				margin-bottom: 8px;

				.username {
					color: #4CAF50;
					font-size: 14px;
				}
			}

			.comment-content {
				font-size: 14px;
				color: #444;
				line-height: 1.6;
				display: block;
				margin-bottom: 10px;
			}

			.comment-time {
				font-size: 12px;
				color: #999;
				display: block;
				text-align: right;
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
</style>