<template>
	<view class="back">
		<view class="back_on">
			<view class="login">
				<button  @click="ToLogin">登录</button>
				<button  @click="ToRegist">注册</button>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
			    
			}
		},
		onLoad() {

		},
		methods: {
		        ToLogin() {
		            uni.navigateTo({
		                url: '/pages/login/login'
		            });
		        },
				ToRegist() {
				    uni.navigateTo({
				        url: '/pages/login/regist'
				    });
				}
		    }
	}
</script>

<style lange="less" scoped>
	.back {
		width:100vw;
		height: 100vh;
		background: url(@/static/video.gif);
		/* background: url(../static/1.png); */
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center;
	}
	.back_on {
		width: 100vw;
		height: 100vh;
		background-color: rgba(0,0,0,.3);
	}
	.login{
		position: absolute;
		bottom: 15%;
		display: flex;
		justify-content: center;
		width: 100vw;
	}
	.login button{
		width: 40%;
		background-color: #fff;
		opacity: 0.8;
	};
</style>
