<template>
	<view class="container">
		<NavBar nav-title="农事指示" />
		<scroll-view scroll-x class="tab-bar" :scroll-left="scrollLeft" scroll-with-animation>
			<view v-for="(tab, index) in tabs" :key="index" :class="['tab-item', current === index ? 'active' : '']"
				@click="switchTab(index)">
				{{ getTabName(tab) }}
			</view>
		</scroll-view>

		<!-- 全局加载遮罩 -->
		<view v-if="pageLoading" class="loading-mask">
			<uni-load-more status="loading" />
		</view>

		<swiper :current="current" @change="swiperChange" :duration="0" :style="{ height: swiperHeight + 'px' }">
			<swiper-item v-for="(tab, index) in tabs" :key="index">
				<scroll-view scroll-y style="height:100%">
					<!-- 按需加载组件 -->
					<template v-if="loadedTabs.includes(index)">
						<component :is="componentMap[tab]" />
					</template>
					<view v-else class="loading-container">
						<uni-load-more status="loading" />
					</view>
				</scroll-view>
			</swiper-item>
		</swiper>
	</view>
</template>

<script>
	import NavBar from '@/components/NavBar.vue';
	import Books from '@/pages/instruction/books';
	import Articles from '@/pages/instruction/articles';
	import Videos from '@/pages/instruction/videos';
	import AIQa from '@/pages/instruction/ai-qa';

	export default {
		components: {
			Books,
			Articles,
			Videos,
			AIQa,
			NavBar
		},

		data() {
			return {
				current: 0,
				tabs: ['books', 'articles', 'videos', 'ai-qa'],
				componentMap: {
					books: 'Books',
					articles: 'Articles',
					videos: 'Videos',
					'ai-qa': 'AIQa'
				},
				swiperHeight: 500,
				scrollLeft: 0,
				pageLoading: true, // 页面首次加载状态
				loadedTabs: [0] // 已加载的标签页索引
			};
		},

		mounted() {
			// 模拟页面首次加载
			setTimeout(() => {
				this.pageLoading = false;
			}, 500);

			uni.getSystemInfo().then(res => {
				this.swiperHeight = res.windowHeight - 50;
			});
		},

		methods: {
			switchTab(index) {
				if (this.current === index) return;

				// 记录已加载的标签页
				if (!this.loadedTabs.includes(index)) {
					this.loadedTabs.push(index);
				}

				this.current = index;
				this.calculateScrollPosition(index);
			},

			swiperChange(e) {
				const newIndex = e.detail.current;

				// 记录已加载的标签页
				if (!this.loadedTabs.includes(newIndex)) {
					this.loadedTabs.push(newIndex);
				}

				this.current = newIndex;
				this.calculateScrollPosition(newIndex);
			},

			async calculateScrollPosition(index) {
				const query = uni.createSelectorQuery().in(this);
				let left = 0;

				for (let i = 0; i < index; i++) {
					await new Promise(resolve => {
						query.select(`.tab-item:nth-child(${i + 1})`).boundingClientRect(res => {
							left += res.width || 0;
							resolve();
						}).exec();
					});
				}

				const {
					windowWidth
				} = uni.getSystemInfoSync();
				this.scrollLeft = Math.max(0, left - windowWidth / 2);
			},

			getTabName(tab) {
				const map = {
					books: '书籍',
					articles: '文章',
					videos: '视频',
					'ai-qa': 'AI问答'
				};
				return map[tab];
			}
		}
	};
</script>

<style lang="less" scoped>
	/* 全局样式重置 */
	html,
	body {
		margin: 0;
		padding: 0;
		height: 100%;
		overflow: hidden;
		/* 防止全局滚动条出现 */
		box-sizing: border-box;
	}

	uni-page-body {
		height: 100%;
	}

	.loading-mask {
		position: absolute;
		top: 200rpx;
		left: 0;
		right: 0;
		bottom: 0;
		display: flex;
		justify-content: center;
		align-items: center;
		background: rgba(255, 255, 255, 0.9);
		z-index: 9999;
	}

	.loading-container {
		height: 100%;
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.container {
		height: 100%;
		display: flex;
		flex-direction: column;

		/* 顶部 tab 切换栏 */
		.tab-bar {
			width: 100%;
			background-color: #fff;
			border-radius: 15px;
			box-shadow: 0 4px 12px rgba(46, 125, 50, 0.1);
			text-align: center;
			z-index: 99999;
		}

		.tab-item {
			box-sizing: border-box;
			float: left;
			width: 25%;
			position: relative;
			padding: 20px;
			font-size: 16px;
			font-weight: 500;
			color: #666;
			cursor: pointer;
			transition: transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94);

			&::after {
				content: '';
				position: absolute;
				bottom: 0;
				left: 50%;
				width: 0;
				height: 3px;
				background-color: #2e7d32;
				transition: transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94);
			}



			&.active {
				color: #2e7d32;
				font-weight: 600;
				background-color: #f0f9eb;

				&::after {
					width: 70%;
					left: 15%;
				}
			}
		}

		.page-content {
			flex-grow: 1;
			/* 让内容区域填充剩余空间 */
			overflow: hidden;
			/* 隐藏溢出内容，防止滑动时出现滚动条 */
			min-height: 0;
			/* 确保在内容较少时也能正常显示 */
			position: relative;

			.content-wrapper {
				width: 100%;
				height: 100%;
				position: absolute;
				top: 0;
				left: 0;
				overflow-y: auto;
				/* 允许内容垂直滚动 */
				touch-action: pan-y;
				/* 允许垂直平移，但禁止水平平移（由我们自己控制） */
				backface-visibility: hidden;
				/* 提高动画性能 */
				will-change: transform;
				/* 告知浏览器transform属性会变化，优化性能 */
			}
		}
	}
</style>