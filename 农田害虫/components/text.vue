<!-- components/typewriter-effect.vue -->
<template>
  <view class="typewriter-container">
    <view 
      v-for="(char, index) in textChars" 
      :key="index"
      class="char"
      :style="getCharStyle(index)"
      :class="{ 'visible': shouldShow(index) }"
    >
      {{ char }}
    </view>
  </view>
</template>

<script>
export default {
  name: 'TypewriterEffect',
  props: {
    // 需要显示的文本内容
    text: {
      type: String,
      default: ''
    },
    // 每个字符出现的时间间隔（毫秒）
    interval: {
      type: Number,
      default: 200
    },
    // 动画类型：fade（淡入）、slide（下滑）、typing（打字机）
    animationType: {
      type: String,
      default: 'fade',
      validator: val => ['fade', 'slide', 'typing'].includes(val)
    },
    // 是否自动开始动画
    autoStart: {
      type: Boolean,
      default: true
    },
    // 动画持续时间（毫秒）
    duration: {
      type: Number,
      default: 1200
    }
  },
  data() {
    return {
      visibleCount: 0,
      isStarted: false
    }
  },
  computed: {
    textChars() {
      return this.text.split('')
    }
  },
  mounted() {
    if (this.autoStart) {
      this.startAnimation()
    }
  },
  beforeDestroy() {
    this.clearTimer()
  },
  methods: {
    startAnimation() {
      if (this.isStarted) return
      this.isStarted = true
      
      let count = 0
      const total = this.textChars.length
      
      this.timer = setInterval(() => {
        if (count < total) {
          this.visibleCount++
          count++
        } else {
          this.clearTimer()
          this.$emit('animation-end')
        }
      }, this.interval)
    },
    
    resetAnimation() {
      this.clearTimer()
      this.visibleCount = 0
      this.isStarted = false
    },
    
    clearTimer() {
      if (this.timer) {
        clearInterval(this.timer)
        this.timer = null
      }
    },
    
    shouldShow(index) {
      return index < this.visibleCount
    },
    
    getCharStyle(index) {
      const styles = {
        transition: `all ${this.duration}ms cubic-bezier(0.25, 0.46, 0.45, 0.94)`,
        display: 'inline-block',
        willChange: 'transform, opacity'
      }
      
      switch(this.animationType) {
        case 'fade':
          styles.opacity = this.shouldShow(index) ? 1 : 0
          break
          
        case 'slide':
          styles.transform = this.shouldShow(index) 
            ? 'translateY(0)' 
            : 'translateY(30px)'
          styles.opacity = this.shouldShow(index) ? 1 : 0
          break
          
        case 'typing':
          styles.opacity = this.shouldShow(index) ? 1 : 0
          styles.width = this.shouldShow(index) ? 'auto' : '0'
          styles.overflow = 'hidden'
          break
      }
      
      // 添加跨平台兼容
      /* #ifdef MP-WEIXIN */
      styles.transition += ', width 300ms ease'
      /* #endif */
      
      return styles
    }
  }
}
</script>

<style scoped>
.typewriter-container {
  display: inline-block;
  line-height: 1.5;
}

.char {
  vertical-align: top;
}

/* 处理微信小程序的过渡限制 */
/* #ifdef MP-WEIXIN */
.char {
  transition-property: opacity, transform, width;
  transition-timing-function: ease;
}
/* #endif */
</style>