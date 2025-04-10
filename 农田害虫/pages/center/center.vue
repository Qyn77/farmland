<template>
	<view class="content">
		<!-- 全局加载遮罩 -->
		<view v-if="pageLoading" class="loading-mask">
			<uni-load-more status="loading" />
		</view>

		<NavBar nav-title="农田害虫" :show-back="false" />

		<view class="tab-bar">
			<view v-for="(tab, index) in tabs" :key="index" :class="['tab-item', current === index ? 'active' : '']"
				@click="switchTab(index)">
				{{ tab.name }}
			</view>
		</view>

		<!-- 主页内容 -->
		<view v-if="current === 0" class="tab-content">
			<view class="component-container">
				<videoMonitor v-if="is" />
				<img v-else @click="is = true" src="@/static/1.png" class="video-placeholder">
			</view>

			<view class="nav-buttons">
				<button @click="navigateToImageRecognition" class="action-btn">
					图片识别
				</button>
				<button @click="navigateToForecast" class="action-btn">
					害虫预报
				</button>
				<button @click="navigateToAddLiveDevice" class="action-btn">
					添加设备
				</button>
			</view>

			<view class="latest-news">
				<h2>最新动态</h2>
				<view class="news-list">
					<view v-for="(news, index) in latestNews" :key="index"
						:class="['news-item', { 'active-news': index === currentNewsIndex }]">
						<text class="news-date">{{ news.date }}</text>
						<text class="news-title">{{ news.title }}</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 害虫科普内容 -->
		<view v-if="current === 1" class="tab-content">
			<view class="slogan">
				<h3>了解常见害虫，采取有效防治措施</h3>
			</view>
			<PestScience :pestScienceData="pestScienceData" />
		</view>
	</view>
</template>

<script>
import videoMonitor from '@/components/videoMonitor.vue';
import NavBar from '@/components/NavBar.vue';
import PestScience from '@/pages/center/science.vue';

export default {
	components: {
		videoMonitor,
		NavBar,
		PestScience
	},
	data() {
		return {
			pageLoading: true,
			current: 0,
			is: true,
			tabs: [
				{ name: '主页', id: 'main' },
				{ name: '害虫科普', id: 'pest' }
			],
			pestScienceData: [
				{
					id: '002',
					name: "蚜虫",
					latinName: "Aphidoidea",
					description: "蚜虫又称腻虫、蜜虫，是一类植食性昆虫...",
					imageUrl: "/static/aphid.jpg",
					images: ["/static/aphid.jpg"],
					morphology: "体长1-7毫米，体型较小，多为卵圆形或梨形，体色多样...",
					harm: "以刺吸式口器吸食植物汁液，导致植物生长发育不良，严重时造成死亡...",
					prevention: ["生物防治：利用瓢虫等天敌", "化学防治：喷洒高效低毒农药", "物理防治：设置黄板诱捕"],
					habits: {
						分布区域: "全球广泛分布",
						活动时间: "全天活动，以晴天为主",
						繁殖周期: "年繁殖10-20代",
						越冬方式: "以卵或成虫形式越冬"
					}
				},
				{
					id: '003',
					name: "红蜘蛛",
					latinName: "Tetranychus cinnabarinus",
					description: "红蜘蛛，又名棉红蜘蛛，俗称大蜘蛛...",
					imageUrl: "/static/red-spider.jpg",
					images: ["/static/red-spider.jpg"],
					morphology: "雌成螨体长0.4-0.5毫米，呈椭圆形，体色鲜红...",
					harm: "以刺吸式口器吸食植物表皮细胞，造成叶片失绿、黄化、干枯...",
					prevention: ["农业防治：加强田间管理", "生物防治：利用捕食螨", "化学防治：喷施专门杀螨剂"],
					habits: {
						分布区域: "全国各地普遍分布",
						活动时间: "春夏秋三季活动频繁",
						繁殖周期: "15-20天一代",
						越冬方式: "以成年雌螨在杂草或土壤中越冬"
					}
				}
			],
			latestNews: [
				{ date: '2024-02-15', title: '发现害虫***' },
				{ date: '2024-02-10', title: '发现新型害虫防治方法' },
				{ date: '2024-02-05', title: '设备添加功能优化升级' },
				{ date: '2024-02-05', title: '设备添加功能优化升级' },
				{ date: '2024-02-05', title: '设备添加功能优化升级' },
				{ date: '2024-02-05', title: '设备添加功能优化升级' },
				{ date: '2024-02-05', title: '设备添加功能优化升级' },
				{ date: '2024-02-05', title: '设备添加功能优化升级' }
			],
			currentNewsIndex: 0
		};
	},
	mounted() {
		setTimeout(() => {
			this.pageLoading = false;
		}, 800);
		this.startNewsSwitching();
	},
	methods: {
		switchTab(index) {
			this.current = index;
		},
		navigateToImageRecognition() {
			uni.navigateTo({ url: '/pages/center/identify' });
		},
		navigateToAddLiveDevice() {
			uni.navigateTo({ url: '/pages/center/addLiveDevice' });
		},
		navigateToForecast() {
			uni.navigateTo({ url: '/pages/center/forecast' });
		},
		startNewsSwitching() {
			setInterval(() => {
				this.currentNewsIndex = (this.currentNewsIndex + 1) % this.latestNews.length;
			}, 1500);
		}
	}
};
</script>


<style scoped lang="less">
body {
	font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
	background-color: #f5faf3;

}

/* 颜色变量 */
@primary-color: #2e7d32; // 主色调
@secondary-color: #4CAF50; // 辅助色
@text-primary: #2D3748; // 主要文字颜色
@text-secondary: #718096; // 次要文字颜色
@background: #f8fafc; // 背景色
@surface-white: #ffffff; // 卡片背景

uni-page-body {
	height: 100%;
}

/* 全局样式 */
.content {
	height: 100%;
	display: flex;
	flex-direction: column;
	background-color: @background;
	font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}

/* 加载遮罩 */
.loading-mask {
	position: fixed;
	z-index: 999;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background: rgba(255, 255, 255, 0.9);
	display: flex;
	align-items: center;
	justify-content: center;
	backdrop-filter: blur(8px);
}

/* 标签栏样式 */
.tab-bar {
	display: flex;
	height: 88rpx;
	background: @surface-white;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
	position: relative;

	.tab-item {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 30rpx;
		color: @text-secondary;
		transition: all 0.3s ease;
		position: relative;

		&.active {
			color: @primary-color;
			font-weight: 600;

			&::after {
				content: '';
				position: absolute;
				bottom: 0;
				left: 50%;
				transform: translateX(-50%);
				width: 60%;
				height: 4px;
				background: @primary-color;
				border-radius: 2px;
			}
		}
	}
}

/* 内容区域 */
.tab-content {
	flex: 1;
	overflow-y: auto;
	padding: 32rpx;
}

/* 视频容器 */
.component-container {
	background: @surface-white;
	border-radius: 16px;
	box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
	overflow: hidden;
	margin-bottom: 32rpx;

	.video-placeholder {
		width: 100%;
		height: 400rpx;
		object-fit: cover;
		border-radius: 16px;
	}
}

/* 操作按钮 */
.nav-buttons {
	display: flex;
	grid-template-columns: repeat(2, 1fr);
	gap: 24rpx;
	margin-bottom: 48rpx;

	.action-btn {
		height: 96rpx;
		background: linear-gradient(135deg, @primary-color, @secondary-color);
		border-radius: 8px;
		color: @surface-white;
		font-size: 32rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: transform 0.2s ease;

		&:active {
			transform: scale(0.98);
		}

		img {
			width: 40rpx;
			height: 40rpx;
			margin-right: 12rpx;
		}
	}
}

/* 最新动态 */
.latest-news {
	background: @surface-white;
	border-radius: 16px;
	padding: 32rpx 0;
	padding-left: 32rpx;
	box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);

	h2 {
		font-size: 36rpx;
		color: @text-primary;
		margin-bottom: 20rpx;
		padding-left: 16rpx;
		border-left: 6rpx solid @primary-color;
	}

	.news-list {
		max-height: 600rpx;
		padding-right: 30rpx;
		overflow-y: auto;

		.news-item {
			padding: 24rpx;
			border-bottom: 1px solid rgba(0, 0, 0, 0.05);
			transition: background 0.3s ease;

			&.active-news {
				background: fade(@primary-color, 20%);
			}

			.news-date {
				font-size: 28rpx;
				color: @text-secondary;
				margin-right: 24rpx;
			}

			.news-title {
				font-size: 30rpx;
				color: @text-primary;
			}
		}
	}
}

/* 科普页样式 */
.slogan {
	text-align: center;
	margin-bottom: 48rpx;

	h3 {
		font-size: 34rpx;
		color: @primary-color;
		text-shadow: 0 2px 8px rgba(76, 175, 80, 0.1);
	}
}

/* 滚动条美化 */
::-webkit-scrollbar {
	width: 6px;
	background-color: transparent;
}

::-webkit-scrollbar-thumb {
	background-color: rgba(0, 0, 0, 0.2);
	border-radius: 4px;

	&:hover {
		background-color: rgba(0, 0, 0, 0.3);
	}
}
</style>