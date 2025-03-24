<template>
	<view class="content">
		<view class="video-item" v-for="(video, index) in videos" :key="video.id">
			<image 
				v-show="video.showImg" 
				:src="video.imgUrl" 
				@click="playVideo(index)"
				mode="aspectFill"
			/>
			<video 
				v-show="!video.showImg"
				:src="video.url" 
				:id="'video'+index"
				controls
				@pause="pauseHandler(index)"
				@ended="endHandler(index)"
			></video>
			<text class="video-title">{{ video.title }}</text>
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
					showImg: true,
					videoContext: null
				},
				{
					id: 1,
					url: '@/static/farm.mp4',
					imgUrl: '/static/1.png',
					title: '农田害虫防治视频教程',
					showImg: true,
					videoContext: null
				},
				{
					id: 1,
					url: '@/static/farm.mp4',
					imgUrl: '/static/1.png',
					title: '农田害虫防治视频教程',
					showImg: true,
					videoContext: null
				},
				// 其他视频数据...
			]
		};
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
				currentVideo.videoContext = uni.createVideoContext('video'+index, this);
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
	.content {
		padding: 20px;
		min-height: 100%;
		box-sizing: border-box;
		
		.video-item {
			margin-bottom: 30px;
			border-radius: 8px;
			overflow: hidden;
			box-shadow: 0 2px 8px rgba(0,0,0,0.1);
			
			image, video {
				width: 100%;
				height: 200px;
				display: block;
			}
			
			.video-title {
				display: block;
				padding: 10px;
				font-size: 16px;
				color: #333;
				background-color: #fff;
			}
		}
	}
</style>