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
					imgUrl: '/static/1.png',
					title: '农田害虫防治视频教程',
					description: '本视频详细讲解了如何识别常见农田害虫，以及使用生物防治和化学防治的方法。',
					duration: '10:25',
					viewCount: '1.2万',
					showImg: true,
					videoContext: null
				},
				{
					id: 2,
					url: '@/static/farm.mp4',
					imgUrl: '/static/1.png',
					title: '水稻种植技术详解',
					description: '本视频介绍了水稻种植的全过程，包括选种、育苗、插秧、田间管理和收获等环节。',
					duration: '15:40',
					viewCount: '8743',
					showImg: true,
					videoContext: null
				},
				{
					id: 3,
					url: '@/static/farm.mp4',
					imgUrl: '/static/1.png',
					title: '有机农业实践指南',
					description: '通过实地案例，展示有机农业的操作方法和核心理念，助力绿色农业发展。',
					duration: '12:18',
					viewCount: '5621',
					showImg: true,
					videoContext: null
				},
				{
					id: 4,
					url: '@/static/farm.mp4',
					imgUrl: '/static/1.png',
					title: '智能农业设备使用教程',
					description: '展示当前流行的智能农业设备的使用方法和维护技巧，提高农业生产效率。',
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