<template>
	<view class="article-detail">
		<text class="article-detail-title">{{ article.title }}</text><br>
		<text class="article-detail-time">{{ article.time }}</text><br>
		<text class="article-detail-content">{{ article.content }}</text>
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
					content: ''
				}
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
					content: '在农田中，常见的害虫有蚜虫、蝗虫等。对于蚜虫，可以使用生物防治方法，例如引入蚜虫的天敌瓢虫。而对于蝗虫，可以采用化学防治，使用合适的杀虫剂进行喷洒。同时，保持农田的清洁和合理的种植密度也有助于减少害虫的滋生。'
				},
				{
					id: 2,
					title: '如何预防农田害虫滋生',
					summary: '分享了一些预防农田害虫滋生的实用技巧。',
					time: '2024-10-02',
					content: '预防农田害虫滋生可以从多个方面入手。首先，要选择抗虫品种的种子进行种植。其次，定期清理农田中的杂草和残株，减少害虫的栖息地。另外，合理施肥和灌溉，增强农作物的抵抗力也是非常重要的。还可以采用轮作的方式，破坏害虫的生存环境。'
				}
			];
			this.article = articles.find(article => article.id === articleId);
		}
	};
</script>

<style lang="less" scoped>
	.article-detail {
		padding: 20px;
		font-family: 'Poppins', sans-serif;
		background-color: #fff;
		border-radius: 10px;
		box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
		margin: 20px;

		.article-detail-title {
			font-size: 28px;
			font-weight: 600;
			color: #333;
			margin-bottom: 10px;
		}

		.article-detail-time {
			color: #999;
			font-size: 14px;
			margin-bottom: 20px;
		}

		.article-detail-content {
			color: #666;
			font-size: 16px;
			line-height: 1.6;
		}
	}
</style>