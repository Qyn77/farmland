<template>
	<cover-view class="video-monitor">
		<!-- 这里模拟视频画面，实际使用时可替换为 video 组件 -->
		<video src="@/static/farm.mp4" controls ></video>
	</cover-view>
</template>

<script>

</script>

<style scoped>
	.video-monitor {
		width: 100%;
		position: relative;
		/* 创建定位上下文 */
		overflow: hidden;
		/* 隐藏溢出内容 */
	}

	.video-monitor video {
		width: 100%;
	}
</style>