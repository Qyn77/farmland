<template>
	<view class="container">
		<view class="article-content">
			<view class="article-title">{{ article.title }}</view>
			<view class="article-meta">
				<text class="read-count">阅读 1.2k</text>
				<text class="publish-time">2023-08-18</text>
			</view>
			<div class="article-body" v-html="article.content"></div>
			<!-- 互动按钮组 -->
			<view class="interaction-buttons">
				<button @click="likeArticle" :class="['action-btn', { 'liked': article.isLiked }]"
					:style="{ animation: article.isLiked ? 'likeAnimation 0.3s' : '' }">
					<i class="iconfont icon-dianzan"></i>
					<!-- <span>{{ article.likes || '点赞' }}</span> -->
				</button>
				<button class="action-btn" @click="showCommentInput"
					:style="{ animation: showCommentBox ? 'bounceIn 0.3s' : '' }">
					<i class="iconfont icon-pinglun"></i>
					<!-- <span>评论</span> -->
				</button>
				<button @click="toggleCollect" :class="['action-btn', { 'collected': article.isCollected }]"
					:style="{ animation: article.isCollected ? 'collectAnimation 0.3s' : '' }">
					<i class="iconfont icon-shoucang"></i>
					<!-- <span>{{ article.isCollected ? '已收藏' : '收藏' }}</span> -->
				</button>
				
				<!-- 编辑按钮 -->
				<button class="action-btn edit-btn" @click="editArticle">
					<i class="iconfont icon-bianji"></i>
				</button>
			</view>
		</view>
		<!-- 评论输入 -->
		<view v-if="showCommentBox" class="comment-input-box">
			<input v-model="newComment" placeholder="留下你的宝贵评论..." class="comment-input"
				placeholder-class="input-placeholder" />
			<text class="submit-btn" @click="submitComment">发布</text>
		</view>

		<!-- 评论列表 -->
		<view class="comment-list">
			<view class="section-title">
				<uni-icons type="chatboxes" size="18" color="#4CAF50"></uni-icons>
				全部评论（{{ article.comments.length }}）
			</view>
			<view class="comment-item" v-for="(comment, index) in article.comments" :key="index">
				<view class="comment-user">
					<uni-icons type="person" size="16" color="#4CAF50"></uni-icons>
					<text class="username">用户{{ index + 1 }}</text>
				</view>
				<text class="comment-content">{{ comment }}</text>
			</view>
		</view>
	</view>
</template>

<script>
import { getArticleDetail, getCommentList, updateArticle } from '@/api/community.js';
export default {
	data() {
		return {
			postId: 0,
			article: {
				title: '示例文章标题',
				content: '这是一篇示例文章的内容，包含了一些关于农事的相关信息，例如如何种植农作物、如何防治病虫害等。',
				isLiked: false,
				likes: 0,
				isCollected: false,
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
		if (options.id) {
			this.postId = options.id;
			// 获取文章详情
			const res = await getArticleDetail(this.postId);
			console.log("我要获取信息了");
			console.log(res);
		} else {
			uni.showToast({
				title: '文章ID不存在',
				icon: 'none'
			});
			// 可能返回上一页或其他处理
		}
	},
	methods: {
		likeArticle() {
			if (this.article.isLiked) {
				this.article.likes--;
			} else {
				this.article.likes++;
			}
			this.article.isLiked = !this.article.isLiked;
		},
		async showCommentInput() {
			this.showCommentBox = true;
			// 获取评论
			console.log("我要获取评论了");
			const res = await getCommentList(this.postId);
			console.log("我要获取评论了");
			console.log(res.data);
		},
		submitComment() {
			if (this.newComment.trim()) {
				this.article.comments.push(this.newComment);
				this.newComment = '';
				this.showCommentBox = false;
			}
		},
		toggleCollect() {
			this.article.isCollected = !this.article.isCollected;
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

.container {
	padding: 20px;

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

	.comment-input-box {
		display: flex;
		gap: 12px;
		margin: 20px 0;
		align-items: center;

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

	.comment-list {
		.section-title {
			font-size: 16px;
			color: #4CAF50;
			margin-bottom: 16px;
			display: flex;
			align-items: center;
			gap: 8px;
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
</style>