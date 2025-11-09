<template>
	<view class="pest-science">
		<view class="search-bar">
			<input type="text" v-model="searchQuery" placeholder="搜索害虫..." @input="searchPests" />
		</view>
		<view class="pest-content-wrapper">
			<view class="pest-content" v-for="(pest, index) in filteredPests" :key="index" @click="goToDetail(pest.id)">
				<view class="pest-image">
					<image :src="pest.imageUrl" mode="aspectFill"></image>
				</view>
				<view class="pest-info">
					<view class="pest-name">{{ pest.name }}</view>
					<view class="pest-description">{{ pest.description }}</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		props: {
			pestScienceData: {
				type: Array,
				default: () => []
			}
		},
		data() {
			return {
				searchQuery: '',
				filteredPests: this.pestScienceData
			};
		},
		watch: {
			pestScienceData: {
				immediate: true,
				handler(newVal) {
					this.filteredPests = newVal;
				}
			}
		},
		methods: {
			goToDetail(id) {
				uni.navigateTo({
					url: `/pages/center/scienceDatail?id=${id}`
				});
			},
			searchPests() {
				const query = this.searchQuery.trim().toLowerCase();
				this.filteredPests = this.pestScienceData.filter(pest =>
					pest.name.toLowerCase().includes(query) || pest.description.toLowerCase().includes(query)
				);
			}
		}
	};
</script>

<style scoped lang="less">
	* {
		box-sizing: border-box;
	}

	/* 顶部标语 */
	.slogan {
		text-align: center;
		margin-bottom: 30px;

		h2 {
			font-size: px;
			color: #333;
			margin-bottom: 10px;
		}

	}

	.pest-science {
		width: 100%;
		min-height: 80vh;
		background-color: #fff;
		border-radius: 15px;
		box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
		padding: 20px;
		transition: transform 0.3s ease;

		&:hover {
			transform: translateY(-5px);
		}
	}


	.search-bar {
		margin-bottom: 25px;

		input {
			height: 45px;
			width: 100%;
			padding: 10px 20px;
			font-size: 16px;
			border: 1px solid #ddd;
			border-radius: 25px;
			box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
		}
	}

	.pest-content-wrapper {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		min-height: 40vh;
	}

	.pest-content {
		width: 100%;
		margin-bottom: 20px;
		padding: 20px;
		background-color: #f9f9f9;
		border-radius: 10px;
		box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
		transition: transform 0.3s ease;
		display: flex;
		align-items: center;

		&:hover {
			transform: translateY(-3px);
		}
	}

	.pest-image {
		width: 100px;
		height: 100px;
		margin-right: 20px;
		border-radius: 5px;
		overflow: hidden;
	}

	.pest-image image {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.pest-info {
		flex: 1;
	}

	.pest-name {
		font-size: 18px;
		font-weight: bold;
		margin-bottom: 10px;
		color: #4caf50;
	}

	.pest-description {
		font-size: 16px;
		color: #666;
		line-height: 1.5;
	}
</style>