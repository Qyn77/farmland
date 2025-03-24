<template>
    <view class="add-live-device-page">
        <view class="content">
            <text>添加直播设备相关内容</text>
            <!-- 这里可以添加输入设备信息的表单，例如设备名称、IP 地址等 -->
            <form>
                <label for="deviceName">设备名称:</label>
                <input type="text" id="deviceName" placeholder="输入设备名称">
                <label for="ipAddress">IP 地址:</label>
                <input type="text" id="ipAddress" placeholder="输入 IP 地址">
                <button type="submit">提交</button>
            </form>
        </view>
    </view>
</template>

<script>
// 引入导航栏组件，假设路径正确
import NavBar from '@/components/NavBar.vue';

export default {
    components: {
        NavBar
    }
};
</script>

<style scoped lang="less">
.add-live-device-page {
    padding: 20px;
    background-color: #f4f4f4;
    font-family: Arial, sans-serif;
	height: 88vh;
	position: relative;
}

.content {
	width: 80%;
	position: absolute;
	left:50%;
	top:50%;
	transform: translate(-50%,-50%);
    background-color: #fff;
    border-radius: 10px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    padding: 20px;
}

form {
    margin-top: 20px;
}

label {
    display: block;
    margin-top: 10px;
}

input {
    padding: 10px;
    margin-top: 5px;
    margin-bottom: 15px;
    border: 1px solid #ccc;
    border-radius: 5px;
}

button[type="submit"] {
    padding: 10px 20px;
    background-color: #4caf50;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    transition: background-color 0.3s ease;

    &:hover {
        background-color: #388e3c;
    }
}
</style>