<template>
	<view class="page-body">
		<view class="submit-footer">
			<view class="submit-btn" @click="handleSubmit">提交内容</view>
		</view>
		<view class='wrapper'>
			<view class='toolbar' @tap="format" style="height: 120px;overflow-y: auto;">
				<view :class="formats.bold ? 'ql-active' : ''" class="iconfont icon-zitijiacu" data-name="bold">
					<text>加粗</text>
				</view>
				<view :class="formats.italic ? 'ql-active' : ''" class="iconfont icon-zitixieti" data-name="italic">
					<text>斜体</text>
				</view>
				<view :class="formats.underline ? 'ql-active' : ''" class="iconfont icon-zitixiahuaxian" data-name="underline">
					<text>下划线</text>
				</view>
				<view :class="formats.strike ? 'ql-active' : ''" class="iconfont icon-zitishanchuxian" data-name="strike">
					<text>删除线</text>
				</view>
				<!-- #ifndef MP-BAIDU -->
				<view :class="formats.align === 'left' ? 'ql-active' : ''" class="iconfont icon-zuoduiqi" data-name="align"
					data-value="left">
					<text>左对齐</text>
				</view>
				<!-- #endif -->
				<view :class="formats.align === 'center' ? 'ql-active' : ''" class="iconfont icon-juzhongduiqi"
					data-name="align" data-value="center">
					<text>居中对齐</text>
				</view>
				<view :class="formats.align === 'right' ? 'ql-active' : ''" class="iconfont icon-youduiqi" data-name="align"
					data-value="right">
					<text>右对齐</text>
				</view>
				<view :class="formats.align === 'justify' ? 'ql-active' : ''" class="iconfont icon-zuoyouduiqi"
					data-name="align" data-value="justify">
					<text>两端对齐</text>
				</view>
				<!-- #ifndef MP-BAIDU -->
				<view :class="formats.lineHeight ? 'ql-active' : ''" class="iconfont icon-line-height" data-name="lineHeight"
					data-value="2">
					<text>设置行高</text>
				</view>
				<view :class="formats.letterSpacing ? 'ql-active' : ''" class="iconfont icon-Character-Spacing"
					data-name="letterSpacing" data-value="2em">
					<text>设置字间距</text>
				</view>
				<view :class="formats.marginTop ? 'ql-active' : ''" class="iconfont icon-722bianjiqi_duanqianju"
					data-name="marginTop" data-value="20px">
					<text>设置段前距</text>
				</view>
				<view :class="formats.marginBottom ? 'ql-active' : ''" class="iconfont icon-723bianjiqi_duanhouju"
					data-name="marginBottom" data-value="20px">
					<text>设置段后距</text>
				</view>
				<!-- #endif -->

				<view class="iconfont icon-clearedformat" @tap="removeFormat">
					<text>清除格式</text>
				</view>

				<!-- #ifndef MP-BAIDU -->
				<view :class="formats.fontFamily ? 'ql-active' : ''" class="iconfont icon-font" data-name="fontFamily"
					data-value="Pacifico">
					<text>设置字体</text>
				</view>
				<view :class="formats.fontSize === '24px' ? 'ql-active' : ''" class="iconfont icon-fontsize"
					data-name="fontSize" data-value="24px">
					<text>设置字体大小</text>
				</view>
				<!-- #endif -->
				<view :class="formats.color === '#0000ff' ? 'ql-active' : ''" class="iconfont icon-text_color" data-name="color"
					data-value="#0000ff">
					<text>设置文字颜色</text>
				</view>
				<view :class="formats.backgroundColor === '#00ff00' ? 'ql-active' : ''" class="iconfont icon-fontbgcolor"
					data-name="backgroundColor" data-value="#00ff00">
					<text>设置背景颜色</text>
				</view>
				<view class="iconfont icon-date" @tap="insertDate">
					<text>插入日期</text>
				</view>
				<view class="iconfont icon--checklist" data-name="list" data-value="check">
					<text>复选框列表</text>
				</view>
				<view :class="formats.list === 'ordered' ? 'ql-active' : ''" class="iconfont icon-youxupailie" data-name="list"
					data-value="ordered">
					<text>有序列表</text>
				</view>
				<view :class="formats.list === 'bullet' ? 'ql-active' : ''" class="iconfont icon-wuxupailie" data-name="list"
					data-value="bullet">
					<text>无序列表</text>
				</view>

				<view class="iconfont icon-undo" @tap="undo">
					<text>撤销</text>
				</view>
				<view class="iconfont icon-redo" @tap="redo">
					<text>重做</text>
				</view>

				<view class="iconfont icon-outdent" data-name="indent" data-value="-1">
					<text>减少缩进</text>
				</view>
				<view class="iconfont icon-indent" data-name="indent" data-value="+1">
					<text>增加缩进</text>
				</view>
				<view class="iconfont icon-fengexian" @tap="insertDivider">
					<text>插入分隔线</text>
				</view>
				<view class="iconfont icon-charutupian" @tap="insertImage">
					<text>插入图片</text>
				</view>
				<view :class="formats.header === 1 ? 'ql-active' : ''" class="iconfont icon-format-header-1" data-name="header"
					:data-value="1">
					<text>标题 1</text>
				</view>
				<view :class="formats.script === 'sub' ? 'ql-active' : ''" class="iconfont icon-zitixiabiao" data-name="script"
					data-value="sub">
					<text>下标</text>
				</view>
				<view :class="formats.script === 'super' ? 'ql-active' : ''" class="iconfont icon-zitishangbiao"
					data-name="script" data-value="super">
					<text>上标</text>
				</view>

				<view class="iconfont icon-shanchu" @tap="clear">
					<text>清除内容</text>
				</view>

				<view :class="formats.direction === 'rtl' ? 'ql-active' : ''" class="iconfont icon-direction-rtl"
					data-name="direction" data-value="rtl">
					<text>文字方向从右到左</text>
				</view>
			</view>
		</view>
		<view class="title">
			<input v-model="title" placeholder="请输入吸引人的标题..." class="input-field title-input" />
		</view>
		<view class="editor-wrapper">
			<editor id="editor" class="ql-container" placeholder="开始输入..." show-img-size show-img-toolbar show-img-resize
				@statuschange="onStatusChange" :read-only="readOnly" @ready="onEditorReady">
			</editor>
		</view>
	</view>
</template>
<script>
import { useAccountStore } from '@/stores/account'
import { updateArticle, getArticleDetail } from "@/api/community.js"
import { uploadImage } from "@/api/commen.js"

export default {
	data() {
		return {
			readOnly: false,
			formats: {},
			title: '',
			content: '',
			postId: '',
			id: 0,
			userId: 0,
			likes: 0,
			collects: 0,
			categoryId: 0,
			editorCtx: null
		}
	},
	computed: {
		// 直接读取store状态
		currentAccount() {
			return useAccountStore().account
		}
	},
	async onLoad(options) {

		this.postId = options.id;
		// 获取文章详情
		const res = await getArticleDetail(this.postId);
		console.log(res);
		uni.showLoading({
			title: '加载中...',
			mask: true
		});
		try {
			if (res.code === 200) {
				this.title = res.data.title;
				this.content = res.data.content;
				this.id = res.data.id;
				this.likes = res.data.likes;
				this.collects = res.data.collects;
				this.categoryId = res.data.categoryId;
				this.userId = res.data.userId;

				// 等待编辑器初始化完成后设置内容
				this.waitForEditorReady().then(() => {
					this.setEditorContent(this.content);
				});
			} else {
				uni.showToast({
					title: '获取文章详情失败',
					icon: 'none'
				});
			}
		} catch (error) {
			uni.showToast({
				title: error.msg,
				icon: 'none'
			});
		} finally {
			uni.hideLoading();
		}

	},
	methods: {
		// 等待编辑器准备就绪
		waitForEditorReady() {
			return new Promise((resolve) => {
				const checkEditor = () => {
					if (this.editorCtx) {
						resolve();
					} else {
						setTimeout(checkEditor, 100);
					}
				};
				checkEditor();
			});
		},

		// 设置编辑器内容
		setEditorContent(html) {
			if (this.editorCtx) {
				this.editorCtx.setContents({
					html: html,
					success: () => {
						console.log('编辑器内容设置成功');
					},
					fail: (err) => {
						console.error('编辑器内容设置失败:', err);
					}
				});
			} else {
				console.error('编辑器上下文未初始化');
			}
		},

		// 切换编辑器的只读状态
		readOnlyChange() {
			this.readOnly = !this.readOnly
		},
		// 编辑器准备就绪时的回调函数，初始化编辑器上下文
		onEditorReady() {
			// #ifdef MP-BAIDU
			this.editorCtx = requireDynamicLib('editorLib').createEditorContext('editor');
			// #endif

			// #ifdef APP-PLUS || MP-WEIXIN || H5
			uni.createSelectorQuery().select('#editor').context((res) => {
				this.editorCtx = res.context;

				// 编辑器初始化完成后，如果已有内容则设置内容
				if (this.content) {
					this.setEditorContent(this.content);
				}
			}).exec()
			// #endif
		},
		// 执行撤销操作
		undo() {
			this.editorCtx.undo()
		},
		// 执行重做操作
		redo() {
			this.editorCtx.redo()
		},
		// 设置文本格式，如加粗、斜体等
		format(e) {
			let {
				name,
				value
			} = e.target.dataset
			if (!name) return
			// console.log('format', name, value)
			this.editorCtx.format(name, value)
		},
		// 监听编辑器状态变化，更新当前格式状态
		onStatusChange(e) {
			const formats = e.detail
			this.formats = formats
		},
		// 在编辑器中插入分隔线
		insertDivider() {
			this.editorCtx.insertDivider({
				success: function () {
					console.log('insert divider success')
				}
			})
		},
		// 清空编辑器内容，会弹出确认框
		clear() {
			uni.showModal({
				title: '清空编辑器',
				content: '确定清空编辑器全部内容？',
				success: res => {
					if (res.confirm) {
						this.editorCtx.clear({
							success: function (res) {
								console.log("clear success")
							}
						})
					}
				}
			})
		},
		// 清除文本格式
		removeFormat() {
			this.editorCtx.removeFormat()
		},
		// 在编辑器中插入当前日期
		insertDate() {
			const date = new Date()
			const formatDate = `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`
			this.editorCtx.insertText({
				text: formatDate
			})
		},
		// 选择并插入图片到编辑器
		async insertImage() {
			uni.chooseImage({
				count: 1,
				success: async (res) => {
					console.log('选择的图片:', res)

					// 显示上传中提示
					uni.showLoading({
						title: '图片上传中...',
						mask: true
					})

					try {
						// 上传图片到服务器
						const uploadRes = await uploadImage(res.tempFiles[0])
						console.log('上传结果:', uploadRes)

						if (uploadRes.code === 200) {
							// 使用服务器返回的URL插入图片
							this.editorCtx.insertImage({
								src: uploadRes.url, // 注意这里使用 uploadRes.data 而不是 uploadRes.url
								alt: '图像',
								success: () => {
									console.log('图片插入成功')
									uni.hideLoading()
									uni.showToast({
										title: '图片上传成功',
										icon: 'success'
									})
								},
								fail: (err) => {
									console.error('图片插入失败:', err)
									uni.hideLoading()
									uni.showToast({
										title: '图片插入失败',
										icon: 'none'
									})
								}
							})
						} else {
							throw new Error(uploadRes.msg || '上传失败')
						}
					} catch (error) {
						console.error('上传图片失败:', error)
						uni.hideLoading()
						uni.showToast({
							title: error.message || '图片上传失败',
							icon: 'none'
						})
					}
				},
				fail: (err) => {
					console.error('选择图片失败:', err)
					uni.showToast({
						title: '选择图片失败',
						icon: 'none'
					})
				}
			})
		},
		// 提交文章内容，获取编辑器内容并返回上一页
		async handleSubmit() {
			// 获取编译器的内容
			this.editorCtx.getContents({
				success: async res => {
					console.log('提交内容:', res.html)
					this.content = res.html

					const data = {
						id: this.id,
						postId: this.postId,
						userId: this.userId,
						likes: this.likes,
						collects: this.collects,
						categoryId: this.categoryId,
						title: this.title,
						content: this.content
					};
					console.log(data)
					console.log(typeof data.content)
					// 发送请求
					const resApi = await updateArticle(data);
					if (resApi.code === 200) {
						uni.showToast({
							title: '修改成功',
							icon: 'success'
						});
						setTimeout(() => {
							uni.navigateTo({
								url: '/pages/mine/community'
							});
						}, 1500);
					} else {
						uni.showToast({
							title: '修改失败，请重写再试',
							icon: 'none'
						});
					}
				}
			})
		}
	}
}
</script>
<style scoped>
@import "font/editor-icon.css";

/* 删除原有样式，替换为以下内容 */
.page-body {
	height: calc(100vh - var(--window-top) - var(--status-bar-height));
	background: #f5f7fa;
}

.wrapper {
	height: auto;
	display: flex;
	flex-direction: column;
}

.toolbar {
	background: #fff;
	padding: 12px 16px;
	box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
	border-radius: 8px 8px 0 0;
	display: grid;
	grid-template-columns: repeat(auto-fill, 40px);
	gap: 20px;
	max-height: 140px;
	overflow-y: auto;
	margin: 16px 16px 0;
}

.iconfont {
	display: flex;
	align-items: center;
	justify-content: center;
	width: 50px;
	height: 60px;
	border-radius: 8px;
	transition: all 0.2s;
	color: #606266;
	background: #f5f7fa;
	font-size: 20px;
	/* 新增样式，确保文字能正常显示 */
	flex-direction: column;
}

.iconfont text {
	font-size: 4px;
	margin-top: 2px;
}

.iconfont:hover {
	background: #409eff;
	color: #fff;
	transform: scale(1.1);
}

.title {
	background: #fff;
	margin: 16px;
	margin-bottom: 0;
	padding: 12px;
	border-radius: 8px 8px 0 0;
	border-bottom: 1px solid #cccccc;
}

.input-field {
	padding: 14rpx;
	font-size: 20px;
	border-radius: 8rpx;
	transition: all 0.2s;

}

.input-field:focus {
	border-color: #07c160;
	font-size: 32rpx;
	font-weight: 500;
}

.ql-active {
	background: #409eff !important;
	color: #fff !important;
}

.editor-wrapper {
	flex: 1;
	background: #fff;
	margin: 0 16px 16px;
	border-radius: 0 0 8px 8px;
}

.ql-container {
	padding: 20px;
	min-height: 60vh;
	font-size: 16px;
	line-height: 1.8;
	color: #303133;
	/* border: 1px solid #ebeef5; */
}

/* 添加底部提交按钮 */
.submit-footer {
	position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	background: #fff;
	padding: 12px 16px;
	box-shadow: 0 -4px 12px rgba(0, 0, 0, 0.05);
	display: flex;
	justify-content: flex-end;
	z-index: 9999;
}

.submit-btn {
	background: #409eff;
	color: #fff;
	padding: 10px 24px;
	border-radius: 6px;
	font-size: 14px;
	transition: all 0.2s;
}

.submit-btn:active {
	opacity: 0.8;
	transform: scale(0.98);
}
</style>