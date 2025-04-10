<!-- pages/image-cropper/index.vue -->
<template>
  <view class="cropper-page">
    <view class="canvas-wrapper">
      <canvas canvas-id="mainCanvas" :style="{ width: canvasWidth + 'px', height: canvasHeight + 'px' }"
        @touchstart="handleTouchStart" @touchmove="handleTouchMove" @touchend="handleTouchEnd"></canvas>
      <view class="crop-mask" @touchstart="handleFrameTouchStart" @touchmove="handleFrameTouchMove">
        <view class="crop-frame" :style="{
          width: frameSize + 'px',
          height: frameSize + 'px',
          left: frameX + 'px',
          top: frameY + 'px'
        }"></view>
      </view>

      <!-- 添加临时Canvas用于裁剪，设置为不可见 -->
      <canvas canvas-id="tempCanvas"
        :style="{ width: frameSize + 'px', height: frameSize + 'px', position: 'absolute', opacity: 0 }"></canvas>

      <!-- 添加引导提示 -->
      <view class="guide-tip" v-if="showGuide">
        <text>拖动图片调整位置，拖动框调整区域</text>
      </view>
    </view>

    <view class="controls">
      <view class="slider-container">
        <text class="slider-label">调整大小</text>
        <slider :value="frameSize" :min="minFrameSize" :max="maxFrameSize" @changing="handleSizeChange"
          activeColor="#4CD964" class="size-slider" />
      </view>
      <button class="confirm-btn" @click="handleConfirm" :disabled="isProcessing">
        {{ isProcessing ? '处理中...' : '完成裁剪' }}
      </button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      sourcePath: '',
      canvasWidth: 375,
      canvasHeight: 375,
      frameSize: 200,
      frameX: 0,
      frameY: 0,
      imageRatio: 1,
      scale: 1,
      offsetX: 0,
      offsetY: 0,
      imageWidth: 0,
      imageHeight: 0,
      minFrameSize: 100,
      maxFrameSize: 375,
      frameStartX: 0,
      frameStartY: 0,
      isMovingFrame: false,
      showGuide: true, // 显示引导提示
      isProcessing: false // 处理状态标记
    }
  },
  onLoad(options) {
    this.initScreenSize()
    this.canvasContext = uni.createCanvasContext('mainCanvas', this)
    this.tempCanvasContext = uni.createCanvasContext('tempCanvas', this)

    if (options.imgPath) {
      // 显示加载提示
      uni.showLoading({
        title: '加载图片...'
      })
      this.initCanvas(decodeURIComponent(options.imgPath))
        .then(() => {
          uni.hideLoading()
          // 3秒后隐藏引导
          setTimeout(() => {
            this.showGuide = false
          }, 3000)
        })
        .catch(error => {
          uni.hideLoading()
          uni.showToast({
            title: '图片加载失败',
            icon: 'none'
          })
          console.error('图片加载失败:', error)
        })
    }
  },
  methods: {
    initScreenSize() {
      const systemInfo = uni.getSystemInfoSync()
      this.canvasWidth = systemInfo.windowWidth
      this.canvasHeight = systemInfo.windowHeight - 100
      this.maxFrameSize = Math.min(this.canvasWidth, this.canvasHeight * 0.7) // 限制最大框大小
    },

    async initCanvas(imgPath) {
      this.sourcePath = imgPath
      const { width, height } = await this.getImageInfo(imgPath)
      this.imageWidth = width
      this.imageHeight = height
      this.imageRatio = width / height

      const viewportRatio = this.canvasWidth / this.canvasHeight
      this.scale = this.imageRatio > viewportRatio ?
        this.canvasWidth / width :
        this.canvasHeight / height

      this.offsetX = (this.canvasWidth - width * this.scale) / 2
      this.offsetY = (this.canvasHeight - height * this.scale) / 2

      // 优化初始框大小：在确保不超出图像的情况下，取合适的框大小
      const scaledImgWidth = width * this.scale
      const scaledImgHeight = height * this.scale
      this.frameSize = Math.min(
        this.maxFrameSize,
        scaledImgWidth * 0.8,
        scaledImgHeight * 0.8
      )

      this.frameX = (this.canvasWidth - this.frameSize) / 2
      this.frameY = (this.canvasHeight - this.frameSize) / 2

      this.drawImage()
    },

    drawImage() {
      this.canvasContext.clearRect(0, 0, this.canvasWidth, this.canvasHeight)
      this.canvasContext.save()
      this.canvasContext.translate(this.offsetX, this.offsetY)
      this.canvasContext.scale(this.scale, this.scale)
      this.canvasContext.drawImage(
        this.sourcePath,
        0, 0,
        this.imageWidth,
        this.imageHeight
      )
      this.canvasContext.restore()
      this.canvasContext.draw()
    },

    handleTouchStart(e) {
      if (this.isMovingFrame) return
      const touch = e.touches[0]
      this.touchStartX = touch.clientX
      this.touchStartY = touch.clientY
    },

    handleTouchMove(e) {
      if (this.isMovingFrame) return
      const touch = e.touches[0]
      const deltaX = touch.clientX - this.touchStartX
      const deltaY = touch.clientY - this.touchStartY

      const scaledWidth = this.imageWidth * this.scale
      const scaledHeight = this.imageHeight * this.scale
      const maxOffsetX = Math.max(0, (scaledWidth - this.canvasWidth) / 2)
      const maxOffsetY = Math.max(0, (scaledHeight - this.canvasHeight) / 2)

      this.offsetX = Math.max(-maxOffsetX, Math.min(maxOffsetX, this.offsetX + deltaX))
      this.offsetY = Math.max(-maxOffsetY, Math.min(maxOffsetY, this.offsetY + deltaY))

      this.touchStartX = touch.clientX
      this.touchStartY = touch.clientY
      this.drawImage()
    },

    // 修改后的框体触摸处理
    handleFrameTouchStart(e) {
      this.isMovingFrame = true
      const touch = e.touches[0]
      this.frameStartX = touch.clientX
      this.frameStartY = touch.clientY
    },

    handleFrameTouchMove(e) {
      if (!this.isMovingFrame) return
      const touch = e.touches[0]
      const deltaX = touch.clientX - this.frameStartX
      const deltaY = touch.clientY - this.frameStartY

      // 计算新位置并限制边界
      const newX = Math.max(0, Math.min(
        this.canvasWidth - this.frameSize,
        this.frameX + deltaX
      ))

      const newY = Math.max(0, Math.min(
        this.canvasHeight - this.frameSize,
        this.frameY + deltaY
      ))

      this.frameX = newX
      this.frameY = newY

      this.frameStartX = touch.clientX
      this.frameStartY = touch.clientY
    },

    // 修改后的尺寸调整方法
    handleSizeChange(e) {
      const oldCenterX = this.frameX + this.frameSize / 2
      this.frameSize = Math.min(e.detail.value, this.canvasWidth)

      // 保持中心点不变的X轴计算
      this.frameX = oldCenterX - this.frameSize / 2
      this.frameX = Math.max(0, Math.min(
        this.canvasWidth - this.frameSize,
        this.frameX
      ))
    },

    handleTouchEnd() {
      this.isMovingFrame = false
    },

    async handleConfirm() {
      if (this.isProcessing) return

      this.isProcessing = true
      uni.showLoading({
        title: '处理中...'
      })

      try {
        // 计算裁剪区域相对于实际图像的坐标
        const imgLeft = this.offsetX
        const imgTop = this.offsetY
        const imgWidth = this.imageWidth * this.scale
        const imgHeight = this.imageHeight * this.scale

        // 计算裁剪区域在原图上的比例位置
        const frameRelativeX = (this.frameX - imgLeft) / imgWidth
        const frameRelativeY = (this.frameY - imgTop) / imgHeight
        const frameRelativeWidth = this.frameSize / imgWidth
        const frameRelativeHeight = this.frameSize / imgHeight

        // 计算在原图上的实际像素位置
        const srcX = Math.max(0, Math.floor(frameRelativeX * this.imageWidth))
        const srcY = Math.max(0, Math.floor(frameRelativeY * this.imageHeight))
        const srcWidth = Math.min(
          Math.floor(frameRelativeWidth * this.imageWidth),
          this.imageWidth - srcX
        )
        const srcHeight = Math.min(
          Math.floor(frameRelativeHeight * this.imageHeight),
          this.imageHeight - srcY
        )

        console.log('裁剪参数:', {
          图像位置: { x: imgLeft, y: imgTop, w: imgWidth, h: imgHeight },
          框位置: { x: this.frameX, y: this.frameY, size: this.frameSize },
          原图裁剪: { x: srcX, y: srcY, w: srcWidth, h: srcHeight }
        })

        // 在临时画布上绘制裁剪区域
        this.tempCanvasContext.clearRect(0, 0, this.frameSize, this.frameSize)
        this.tempCanvasContext.drawImage(
          this.sourcePath,
          srcX, srcY, srcWidth, srcHeight,
          0, 0, this.frameSize, this.frameSize
        )

        // 等待绘制完成
        await new Promise(resolve => {
          this.tempCanvasContext.draw(false, resolve)
        })

        // 延迟一小段时间确保绘制完全完成
        await new Promise(resolve => setTimeout(resolve, 100))

        // 导出裁剪后的图片
        const res = await new Promise((resolve, reject) => {
          uni.canvasToTempFilePath({
            canvasId: 'tempCanvas',
            destWidth: 300,
            destHeight: 300,
            fileType: 'png',
            quality: 1.0,
            success: resolve,
            fail: reject
          }, this)
        })

        uni.hideLoading()
        
        // 确保只触发一次事件，并立即返回
        if (res.tempFilePath) {
          uni.$emit('avatarCropped', res.tempFilePath)
          
          // 设置标记避免重复触发
          const timestamp = Date.now();
          uni.setStorageSync('avatar_crop_timestamp', timestamp);
          
          // 延迟返回，确保事件处理完成
          setTimeout(() => {
            uni.navigateBack();
          }, 100);
        } else {
          throw new Error('生成图片失败');
        }
      } catch (error) {
        uni.hideLoading()
        console.error('裁剪失败:', error)
        uni.showToast({
          title: '裁剪失败，请重试',
          icon: 'none'
        })
        this.isProcessing = false
      }
    },

    getImageInfo(path) {
      return new Promise((resolve, reject) => {
        uni.getImageInfo({
          src: path,
          success: resolve,
          fail: reject
        })
      })
    }
  }
}
</script>

<style scoped>
* {
  box-sizing: border-box;
}

.cropper-page {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: #000;
}

.canvas-wrapper {
  position: relative;
  width: 100%;
  height: 100vh;
}

.crop-mask {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}

.crop-frame {
  position: absolute;
  border: 2px solid #fff;
  box-shadow: 0 0 15px rgba(255, 255, 255, 0.5);
  pointer-events: auto;
}

.guide-tip {
  position: absolute;
  top: 20px;
  left: 0;
  right: 0;
  text-align: center;
  color: #fff;
  background-color: rgba(0, 0, 0, 0.6);
  padding: 10px;
  font-size: 14px;
  border-radius: 20px;
  margin: 0 50px;
}

.controls {
  position: fixed;
  bottom: 20px;
  left: 0;
  right: 0;
  padding: 0 20px;
}

.slider-container {
  margin-bottom: 10px;
  display: flex;
  align-items: center;
}

.slider-label {
  color: white;
  width: 80px;
  font-size: 14px;
}

.size-slider {
  flex: 1;
}

.confirm-btn {
  background: #4CD964;
  color: white;
  border-radius: 25px;
  height: 50px;
  line-height: 50px;
}

.confirm-btn[disabled] {
  background: #8ada9a;
  color: rgba(255, 255, 255, 0.8);
}
</style>