<template>
	<view class="page-container">
		<!-- 视频列表 -->
		<scroll-view scroll-y="true" class="content-scroll">
			<view class="video-list">
				<view class="video-item" v-for="(video, index) in videos" :key="video.id">
					<view class="video-container">
						<!-- 视频缩略图 -->
						<view v-show="video.showImg" class="thumbnail-container" @click="playVideo(index)">
							<image class="thumbnail" :src="video.imgUrl" mode="aspectFill" />
							<view class="play-icon">
								<text class="icon-play">&#xe600;</text>
							</view>
						</view>

						<!-- 视频播放器 -->
						<video v-show="!video.showImg" :src="video.url" :id="'video' + index" class="video-player" controls
							@pause="pauseHandler(index)" @ended="endHandler(index)"></video>
					</view>

					<!-- 视频信息 -->
					<view class="video-info">
						<text class="video-title">{{ video.title }}</text>
						<view class="video-meta">
							<text class="video-duration">{{ video.duration || '10:25' }}</text>
							<text class="video-views">{{ video.viewCount || '1.2万' }}次观看</text>
						</view>
						<text class="video-desc">{{ video.description || '本视频详细讲解了农田害虫的识别方法和有效防治措施，帮助农民朋友提高农作物产量。' }}</text>
					</view>
				</view>
			</view>
		</scroll-view>

		<!-- 底部提示 -->
		<view class="footer-tips" v-if="videos.length > 0">
			<text class="tips-text">已加载全部视频</text>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			videos: [
				{
					id: 1,
					url: '@/static/farm.mp4',
					imgUrl: 'http://123.249.36.252:8082/profile/upload/2025/04/19/1744717859638_20250419185244A038.jpg',
					title: '菜地烟熏法除虫增肥教程',
					description: '本视频介绍了天然除虫，安全增肥，绿色种植，高效护菜的方法',
					duration: '10:25',
					viewCount: '1.2万',
					showImg: true,
					videoContext: null
				},
				{
					id: 2,
					url: '@/static/farm.mp4',
					imgUrl: 'http://123.249.36.252:8082/profile/upload/2025/04/19/49a64f36c5cb2d354ad97bb7c9f0224_20250419190216A040.jpg',
					title: '地下害虫肆虐，农民如何应对挑战',
					description: '面对地下害虫的猖獗危害，农民需采取科学防治措施，如生物防控、合理用药和土壤管理，有效减少作物损失，确保农业稳产增收。',
					duration: '15:40',
					viewCount: '8743',
					showImg: true,
					videoContext: null
				},
				{
					id: 3,
					url: '@/static/farm.mp4',
					imgUrl: 'http://123.249.36.252:8082/profile/upload/2025/04/19/1744718059033_20250419190609A041.jpg',
					title: '国外害虫生物防治',
					description: '从传统天敌利用到现代基因技术：国际生物防治百年演进历程与未来趋势',
					duration: '12:18',
					viewCount: '5621',
					showImg: true,
					videoContext: null
				},
				{
					id: 4,
					url: '@/static/farm.mp4',
					imgUrl: 'http://123.249.36.252:8082/profile/upload/2025/04/19/1744717799532_20250419190810A042.jpg',
					title: '农作物病虫害防治基本知识',
					description: '掌握‘预防为主、综合防治’原则，科学运用农业、生物、物理与化学措施，有效控制病虫危害，保障作物健康生长与农产品质量安全。',
					duration: '18:32',
					viewCount: '7325',
					showImg: true,
					videoContext: null
				},
				{
					id: 5,
					url: '@/static/farm.mp4',
					imgUrl: 'http://123.249.36.252:8082/profile/upload/2025/04/19/没有农药的古代、如何防治虫害_20250419191302A043.jpg',
					title: '没有农药的古代如何防治害虫',
					description: '以虫治虫溯晋唐，养鸭驱蝗见农书；轮作选种筑生态，火诱犁耙胜天灾。千年智慧蕴其中，无药防控有奇功。',
					duration: '18:32',
					viewCount: '7325',
					showImg: true,
					videoContext: null
				},
				{
					id: 6,
					url: '@/static/farm.mp4',
					imgUrl: 'http://123.249.36.252:8082/profile/upload/2025/04/19/1744718132772_20250419191411A044.jpg',
					title: '农田小英雄——赤眼蜂',
					description: '赤眼蜂，虫卵克星，身长不足1毫米，却能寄生害虫卵块，使虫卵‘胎死腹中’，是农作物害虫的生物防治‘特种兵’。',
					duration: '18:32',
					viewCount: '7325',
					showImg: true,
					videoContext: null
				},
				{
					id: 7,
					url: '@/static/farm.mp4',
					imgUrl: 'http://123.249.36.252:8082/profile/upload/2025/04/19/如何科学防治地下害虫_20250419191622A045.jpg',
					title: '如何科学防治地下害虫',
					description: '深耕轮作破虫巢，绿肥诱杀有奇招；生物菌剂护根系，精准用药断虫扰。立体防控护丰收，土传虫害无处逃。',
					duration: '18:32',
					viewCount: '7325',
					showImg: true,
					videoContext: null
				},
				{
					id: 8,
					url: '@/static/farm.mp4',
					imgUrl: 'http://123.249.36.252:8082/profile/upload/2025/04/19/1744718407207_20250419191652A046.jpg',
					title: '神奇的生物农药',
					description: '源自自然，回归生态！生物农药以菌治虫、以虫克虫，无残留、不伤益虫，用自然之力守护作物健康，开启农业可持续发展新篇章。',
					duration: '18:32',
					viewCount: '7325',
					showImg: true,
					videoContext: null
				}
			]
		};
	},
	onLoad() {
		// 可以在这里加载更多视频数据
	},
	onShow() {
		this.resetAllVideos();
	},
	onHide() {
		this.pauseAllVideos();
	},
	methods: {
		playVideo(index) {
			// 暂停所有其他视频
			this.videos.forEach((video, i) => {
				if (i !== index && video.videoContext) {
					video.videoContext.pause();
					video.videoContext.seek(0);
					video.showImg = true;
				}
			});

			const currentVideo = this.videos[index];
			currentVideo.showImg = false;

			if (!currentVideo.videoContext) {
				currentVideo.videoContext = uni.createVideoContext('video' + index, this);
			}

			currentVideo.videoContext.play();
		},
		pauseHandler(index) {
			this.videos[index].showImg = true;
			this.videos[index].videoContext.seek(0); // 重置播放进度
		},
		endHandler(index) {
			this.videos[index].showImg = true;
			this.videos[index].videoContext.seek(0);
		},
		pauseAllVideos() {
			this.videos.forEach(video => {
				if (video.videoContext) {
					video.videoContext.pause();
					video.videoContext.seek(0);
					video.showImg = true;
				}
			});
		},
		resetAllVideos() {
			this.videos = this.videos.map(video => ({
				...video,
				showImg: true,
				videoContext: null
			}));
		}
	}
};
</script>

<style lang="less" scoped>
@font-face {
	font-family: "iconfont";
	src: url('data:application/x-font-woff2;charset=utf-8;base64,d09GMgABAAAAAAK8AAsAAAAABoAAAAJvAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHEIGVgCCcAqBEIEOATYCJAMICwYABCAFhG0HMBvTBRHVk0FkXxzYjekiIxMZk7nz4v4W0HdI8EANkK8AgHIoESqhEsKxaAEA9pT9/f9j7nvvfTNJNUl008l/JBKJkCWTIUGCBKFWyHRY3a+dZXOUnwClGWdjj0AH9QDDhf89l9Ob0AKZ387lcfYi6gXUiwMKaO+NokgFEnjDGLiAJxhAoE6fQa0NuwcwT9lVBeJeTlSYl5RlacUCg0JtGZjEK5SMcpx4CbwIPx//LIx5JFWZrbp1e6uCmt/cXzblDvSdB8EmkDmOzBygEGdL/ceiwEEsnHX+1lNg1CjBb+4O3UXsqnrwjxeJWjZ7A1MoEr+53zQTfHP1CgKqU3pSu7tLK1HqlSPy5Y01P/RNfPa8/urJs5ur6k6fNF49f/r68I1l3dGTc4fvtGPnF4c7y8rz3eXVYw9OAZ+rW1/8erRvZW1ht752/s1sTf9cVztZwrYTUzV/pJnnpzbPR6QgddvE1JrLxGwO7/gALq0S/u3KBjBONvxdI2jCb14IQO/L78g+2V3C8bfp5AKQT0dHxTI2bZhzsFEtqwqoWiHN9/QnsCGO0kM9Bgn1hnszWk3JUGg0zsmCOYOSRgdQNZpCnRnTVzfqUyzAqgKmHQAIrZ4hqfSFrNUHWTC/UNLrH1St4UKdC0EXNpqDsZhJFWQD6YcajYqS3FDIt+g5tqHe5YZCu0K+g1mK8wyvQrsKO3KSuVLTxCJSYhZLVKK+MUkoqKEwZ8ksUhMyWOvb6fG80AZ9p24kJYEUgNQD0VAiSSw3KeT9+xzm8PS6PJGQ0FMo6w6MRXFJFc9C1KqQ+ognWRrTqlRTiYlIEmbCIpKgfMOICAWph4JxLKIcfmsCZJDVn51qkFfVN97oPlsP1LG7HJHS0qhcDscHAQA=') format('woff2');
}

.page-container {
	display: flex;
	flex-direction: column;
	height: 100vh;
	background-color: #f8f8f8;
}

/* 顶部标题区域 */
.header {
	background-color: #4caf50;
	padding: 30rpx;
	text-align: center;
	box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);

	.header-title {
		color: white;
		font-size: 36rpx;
		font-weight: 600;
	}
}

/* 内容滚动区域 */
.content-scroll {
	flex: 1;
	height: 0;
}

/* 视频列表 */
.video-list {
	padding: 20rpx;
}

/* 视频卡片 */
.video-item {
	margin-bottom: 40rpx;
	background-color: #fff;
	border-radius: 12rpx;
	overflow: hidden;
	box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);

	.video-container {
		position: relative;
		width: 100%;
		height: 400rpx;

		.thumbnail-container {
			position: relative;
			width: 100%;
			height: 100%;

			.thumbnail {
				width: 100%;
				height: 100%;
				display: block;
			}

			.play-icon {
				position: absolute;
				top: 50%;
				left: 50%;
				transform: translate(-50%, -50%);
				width: 100rpx;
				height: 100rpx;
				background-color: rgba(0, 0, 0, 0.5);
				border-radius: 50%;
				display: flex;
				align-items: center;
				justify-content: center;

				.icon-play {
					font-family: "iconfont";
					color: white;
					font-size: 50rpx;
					margin-left: 10rpx;
				}
			}
		}

		.video-player {
			width: 100%;
			height: 100%;
		}
	}

	.video-info {
		padding: 24rpx;

		.video-title {
			font-size: 32rpx;
			font-weight: 600;
			color: #333;
			margin-bottom: 12rpx;
			display: block;
		}

		.video-meta {
			display: flex;
			align-items: center;
			margin-bottom: 16rpx;

			.video-duration {
				font-size: 24rpx;
				color: #666;
				background-color: #f0f0f0;
				padding: 4rpx 12rpx;
				border-radius: 6rpx;
			}

			.video-views {
				font-size: 24rpx;
				color: #999;
				margin-left: 20rpx;
			}
		}

		.video-desc {
			font-size: 26rpx;
			color: #666;
			line-height: 1.6;
			display: block;
		}
	}
}

/* 底部提示 */
.footer-tips {
	text-align: center;
	padding: 20rpx 0 40rpx;

	.tips-text {
		font-size: 24rpx;
		color: #999;
	}
}

/* 适配iPhoneX底部安全区域 */
@supports (bottom: constant(safe-area-inset-bottom)) or (bottom: env(safe-area-inset-bottom)) {
	.footer-tips {
		padding-bottom: constant(safe-area-inset-bottom);
		padding-bottom: env(safe-area-inset-bottom);
	}
}
</style>