<template>
	<scroll-view scroll-y class="forecast-container">
		<!-- 顶部导航栏 -->
		<view class="top-navbar">
			<view class="date-info">
				<text class="date">{{ currentDate }}</text>
				<view class="season-selector">
					<picker mode="selector" :range="seasons" @change="onSeasonChange">
						<view class="season-picker">
							<text>{{ currentSeason }}</text>
							<uni-icons type="down" size="14" color="#666"></uni-icons>
						</view>
					</picker>
				</view>
			</view>
			<view class="weather-info">
				<view class="location-info" @click="refreshLocation">
					<uni-icons type="location" size="16" color="#fff"></uni-icons>
					<text>{{ location }}</text>
				</view>
				<view class="weather-icon">
					<image :src="weatherIconUrl" mode="aspectFit"></image>
				</view>
				<view class="weather-detail">
					<text class="temperature">{{ weather.temperature }}°C</text>
					<text class="desc">{{ weather.weatherDesc }}</text>
					<text class="extra">湿度: {{ weather.humidity }}%</text>
				</view>
			</view>
		</view>

		<!-- 中间内容区 -->
		<view class="content-section">
			<view class="section-header">
				<text class="title">害虫预警</text>
				<text class="subtitle">基于当前{{ currentDate }} | {{ currentSeason }} | {{ location }} | {{ weather.weatherDesc
				}}</text>
			</view>

			<!-- 预警列表 -->
			<view class="pest-warning-list">
				<view class="pest-item" v-for="(item, index) in pestWarningList" :key="index" @longpress="showPestDetail(item)">
					<view class="pest-icon">
						<image :src="item.iconUrl" mode="aspectFit"></image>
					</view>
					<view class="pest-info">
						<text class="pest-name">{{ item.name }}</text>
						<view class="pest-risk" :class="getRiskClass(item.riskLevel)">
							<uni-icons :type="getRiskIcon(item.riskLevel)" size="16"
								:color="getRiskColor(item.riskLevel)"></uni-icons>
							<text :style="{ color: getRiskColor(item.riskLevel) }">{{ getRiskText(item.riskLevel) }}</text>
						</view>
					</view>
					<view class="pest-prevention">
						<text>{{ item.prevention }}</text>
					</view>
				</view>
			</view>

			<!-- 数据来源说明 -->
			<view class="data-source">
				<text>数据来源: 农业害虫预警系统 + {{ location }}气象数据</text>
			</view>

			<!-- 底部占位区，确保内容不会被底部操作栏遮挡 -->
			<view style="height: 100px;"></view>
		</view>

		<!-- 害虫详情弹窗 -->
		<uni-popup ref="pestDetailPopup" type="center">
			<view class="pest-detail-popup" v-if="selectedPest">
				<view class="popup-header">
					<text>{{ selectedPest.name }} - 防治详情</text>
					<uni-icons type="closeempty" size="20" @click="hidePestDetail"></uni-icons>
				</view>
				<view class="pest-detail-content">
					<view class="detail-item">
						<text class="detail-label">主要危害：</text>
						<text class="detail-value">{{ selectedPest.harmDetail }}</text>
					</view>
					<view class="detail-item">
						<text class="detail-label">防治措施：</text>
						<text class="detail-value">{{ selectedPest.preventionDetail }}</text>
					</view>
					<view class="detail-item">
						<text class="detail-label">适用农药：</text>
						<text class="detail-value">{{ selectedPest.pesticides.join('、') }}</text>
					</view>
				</view>
			</view>
		</uni-popup>

		<!-- 底部操作区 -->
		<view class="bottom-actions">
			<button class="action-btn refresh-btn" @click="refreshData">
				<uni-icons type="refresh" size="18" color="#fff"></uni-icons>
				<text>刷新数据</text>
			</button>
			<button class="action-btn guide-btn" @click="navigateToGuide">
				<uni-icons type="info" size="18" color="#fff"></uni-icons>
				<text>防治指南</text>
			</button>
		</view>
	</scroll-view>
</template>

<script>
export default {
	data() {
		return {
			// 日期和季节
			currentDate: '',
			currentSeason: '',
			seasons: ['春季', '夏季', '秋季', '冬季'],

			// 位置信息
			location: '获取中...',
			latitude: 0,
			longitude: 0,

			// 常用城市列表
			commonCities: ['北京市', '上海市', '广州市', '深圳市', '成都市', '杭州市', '南京市', '武汉市', '西安市', '重庆市'],
			showCityPicker: false,

			// 天气数据
			weather: {
				temperature: 25,
				humidity: 65,
				weatherDesc: '晴',
				precipitation: 0
			},
			weatherIconUrl: '/static/1.png',

			// 害虫预警列表
			pestWarningList: [],

			// 弹窗数据
			selectedPest: null,

			// 预设害虫数据库
			pestDatabase: [
				{
					id: 1,
					name: '蚜虫',
					iconUrl: '/static/1.png',
					conditions: {
						seasons: ['春季', '夏季'],
						minTemp: 15,
						maxTemp: 30,
						minHumidity: 60
					},
					riskLevelRules: {
						high: { humidity: 75, temperature: 25 },
						medium: { humidity: 65, temperature: 20 }
					},
					prevention: '使用专用杀虫剂喷洒',
					harmDetail: '吸食植物汁液，导致叶片卷曲，严重影响作物生长',
					preventionDetail: '保持田间卫生，及时清除病残株，喷施呋虫胺、吡虫啉等药剂',
					pesticides: ['吡虫啉', '呋虫胺', '啶虫脒']
				},
				{
					id: 2,
					name: '稻飞虱',
					iconUrl: '/static/images/pests/leafhopper.png',
					conditions: {
						seasons: ['夏季', '秋季'],
						minTemp: 20,
						maxTemp: 35,
						minHumidity: 70
					},
					riskLevelRules: {
						high: { humidity: 80, temperature: 28 },
						medium: { humidity: 70, temperature: 25 }
					},
					prevention: '排水降湿+药物防治',
					harmDetail: '刺吸稻株汁液，导致植株发黄枯萎，传播病毒病',
					preventionDetail: '合理密植，科学灌溉，药剂防治可用噻嗪酮、吡蚜酮等',
					pesticides: ['噻嗪酮', '吡蚜酮', '烯啶虫胺']
				},
				{
					id: 3,
					name: '粘虫',
					iconUrl: '/static/images/pests/armyworm.png',
					conditions: {
						seasons: ['夏季', '秋季'],
						minTemp: 18,
						maxTemp: 32,
						minHumidity: 60
					},
					riskLevelRules: {
						high: { humidity: 70, temperature: 26 },
						medium: { humidity: 65, temperature: 22 }
					},
					prevention: '灯光诱杀+农药喷洒',
					harmDetail: '幼虫食害叶片，造成缺刻或孔洞，大发生时可将作物吃光',
					preventionDetail: '设置黑光灯诱杀成虫，发生初期喷施氯虫苯甲酰胺、甲维盐等药剂',
					pesticides: ['氯虫苯甲酰胺', '甲维盐', '茚虫威']
				},
				{
					id: 4,
					name: '红蜘蛛',
					iconUrl: '/static/images/pests/spider_mite.png',
					conditions: {
						seasons: ['春季', '夏季', '秋季'],
						minTemp: 20,
						maxTemp: 40,
						minHumidity: 30,
						maxHumidity: 60
					},
					riskLevelRules: {
						high: { humidity: 40, temperature: 30 },
						medium: { humidity: 50, temperature: 25 }
					},
					prevention: '控制温湿度+喷药防治',
					harmDetail: '吸食植物表皮细胞，导致叶片失绿，出现黄白色斑点',
					preventionDetail: '保持适宜湿度，避免过于干燥，可喷施阿维菌素、螺虫乙酯等药剂',
					pesticides: ['阿维菌素', '螺虫乙酯', '哒螨灵']
				}
			]
		};
	},
	onLoad() {
		this.initPage();
	},
	methods: {
		// 初始化页面
		initPage() {
			this.getCurrentDate();
			this.detectSeason();
			this.getLocation();
		},

		// 获取当前日期
		getCurrentDate() {
			const date = new Date();
			const year = date.getFullYear();
			const month = date.getMonth() + 1;
			const day = date.getDate();
			this.currentDate = `${year}年${month}月${day}日`;
		},

		// 根据月份检测季节
		detectSeason() {
			const month = new Date().getMonth() + 1;
			if (month >= 3 && month <= 5) {
				this.currentSeason = '春季';
			} else if (month >= 6 && month <= 8) {
				this.currentSeason = '夏季';
			} else if (month >= 9 && month <= 11) {
				this.currentSeason = '秋季';
			} else {
				this.currentSeason = '冬季';
			}
		},

		// 获取位置信息
		getLocation() {
			uni.showLoading({
				title: '获取位置中...'
			});

			// 直接使用IP定位，不使用设备GPS，避免坐标系转换失败的问题
			this.getLocationByIP();
		},

		// 通过IP获取位置信息
		getLocationByIP() {
			// 使用多个API源以提高准确性
			this.tryMultipleLocationAPIs();
		},

		// 尝试多个位置API
		tryMultipleLocationAPIs() {
			uni.showLoading({
				title: '获取位置中...'
			});

			// 首先尝试使用高德地图API获取位置（更适合中国用户）
			uni.request({
				url: 'https://restapi.amap.com/v3/ip?key=e0aa38c6029bd7407d8cc45f3849f0af',
				method: 'GET',
				success: (res) => {
					if (res.data && res.data.status === '1' && res.data.city) {
						// 高德地图API成功
						this.location = res.data.city;
						console.log('高德地图获取位置成功:', this.location);
						this.getWeatherData();
						uni.hideLoading();
					} else {
						// 高德API失败，尝试ipapi.co
						this.fallbackToIpApi();
					}
				},
				fail: () => {
					// 高德API请求失败，尝试ipapi.co
					this.fallbackToIpApi();
				}
			});
		},

		// 备用位置API
		fallbackToIpApi() {
			uni.request({
				url: 'https://ipapi.co/json/',
				method: 'GET',
				success: (res) => {
					if (res.data && res.data.city) {
						this.location = res.data.city;
						console.log('ipapi.co获取位置成功:', this.location);
					} else {
						// 使用默认位置
						this.location = '北京市';
					}
					this.getWeatherData();
				},
				fail: () => {
					// 所有API都失败，使用默认位置
					this.location = '北京市';
					this.getWeatherData();
				},
				complete: () => {
					uni.hideLoading();
				}
			});
		},

		// 刷新位置
		refreshLocation() {
			this.tryMultipleLocationAPIs();
		},

		// 打开城市选择器
		openCityPicker() {
			this.showCityPicker = true;
		},

		// 选择城市
		selectCity(city) {
			this.location = city;
			this.showCityPicker = false;
			this.getWeatherData();
		},

		// 获取天气数据
		getWeatherData() {
			// 尝试使用和风天气API（对中国城市支持更好）
			uni.request({
				url: `https://devapi.qweather.com/v7/weather/now?key=8c12e2f377494829bbc9c835b667d34d&location=${encodeURIComponent(this.location)}`,
				method: 'GET',
				success: (res) => {
					console.log('和风天气API返回:', res.data);
					if (res.data && res.data.code === '200' && res.data.now) {
						const now = res.data.now;
						this.weather = {
							temperature: parseInt(now.temp),
							humidity: parseInt(now.humidity),
							weatherDesc: now.text,
							precipitation: parseFloat(now.precip) || 0
						};

						// 匹配天气图标
						this.weatherIconUrl = this.getWeatherIconFromCode(now.icon);

						// 生成害虫预警
						this.generatePestWarning();
					} else {
						// 如果和风天气API失败，尝试wttr.in
						this.tryWttrWeatherAPI();
					}
				},
				fail: () => {
					// 如果和风天气API请求失败，尝试wttr.in
					this.tryWttrWeatherAPI();
				}
			});
		},

		// 尝试wttr.in天气API
		tryWttrWeatherAPI() {
			uni.request({
				url: `https://wttr.in/${encodeURIComponent(this.location)}?format=j1`,
				method: 'GET',
				header: {
					'User-Agent': 'Mozilla/5.0'
				},
				success: (res) => {
					if (res.data && res.data.current_condition) {
						const weatherData = res.data.current_condition[0];
						this.weather = {
							temperature: parseInt(weatherData.temp_C),
							humidity: parseInt(weatherData.humidity),
							weatherDesc: weatherData.weatherDesc[0].value,
							precipitation: parseFloat(weatherData.precipMM) || 0
						};

						this.weatherIconUrl = this.getWeatherIcon(this.weather.weatherDesc);
						this.generatePestWarning();
					} else {
						// 如果wttr.in也失败，使用默认天气数据
						this.setDefaultWeather();
						this.generatePestWarning();
					}
				},
				fail: () => {
					// 所有API都失败，使用默认天气数据
					this.setDefaultWeather();
					this.generatePestWarning();

					uni.showToast({
						title: '获取天气数据失败',
						icon: 'none'
					});
				}
			});
		},

		// 从和风天气图标代码获取图标
		getWeatherIconFromCode(iconCode) {
			// 匹配和风天气图标代码
			const iconMap = {
				'100': '/static/images/weather/sunny.png', // 晴
				'101': '/static/images/weather/cloudy.png', // 多云
				'102': '/static/images/weather/cloudy.png', // 少云
				'103': '/static/images/weather/cloudy.png', // 晴间多云
				'104': '/static/images/weather/overcast.png', // 阴
				'300': '/static/images/weather/light_rain.png', // 阵雨
				'301': '/static/images/weather/light_rain.png', // 强阵雨
				'302': '/static/images/weather/light_rain.png', // 雷阵雨
				'303': '/static/images/weather/light_rain.png', // 强雷阵雨
				'304': '/static/images/weather/light_rain.png', // 雷阵雨伴有冰雹
				'305': '/static/images/weather/light_rain.png', // 小雨
				'306': '/static/images/weather/light_rain.png', // 中雨
				'307': '/static/images/weather/light_rain.png', // 大雨
				'308': '/static/images/weather/light_rain.png', // 极端降雨
				'309': '/static/images/weather/light_rain.png', // 毛毛雨/细雨
				'310': '/static/images/weather/light_rain.png', // 暴雨
				'311': '/static/images/weather/light_rain.png', // 大暴雨
				'312': '/static/images/weather/light_rain.png', // 特大暴雨
				'313': '/static/images/weather/light_rain.png', // 冻雨
				'314': '/static/images/weather/light_rain.png', // 小到中雨
				'315': '/static/images/weather/light_rain.png', // 中到大雨
				'316': '/static/images/weather/light_rain.png', // 大到暴雨
				'317': '/static/images/weather/light_rain.png', // 暴雨到大暴雨
				'318': '/static/images/weather/light_rain.png', // 大暴雨到特大暴雨
			};

			return iconMap[iconCode] || '/static/images/weather/sunny.png';
		},

		// 季节选择改变
		onSeasonChange(e) {
			const index = e.detail.value;
			this.currentSeason = this.seasons[index];
			this.generatePestWarning();
		},

		// 根据条件生成害虫预警
		generatePestWarning() {
			// 清空之前的列表
			this.pestWarningList = [];

			// 根据季节、温度、湿度筛选可能出现的害虫
			this.pestDatabase.forEach(pest => {
				const conditions = pest.conditions;

				// 判断当前季节是否符合害虫活跃的季节
				if (!conditions.seasons.includes(this.currentSeason)) {
					return;
				}

				// 判断温度范围
				if (this.weather.temperature < conditions.minTemp ||
					this.weather.temperature > conditions.maxTemp) {
					return;
				}

				// 判断湿度范围
				if (this.weather.humidity < conditions.minHumidity ||
					(conditions.maxHumidity && this.weather.humidity > conditions.maxHumidity)) {
					return;
				}

				// 确定风险等级
				let riskLevel = 'low';
				const rules = pest.riskLevelRules;

				if (this.weather.humidity >= rules.high.humidity &&
					this.weather.temperature >= rules.high.temperature) {
					riskLevel = 'high';
				} else if (this.weather.humidity >= rules.medium.humidity &&
					this.weather.temperature >= rules.medium.temperature) {
					riskLevel = 'medium';
				}

				// 添加到预警列表
				this.pestWarningList.push({
					...pest,
					riskLevel
				});
			});

			// 如果没有预警，添加一个安全提示
			if (this.pestWarningList.length === 0) {
				this.pestWarningList.push({
					id: 0,
					name: '当前无害虫预警',
					iconUrl: '/static/images/pests/safe.png',
					riskLevel: 'safe',
					prevention: '继续保持田间管理',
					harmDetail: '当前天气条件下无明显害虫风险',
					preventionDetail: '做好常规防护即可',
					pesticides: ['无需使用农药']
				});
			}
		},

		// 刷新数据
		refreshData() {
			uni.showLoading({
				title: '刷新数据中...'
			});

			// 重新获取日期、季节和天气数据
			this.getCurrentDate();
			this.getLocation();

			setTimeout(() => {
				uni.hideLoading();
				uni.showToast({
					title: '数据已更新',
					icon: 'success'
				});
			}, 1000);
		},

		// 跳转到防治指南页面
		navigateToGuide() {
			uni.navigateTo({
				url: '/pages/guide/pest-guide'
			});
		},

		// 显示害虫详情
		showPestDetail(pest) {
			this.selectedPest = pest;
			this.$refs.pestDetailPopup.open();
		},

		// 隐藏害虫详情
		hidePestDetail() {
			this.$refs.pestDetailPopup.close();
		},

		// 获取风险等级的样式类
		getRiskClass(level) {
			return `risk-${level}`;
		},

		// 获取风险等级的图标
		getRiskIcon(level) {
			switch (level) {
				case 'high': return 'error';
				case 'medium': return 'warn';
				case 'low': return 'info';
				default: return 'checkmarkempty';
			}
		},

		// 获取风险等级的颜色
		getRiskColor(level) {
			switch (level) {
				case 'high': return '#ff4d4f';
				case 'medium': return '#faad14';
				case 'low': return '#52c41a';
				default: return '#52c41a';
			}
		},

		// 获取风险等级的文本
		getRiskText(level) {
			switch (level) {
				case 'high': return '高风险';
				case 'medium': return '中风险';
				case 'low': return '低风险';
				default: return '安全';
			}
		},

		// 获取随机数 (min, max)
		getRandomNumber(min, max) {
			return Math.floor(Math.random() * (max - min + 1)) + min;
		},

		// 设置默认天气数据
		setDefaultWeather() {
			const weatherTypes = [
				{ desc: '晴', icon: '/static/images/weather/sunny.png', temp: [20, 30], humidity: [40, 60] },
				{ desc: '多云', icon: '/static/images/weather/cloudy.png', temp: [18, 28], humidity: [50, 70] }
			];

			// 随机选择一种天气
			const randomWeather = weatherTypes[Math.floor(Math.random() * weatherTypes.length)];

			this.weather = {
				temperature: this.getRandomNumber(randomWeather.temp[0], randomWeather.temp[1]),
				humidity: this.getRandomNumber(randomWeather.humidity[0], randomWeather.humidity[1]),
				weatherDesc: randomWeather.desc,
				precipitation: 0
			};

			this.weatherIconUrl = randomWeather.icon;
		},

		// 根据天气描述获取图标
		getWeatherIcon(weatherDesc) {
			// 根据天气描述返回对应的图标
			weatherDesc = weatherDesc.toLowerCase();
			if (weatherDesc.includes('rain') || weatherDesc.includes('雨')) {
				return '/static/images/weather/light_rain.png';
			} else if (weatherDesc.includes('cloud') || weatherDesc.includes('多云')) {
				return '/static/images/weather/cloudy.png';
			} else if (weatherDesc.includes('overcast') || weatherDesc.includes('阴')) {
				return '/static/images/weather/overcast.png';
			} else {
				return '/static/images/weather/sunny.png';
			}
		}
	}
}
</script>

<style lang="less">
// 页面容器
.forecast-container {
	height: 100vh;
	background-color: #f5f7fa;
}

// 顶部导航栏
.top-navbar {
	background: linear-gradient(135deg, #4CAF50, #2E7D32);
	padding: 20px;
	color: #fff;
	border-radius: 0 0 20px 20px;
	box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
	margin-bottom: 15px;
	display: flex;
	justify-content: space-between;

	.date-info {
		.date {
			font-size: 16px;
			display: block;
			margin-bottom: 5px;
		}

		.season-selector {
			width: 100%;
		}

		.season-picker {
			display: flex;
			align-items: center;
			background: rgba(255, 255, 255, 0.2);
			padding: 4px 10px;
			border-radius: 15px;
			font-size: 14px;

			.uni-icons {
				margin-left: 5px;
			}
		}
	}

	.weather-info {
		display: flex;
		flex-direction: column;
		align-items: flex-end;

		.location-info {
			display: flex;
			align-items: center;
			margin-bottom: 5px;
			font-size: 12px;

			.uni-icons {
				margin-right: 3px;
			}
		}

		.weather-icon {
			margin-right: 10px;

			image {
				width: 40px;
				height: 40px;
			}
		}

		.weather-detail {
			.temperature {
				font-size: 20px;
				font-weight: 500;
				display: block;
				text-align: right;
			}

			.desc,
			.extra {
				font-size: 12px;
				opacity: 0.9;
				display: block;
				text-align: right;
			}
		}
	}
}

// 中间内容区
.content-section {
	flex: 1;
	padding: 0 15px;

	.section-header {
		margin-bottom: 15px;

		.title {
			font-size: 18px;
			font-weight: 500;
			color: #333;
			display: block;
		}

		.subtitle {
			font-size: 12px;
			color: #999;
		}
	}
}

// 害虫预警列表
.pest-warning-list {
	.pest-item {
		background-color: #fff;
		border-radius: 12px;
		margin-bottom: 15px;
		padding: 15px;
		display: flex;
		position: relative;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);

		.pest-icon {
			width: 60px;
			height: 60px;
			margin-right: 15px;

			image {
				width: 100%;
				height: 100%;
				border-radius: 8px;
			}
		}

		.pest-info {
			flex: 1;

			.pest-name {
				font-size: 16px;
				font-weight: 500;
				color: #333;
				margin-bottom: 5px;
				display: block;
			}

			.pest-risk {
				display: inline-flex;
				align-items: center;
				padding: 2px 8px;
				border-radius: 10px;
				font-size: 12px;
				margin-bottom: 5px;

				&.risk-high {
					background-color: rgba(255, 77, 79, 0.1);
				}

				&.risk-medium {
					background-color: rgba(250, 173, 20, 0.1);
				}

				&.risk-low {
					background-color: rgba(82, 196, 26, 0.1);
				}

				.uni-icons {
					margin-right: 4px;
				}
			}
		}

		.pest-prevention {
			font-size: 12px;
			color: #666;
			border-top: 1px dashed #eee;
			padding-top: 8px;
			margin-top: 5px;
		}
	}
}

// 数据来源说明
.data-source {
	text-align: center;
	margin: 20px 0;
	font-size: 12px;
	color: #999;
}

// 底部操作区
.bottom-actions {
	position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	background: #fff;
	padding: 15px;
	display: flex;
	justify-content: space-around;
	box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);

	.action-btn {
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 20px;
		padding: 0 30px;
		height: 40px;
		font-size: 14px;

		.uni-icons {
			margin-right: 5px;
		}
	}

	.refresh-btn {
		background: linear-gradient(135deg, #4CAF50, #2E7D32);
		color: #fff;
	}

	.guide-btn {
		background: linear-gradient(135deg, #2196F3, #1976D2);
		color: #fff;
	}
}

// 害虫详情弹窗
.pest-detail-popup {
	background-color: #fff;
	border-radius: 12px;
	width: 80%;
	padding: 20px;

	.popup-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-bottom: 15px;
		border-bottom: 1px solid #eee;
		margin-bottom: 15px;

		text {
			font-size: 16px;
			font-weight: 500;
			color: #333;
		}
	}

	.pest-detail-content {
		.detail-item {
			margin-bottom: 12px;

			.detail-label {
				font-size: 14px;
				color: #666;
				margin-bottom: 5px;
				display: block;
			}

			.detail-value {
				font-size: 14px;
				color: #333;
				line-height: 1.5;
			}
		}
	}
}
</style>
