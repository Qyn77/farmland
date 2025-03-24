<template>
	<view class="container">

		<!-- 书籍列表 -->
		<view class="bookshelf">
			<view v-for="(book, index) in adjustedBooks" :key="book.id || index" class="book-item" :class="{
          'left-align': shouldLeftAlign(index),
          'center-align': shouldCenterAlign(index),
          'placeholder-item': book.isPlaceholder
        }" @click="handleBookClick(book)">
				<!-- 书籍封面容器 -->
				<view class="book-cover" v-if="!book.isPlaceholder">
					<image :src="book.cover" mode="aspectFill" class="cover-image" />
					<text class="book-title">{{ book.title }}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				books: [{
						id: 1,
						title: '农作物种植与管理指南',
						cover: 'https://example.com/book1.jpg'
					},
					{
						id: 2,
						title: '蔬菜栽培实用技术',
						cover: 'https://example.com/book2.jpg'
					},
					{
						id: 3,
						title: '果树修剪与养护秘籍',
						cover: 'https://example.com/book3.jpg'
					},
					{
						id: 4,
						title: '农田灌溉与节水技术',
						cover: 'https://example.com/book4.jpg'
					},
					{
						id: 5,
						title: '农业病虫害绿色防控',
						cover: 'https://example.com/book5.jpg'
					}
				]
			}
		},
		computed: {
			adjustedBooks() {
				const remainder = this.books.length % 3
				return remainder === 2 ? [...this.books, {
						isPlaceholder: true
					}] :
					this.books
			}
		},
		methods: {
			shouldLeftAlign(index) {
				const total = this.books.length
				return index >= total - (total % 3) && index % 3 === 0
			},
			shouldCenterAlign(index) {
				const total = this.books.length
				return index >= total - (total % 3) && index % 3 === 1
			},
			handleBookClick(book) {
				if (!book.isPlaceholder) {
					uni.navigateTo({
						url: `/pages/instruction/bookdetail?id=${book.id}`
					})
				}
			}
		}
	}
</script>

<style lang="less" scoped>
	.container {
		padding: 0 40rpx;
		padding-top: 40rpx;
		min-height: 100%;
		box-sizing: border-box;
	}


	.bookshelf {
		display: grid;
		grid-template-columns: repeat(3, minmax(100rpx, 1fr));
		grid-gap: 30rpx;
	}

	.book-item {
		min-height: 320rpx;

		// 特殊对齐处理
		&.left-align {
			grid-column: 1 / 2;
			justify-self: start;
		}

		&.center-align {
			grid-column: 2 / 3;
			justify-self: center;
		}

		// 占位符处理
		&.placeholder-item {
			visibility: hidden;
			height: 0 !important;
			min-height: 0 !important;
		}
	}

	.book-cover {
		width: 200rpx;
		height: 280rpx;
		border-radius: 12rpx;
		overflow: hidden;
		background: #f5f5f5;
		position: relative;

		.cover-image {
			width: 100%;
			height: 100%;
			transition: transform 0.2s ease;
		}

		.book-title {
			position: absolute;
			bottom: 0;
			left: 0;
			right: 0;
			padding: 16rpx;
			font-size: 24rpx;
			color: white;
			background: rgba(0, 0, 0, 0.6);
			text-align: center;
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis;
			// 确保文本容器有宽度限制
			max-width: 200rpx;
		}
	}

	/* 响应式处理 */
	@media (max-width: 375px) {
		.book-cover {
			width: 180rpx;
			height: 252rpx;

			.book-title {
				max-width: 180rpx;
			}
		}
	}

	/* 点击动效 */
	.book-cover:active .cover-image {
		transform: scale(0.95);
	}
</style>