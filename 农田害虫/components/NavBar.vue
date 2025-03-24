<!-- components/NavBar.vue -->
<template>
  <view class="navbar" :style="{ height: navBarHeight + 'px', paddingTop: statusBarHeight + 'px' }">
    <text>{{ navTitle }}</text>
  </view>
</template>

<script>
export default {
  props: {
    navTitle: {
      type: String,
      default: '默认标题'
    }
  },
  data() {
    return {
      statusBarHeight: 0, // 状态栏高度
      navBarHeight: 40    // 导航栏总高度
    };
  },
  mounted() {
    // 获取设备信息
    const systemInfo = uni.getSystemInfoSync();
    this.statusBarHeight = systemInfo.statusBarHeight;
  },
  methods: {
    // 可以在这里添加其他与导航栏计算相关的函数
  }
};
</script>

<style lang="less" scoped>
.navbar {
  background-color: #4caf50;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0; /* 防止导航栏被压缩 */
}
</style>