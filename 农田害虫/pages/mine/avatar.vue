<!-- pages/image-cropper/index.vue -->
<template>
  <view class="cropper-page">
    <view class="canvas-wrapper">
      <canvas 
        canvas-id="mainCanvas"
        :style="{ width: canvasWidth + 'px', height: canvasHeight + 'px' }"
        @touchstart="handleTouchStart"
        @touchmove="handleTouchMove"
        @touchend="handleTouchEnd"
      ></canvas>
      <view 
        class="crop-mask"
        @touchstart="handleFrameTouchStart"
        @touchmove="handleFrameTouchMove"
      >
        <view 
          class="crop-frame"
          :style="{
            width: frameSize + 'px',
            height: frameSize + 'px',
            left: frameX + 'px',
            top: frameY + 'px'
          }"
        ></view>
      </view>
    </view>

    <view class="controls">
      <slider 
        :value="frameSize" 
        :min="minFrameSize" 
        :max="maxFrameSize" 
        @changing="handleSizeChange"
        activeColor="#4CD964"
        class="size-slider"
      />
      <button class="confirm-btn" @click="handleConfirm">完成裁剪</button>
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
      frameStartX: 0,  // 新增X轴起始点
      frameStartY: 0,
      isMovingFrame: false
    }
  },
  onLoad(options) {
    this.initScreenSize()
    this.canvasContext = uni.createCanvasContext('mainCanvas', this)
    if (options.imgPath) {
      this.initCanvas(decodeURIComponent(options.imgPath))
    }
  },
  methods: {
    initScreenSize() {
      const systemInfo = uni.getSystemInfoSync()
      this.canvasWidth = systemInfo.windowWidth
      this.canvasHeight = systemInfo.windowHeight - 100
      this.maxFrameSize = this.canvasWidth  // 最大宽度等于屏幕宽度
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

      this.frameSize = Math.min(this.maxFrameSize, this.canvasWidth * 0.8)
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

    async handleConfirm() {
      try {
        const res = await new Promise((resolve, reject) => {
          uni.canvasToTempFilePath({
            canvasId: 'mainCanvas',
            x: this.frameX - this.offsetX,
            y: this.frameY - this.offsetY,
            width: this.frameSize,
            height: this.frameSize,
            destWidth: 800,
            destHeight: 800,
            fileType: 'png',
            quality: 0.9,
            success: resolve,
            fail: reject
          }, this)
        })

        uni.$emit('avatarCropped', res.tempFilePath)
        uni.navigateBack()
      } catch (error) {
        uni.showToast({ title: '裁剪失败', icon: 'none' })
      }
    },

    getImageInfo(path) {
      return new Promise(resolve => {
        uni.getImageInfo({ src: path, success: resolve })
      })
    }
  }
}
</script>

<style scoped>
	*{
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
  box-shadow: 0 0 15px rgba(255,255,255,0.5);
  pointer-events: auto; /* 启用触摸事件 */
}

.controls {
  position: fixed;
  bottom: 20px;
  left: 0;
  right: 0;
  padding: 0 20px;
}

.size-slider {
  margin: 10px 0;
}

.confirm-btn {
  background: #4CD964;
  color: white;
  border-radius: 25px;
  height: 50px;
  line-height: 50px;
}
</style>