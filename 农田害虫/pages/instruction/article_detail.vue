<template>
	<view class="page-wrapper">
		<!-- 阅读进度条 -->
		<view class="progress-bar">
			<view class="progress-inner" :style="{ width: readProgress + '%' }"></view>
		</view>

		<!-- 文章内容区域 -->
		<scroll-view scroll-y="true" class="scroll-container" @scroll="onScroll">
			<view class="article-detail">
				<view class="article-header">
					<text class="article-detail-title">{{ article.title }}</text>
					<view class="article-meta">
						<text class="article-detail-time">{{ article.time }}</text>
						<text class="article-read-count">阅读 {{ article.readCount || 0 }}</text>
					</view>

				</view>

				<!-- 文章内容 -->
				<view class="article-body">
					<text class="article-detail-content">{{ article.content }}</text>
				</view>

				<!-- 文章标签 -->
				<view class="article-tags">
					<view class="tag" v-for="(tag, index) in article.tags" :key="index">{{ tag }}</view>
				</view>
			</view>

			<!-- 相关文章推荐 -->
			<view class="related-articles">
				<view class="section-title">相关文章</view>
				<view class="related-item" v-for="item in relatedArticles" :key="item.id" @click="goToArticle(item.id)">
					<text class="related-title">{{ item.title }}</text>
					<text class="related-summary">{{ item.summary }}</text>
				</view>
			</view>
		</scroll-view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			article: {
				id: null,
				title: '',
				summary: '',
				time: '',
				content: '',
				readCount: 0,
				tags: []
			},
			readProgress: 0,
			showBackToTop: false,
			relatedArticles: []
		};
	},
	onLoad(options) {
		const articleId = parseInt(options.id);
		// 模拟根据 id 获取文章信息
		const articles = [{
			id: 1,
			title: '常见农田害虫及防治方法',
			summary: '本文介绍了几种常见的农田害虫及其有效的防治措施。',
			time: '2024-10-01',
			content: '在农田中，常见的害虫有蚜虫、蝗虫等。对于蚜虫，可以使用生物防治方法，例如引入蚜虫的天敌瓢虫。而对于蝗虫，可以采用化学防治，使用合适的杀虫剂进行喷洒。同时，保持农田的清洁和合理的种植密度也有助于减少害虫的滋生。\n\n蚜虫是农作物的主要害虫之一，它们通过吸食植物的汁液来获取营养，从而导致叶片卷曲、变黄甚至枯萎。此外，蚜虫还会分泌蜜露，引起煤污病，并且能够传播多种病毒病。\n\n防治蚜虫的方法：\n1. 生物防治：引入天敌如瓢虫、草蛉等捕食蚜虫\n2. 物理防治：使用黄色粘虫板诱捕蚜虫\n3. 化学防治：使用吡虫啉、啶虫脒等杀虫剂进行喷洒\n\n蝗虫是另一种常见的农田害虫，它们主要危害禾本科作物，如水稻、小麦、玉米等。蝗虫的危害主要表现为啃食作物叶片，严重时可导致减产甚至绝收。\n\n防治蝗虫的方法：\n1. 农业防治：及时清除田间杂草，破坏其栖息地\n2. 化学防治：使用氯氰菊酯、高效氯氟氰菊酯等杀虫剂喷洒\n3. 生物防治：利用白僵菌等病原微生物进行防治',
			readCount: 328,
			tags: ['害虫防治', '农田管理', '生态农业']
		},
		{
			id: 2,
			title: '如何预防农田害虫滋生',
			summary: '分享了一些预防农田害虫滋生的实用技巧。',
			time: '2024-10-02',
			content: '预防农田害虫滋生可以从多个方面入手。首先，要选择抗虫品种的种子进行种植。其次，定期清理农田中的杂草和残株，减少害虫的栖息地。另外，合理施肥和灌溉，增强农作物的抵抗力也是非常重要的。还可以采用轮作的方式，破坏害虫的生存环境。\n\n选择抗虫品种是预防害虫滋生的第一步。现代育种技术已经培育出许多具有抗虫性的作物品种，这些品种能够自然抵抗某些特定的害虫侵害，从源头上减少害虫的危害。\n\n合理的农田管理也是预防害虫滋生的关键。定期清除杂草不仅可以减少害虫的栖息地，还能减少与作物争夺养分的杂草。此外，及时清理残株也能减少越冬害虫的数量。\n\n科学施肥是增强作物抵抗力的重要手段。均衡的施肥能够提高作物的抗性，特别是适量的钾肥和微量元素的施用，对提高作物抗逆性有明显效果。\n\n轮作是一种有效的耕作制度，通过改变田间的作物种类，可以打破害虫的生活周期，减少害虫的累积效应。例如，禾本科作物与豆科作物的轮作，能有效减少某些专性害虫的危害。',
			readCount: 256,
			tags: ['预防措施', '种植技术', '害虫管理']
		},
		{
			id: 3,
			title: '农田生态系统中的天敌利用',
			summary: '介绍如何利用农田生态系统中的天敌来控制害虫数量。',
			time: '2024-10-05',
			content: '利用天敌控制害虫是一种绿色环保的防治方法...',
			readCount: 198,
			tags: ['生物防治', '天敌利用', '绿色农业']
		}
		];

		let foundArticle = articles.find(article => article.id === articleId);

		if (foundArticle) {
			this.article = foundArticle;

			// 模拟增加阅读量
			this.article.readCount++;

			// 获取相关文章
			this.relatedArticles = articles
				.filter(item => item.id !== articleId)
				.map(item => ({
					id: item.id,
					title: item.title,
					summary: item.summary
				}));
		} else {
			// 如果没有找到文章，使用默认数据或显示错误信息
			uni.showToast({
				title: '未找到文章',
				icon: 'none'
			});
		}
	},
	methods: {
		// 滚动事件处理
		onScroll(e) {
			// 计算阅读进度
			const scrollHeight = e.detail.scrollHeight;
			const scrollTop = e.detail.scrollTop;
			const clientHeight = e.detail.scrollHeight / 2; // 假设可视区域高度

			// 计算阅读进度百分比
			this.readProgress = Math.min(100, Math.round((scrollTop / (scrollHeight - clientHeight)) * 100));

			// 显示/隐藏回到顶部按钮
			this.showBackToTop = scrollTop > 300;
		},

		// 回到顶部
		scrollToTop() {
			uni.pageScrollTo({
				scrollTop: 0,
				duration: 300
			});
		},

		// 返回上一页
		goBack() {
			uni.navigateBack();
		},

		// 分享文章
		shareArticle() {
			uni.showToast({
				title: '分享功能开发中',
				icon: 'none'
			});
		},

		// 跳转到相关文章
		goToArticle(id) {
			uni.navigateTo({
				url: `/pages/instruction/article_detail?id=${id}`
			});
		}
	}
};
</script>

<style lang="less" scoped>
@import "../community/font/iconfont.css";

.page-wrapper {
	height: 100vh;
	display: flex;
	flex-direction: column;
	background-color: #f8f8f8;
	position: relative;
}

/* 导航栏样式 */
.nav-bar {
	height: 90rpx;
	background-color: #4caf50;
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 0 30rpx;
	color: #fff;
	position: relative;
	z-index: 10;

	.nav-back,
	.nav-share {
		width: 80rpx;
		height: 80rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 36rpx;
	}

	.nav-title {
		font-size: 34rpx;
		font-weight: 500;
	}
}

/* 阅读进度条 */
.progress-bar {
	height: 4rpx;
	background-color: #e0e0e0;
	position: relative;

	.progress-inner {
		height: 100%;
		background-color: #4caf50;
		transition: width 0.2s;
	}
}

/* 内容滚动区 */
.scroll-container {
	flex: 1;
	height: 0;
}

/* 文章详情样式 */
.article-detail {
	padding: 40rpx;
	background-color: #fff;
	border-radius: 20rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
	margin: 30rpx;

	.article-header {
		margin-bottom: 40rpx;

		.article-detail-title {
			font-size: 44rpx;
			font-weight: 600;
			color: #2d5728;
			margin-bottom: 20rpx;
			line-height: 1.4;
			display: block;
		}

		.article-meta {
			display: flex;
			gap: 30rpx;
			margin-bottom: 30rpx;
			font-size: 26rpx;
			color: #888;

			.article-read-count:before {
				content: '•';
				margin-right: 10rpx;
			}
		}
	}

	.author-info {
		display: flex;
		align-items: center;
		margin-bottom: 30rpx;

		.author-avatar {
			width: 80rpx;
			height: 80rpx;
			border-radius: 50%;
			background-color: #e0e0e0;
			margin-right: 20rpx;
			background-image: url('https://picsum.photos/80/80');
			background-size: cover;
		}

		.author-name {
			font-size: 28rpx;
			color: #333;
			font-weight: 500;
		}
	}

	.article-body {
		padding-bottom: 40rpx;

		.article-detail-content {
			font-size: 30rpx;
			line-height: 1.8;
			color: #444;
			display: block;
			white-space: pre-line;
		}
	}

	.article-tags {
		display: flex;
		flex-wrap: wrap;
		margin-top: 30rpx;
		gap: 20rpx;

		.tag {
			padding: 8rpx 24rpx;
			background-color: #f0f9eb;
			color: #67c23a;
			border-radius: 30rpx;
			font-size: 24rpx;
		}
	}
}

/* 相关文章区域 */
.related-articles {
	padding: 40rpx;
	margin: 0 30rpx 30rpx;
	background-color: #fff;
	border-radius: 20rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);

	.section-title {
		font-size: 32rpx;
		font-weight: 600;
		color: #333;
		margin-bottom: 30rpx;
		position: relative;
		padding-left: 20rpx;

		&:before {
			content: '';
			position: absolute;
			left: 0;
			top: 6rpx;
			height: 30rpx;
			width: 6rpx;
			background-color: #4caf50;
			border-radius: 6rpx;
		}
	}

	.related-item {
		padding: 20rpx 0;
		border-bottom: 2rpx solid #f5f5f5;

		&:last-child {
			border-bottom: none;
		}

		.related-title {
			font-size: 28rpx;
			color: #333;
			font-weight: 500;
			margin-bottom: 10rpx;
			display: block;
		}

		.related-summary {
			font-size: 24rpx;
			color: #999;
			display: block;
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis;
		}
	}
}

/* 回到顶部按钮 */
.back-to-top {
	position: fixed;
	right: 30rpx;
	bottom: 120rpx;
	width: 80rpx;
	height: 80rpx;
	background-color: rgba(76, 175, 80, 0.8);
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	color: #fff;
	box-shadow: 0 4rpx 10rpx rgba(0, 0, 0, 0.2);
	opacity: 0.8;
	z-index: 9;

	.iconfont {
		font-size: 40rpx;
	}
}
</style>