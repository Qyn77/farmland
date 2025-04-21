<template>
    <view class="content">
        <!-- 全局加载遮罩 -->
        <view v-if="pageLoading" class="loading-mask">
            <uni-load-more status="loading" />
        </view>

        <NavBar nav-title="农田害虫" :show-back="false" />

        <view class="tab-bar">
            <view v-for="(tab, index) in tabs" :key="index" :class="['tab-item', current === index ? 'active' : '']"
                @click="switchTab(index)">
                {{ tab.name }}
            </view>
        </view>

        <!-- 主页内容 -->
        <view v-if="current === 0" class="tab-content">
            <view class="component-container">
                <videoMonitor v-if="is" />
                <img v-else @click="is = true" src="@/static/1.png" class="video-placeholder">
            </view>

            <view class="nav-buttons">
                <button @click="navigateToImageRecognition" class="action-btn">
                    图片识别
                </button>
                <button @click="navigateToForecast" class="action-btn">
                    害虫预报
                </button>
                <button @click="navigateToAddLiveDevice" class="action-btn">
                    添加设备
                </button>
            </view>

            <view class="latest-news">
                <h2>最新动态</h2>
                <view class="news-list">
                    <view v-for="(news, index) in latestNews" :key="index"
                        :class="['news-item', { 'active-news': index === currentNewsIndex }]">
                        <text class="news-date">{{ news.date }}</text>
                        <text class="news-title">{{ news.title }}</text>
                    </view>
                </view>
            </view>
        </view>

        <!-- 害虫科普内容 -->
        <view v-if="current === 1" class="tab-content">
            <view class="slogan">
                <h3>了解常见害虫，采取有效防治措施</h3>
            </view>
            <PestScience :pestScienceData="pestScienceData" />
        </view>
    </view>
</template>

<script>
import videoMonitor from '@/components/videoMonitor.vue';
import NavBar from '@/components/NavBar.vue';
import PestScience from '@/pages/center/science.vue';

export default {
    components: {
        videoMonitor,
        NavBar,
        PestScience
    },
    data() {
        return {
            pageLoading: true,
            current: 0,
            is: true,
            tabs: [
                { name: '主页', id: 'main' },
                { name: '害虫科普', id: 'pest' }
            ],
            pestScienceData: [
                {
                    id: '001',
                    name: "蝗虫",
                    latinName: "Locusta migratoria",
                    description: "东亚飞蝗，成群啃食作物叶片茎秆",
                    imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片1_20250419182011A002.jpg",
                    images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片1_20250419182011A002.jpg"],
                    morphology: "体长40-60mm，绿色或褐色，后足发达，前翅狭长",
                    harm: "成群啃食叶片、茎秆，导致作物绝收",
                    prevention: [
                        "生物防治：绿僵菌、微孢子虫制剂；放养鸡鸭捕食",
                        "化学防治：高效氯氰菊酯、马拉硫磷喷雾",
                        "物理防治：诱虫灯、挖卵沟阻隔蝗蝻"
                    ],
                    habits: {
                        分布区域: "亚洲、非洲温带和热带地区",
                        活动时间: "白天活动，夏季高发",
                        繁殖周期: "1年2代",
                        越冬方式: "以卵在土壤中越冬"
                    }
                },
                {
                    id: '002',
                    name: "稻飞虱",
                    latinName: "Nilaparvata lugens",
                    description: "褐飞虱，刺吸水稻汁液并传播病毒",
                    imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片2_20250419182134A003.jpg",
                    images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片2_20250419182134A003.jpg"],
                    morphology: "体长3-5mm，褐色，后足胫节有刺",
                    harm: "刺吸水稻汁液，传播病毒病",
                    prevention: [
                        "生物防治：稻田养鸭、释放缨小蜂",
                        "化学防治：吡虫啉、噻虫嗪喷雾",
                        "物理防治：黄色粘虫板、灯光诱杀"
                    ],
                    habits: {
                        分布区域: "亚洲水稻种植区",
                        活动时间: "夜间迁飞，夏季繁殖",
                        繁殖周期: "1年4-6代",
                        越冬方式: "南方终年繁殖，北方无法越冬"
                    }
                },
                {
                    id: '003',
                    name: "玉米螟",
                    latinName: "Ostrinia furnacalis",
                    description: "蛀食玉米茎秆和穗部的主要害虫",
                    imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片3_20250419182212A004.jpg",
                    images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片3_20250419182212A004.jpg"],
                    morphology: "幼虫淡黄色，背部有暗线，成虫黄褐色翅展25-35mm",
                    harm: "蛀食玉米茎秆和穗部",
                    prevention: [
                        "生物防治：释放赤眼蜂寄生卵、Bt制剂喷雾",
                        "化学防治：氯虫苯甲酰胺（康宽）灌心叶",
                        "物理防治：粉碎秸秆减少越冬虫源、性诱剂诱杀成虫"
                    ],
                    habits: {
                        分布区域: "全球温带玉米产区",
                        活动时间: "成虫夜间活动",
                        繁殖周期: "1年2-3代",
                        越冬方式: "幼虫在秸秆中越冬"
                    }
                },
                {
                    id: '004',
                    name: "棉铃虫",
                    latinName: "Helicoverpa armigera",
                    description: "蛀食棉花、番茄等果实的害虫",
                    imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片4_20250419182256A006.jpg",
                    images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片4_20250419182256A006.jpg"],
                    morphology: "幼虫多色（绿/褐），成虫前翅灰黄色",
                    harm: "蛀食棉花、番茄等果实",
                    prevention: [
                        "生物防治：核型多角体病毒（NPV）、草蛉捕食幼虫",
                        "化学防治：甲维盐、茚虫威喷雾",
                        "物理防治：性诱剂诱捕器、人工摘除虫卵"
                    ],
                    habits: {
                        分布区域: "全球热带至温带",
                        活动时间: "成虫夜间活动",
                        繁殖周期: "1年4-6代",
                        越冬方式: "蛹在土壤中越冬"
                    }
                },
                {
                    id: '005',
                    name: "蚜虫",
                    latinName: "Myzus persicae",
                    description: "桃蚜，吸汁导致卷叶并传播病毒",
                    imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片5_20250419182338A007.jpg",
                    images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片5_20250419182338A007.jpg"],
                    morphology: "体小（1-3mm），绿色或黑色，群集嫩叶",
                    harm: "吸汁导致卷叶，传播病毒",
                    prevention: [
                        "生物防治：瓢虫、食蚜蝇、蚜茧蜂",
                        "化学防治：吡虫啉、啶虫脒喷雾",
                        "物理防治：银色地膜驱蚜、黄板诱杀"
                    ],
                    habits: {
                        分布区域: "全球广泛分布",
                        活动时间: "春秋季活跃",
                        繁殖周期: "1年10-30代（孤雌生殖）",
                        越冬方式: "卵或成虫在杂草上越冬"
                    }
                },
                {
                    id: '006',
                    name: "小菜蛾",
                    latinName: "Plutella xylostella",
                    description: "啃食十字花科叶片成网状的害虫",
                    imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片6_20250419182417A008.jpg",
                    images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片6_20250419182417A008.jpg"],
                    morphology: "幼虫绿色，成虫灰褐色，翅展12-15mm",
                    harm: "啃食十字花科叶片成网状",
                    prevention: [
                        "生物防治：苏云金杆菌（Bt）、短稳杆菌",
                        "化学防治：多杀菌素（艾绿士）、虫螨腈",
                        "物理防治：防虫网覆盖、性诱剂诱杀"
                    ],
                    habits: {
                        分布区域: "全球性害虫",
                        活动时间: "昼夜活动",
                        繁殖周期: "1年10-12代",
                        越冬方式: "蛹在残叶上越冬"
                    }
                },
                {
                    id: '007',
                    name: "红蜘蛛",
                    latinName: "Tetranychus urticae",
                    description: "叶螨，吸食叶片汁液导致黄化",
                    imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片7_20250419183453A025.jpg",
                    images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片7_20250419183453A025.jpg"],
                    morphology: "体微小（0.5mm），红色或黄色",
                    harm: "吸食叶片汁液导致黄化",
                    prevention: [
                        "生物防治：捕食螨（如智利小植绥螨）",
                        "化学防治：阿维菌素、联苯肼酯",
                        "物理防治：喷水增湿、清除田间杂草"
                    ],
                    habits: {
                        分布区域: "全球性",
                        活动时间: "干燥高温时活跃",
                        繁殖周期: "1年10-20代",
                        越冬方式: "成虫在树皮裂缝越冬"
                    }
                },
                {
                    id: '008',
                    name: "稻纵卷叶螟",
                    latinName: "Cnaphalocrocis medinalis",
                    description: "幼虫卷叶取食水稻叶片的害虫",
                    imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片8_20250419182524A010.jpg",
                    images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片8_20250419182524A010.jpg"],
                    morphology: "幼虫黄绿色，成虫翅展15-20mm，前翅有褐色纹",
                    harm: "幼虫卷叶取食",
                    prevention: [
                        "生物防治：释放赤眼蜂、稻螟赤眼蜂",
                        "化学防治：氯虫苯甲酰胺、甲维盐",
                        "物理防治：灯光诱杀成虫"
                    ],
                    habits: {
                        分布区域: "亚洲水稻区",
                        活动时间: "成虫夜间迁飞",
                        繁殖周期: "1年4-5代",
                        越冬方式: "华南地区终年繁殖"
                    }
                },
                {
                    id: '009',
                    name: "天牛",
                    latinName: "Anoplophora chinensis",
                    description: "星天牛，蛀食果树、林木树干",
                    imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片9_20250419182548A011.jpg",
                    images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片9_20250419182548A011.jpg"],
                    morphology: "黑色带白斑，触角长，幼虫乳白色",
                    harm: "蛀食果树、林木树干",
                    prevention: [
                        "生物防治：花绒寄甲幼虫寄生",
                        "化学防治：树干注射噻虫啉、毒死蜱",
                        "物理防治：铁丝钩杀幼虫、树干涂白防产卵"
                    ],
                    habits: {
                        分布区域: "东亚、北美",
                        活动时间: "成虫夏季白天活动",
                        繁殖周期: "1-2年1代",
                        越冬方式: "幼虫在树干内越冬"
                    }
                },
                {
                    id: '010',
                    name: "蛴螬",
                    latinName: "Scarabaeoidea larvae",
                    description: "金龟子幼虫，咬断作物根系的地下害虫",
                    imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片10_20250419183725A027.jpg",
                    images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片10_20250419183725A027.jpg"],
                    morphology: "幼虫白色\"C\"形，成虫鞘翅坚硬",
                    harm: "咬断作物根系",
                    prevention: [
                        "生物防治：白僵菌、绿僵菌拌土",
                        "化学防治：辛硫磷颗粒剂土壤处理",
                        "物理防治：黑光灯诱杀成虫、深耕翻土曝晒幼虫"
                    ],
                    habits: {
                        分布区域: "全球土壤中",
                        活动时间: "夜间出土（成虫）",
                        繁殖周期: "1-3年1代",
                        越冬方式: "幼虫在深土中越冬"
                    }
                },
                {
                    id: '011',
                    name: "白粉虱",
                    latinName: "Trialeurodes vaporariorum",
                    description: "温室白粉虱，刺吸植物汁液并传播病毒",
                    imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片11_20250419183422A024.jpg",
                    images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片11_20250419183422A024.jpg"],
                    morphology: "成虫体长1-2mm，白色，翅覆盖白色蜡粉；幼虫扁平椭圆形，淡黄色",
                    harm: "刺吸植物汁液，分泌蜜露诱发煤污病，传播病毒病",
                    prevention: [
                        "生物防治：释放丽蚜小蜂",
                        "化学防治：螺虫乙酯、噻虫嗪喷雾",
                        "物理防治：黄色粘虫板诱杀成虫，温室防虫网阻隔"
                    ],
                    habits: {
                        分布区域: "全球温室及温暖地区",
                        活动时间: "白天活动，喜温暖潮湿",
                        繁殖周期: "1年10-12代（温室终年繁殖）",
                        越冬方式: "成虫或卵在杂草、温室作物上越冬"
                    }
                },
                {
                    id: '012',
                    name: "蓟马",
                    latinName: "Frankliniella occidentalis",
                    description: "西花蓟马，锉吸叶片花朵并传播病毒",
                    imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片12_20250419182712A014.jpg",
                    images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片12_20250419182712A014.jpg"],
                    morphology: "成虫体长1-2mm，淡黄色至褐色，翅缘有长缨毛；幼虫体型小，淡黄色",
                    harm: "锉吸叶片、花朵，导致银白色斑痕，传播番茄斑萎病毒",
                    prevention: [
                        "生物防治：捕食螨（如巴氏新小绥螨）",
                        "化学防治：乙基多杀菌素、阿维菌素",
                        "物理防治：蓝色粘虫板诱杀，清除田间杂草"
                    ],
                    habits: {
                        分布区域: "全球广泛分布",
                        活动时间: "高温干燥季节活跃",
                        繁殖周期: "1年15-20代（孤雌生殖为主）",
                        越冬方式: "成虫在土壤缝隙或残株中越冬"
                    }
                },
                {
                    id: '013',
                    name: "米象",
                    latinName: "Sitophilus zeamais",
                    description: "玉米象，蛀空仓储粮食的害虫",
                    imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片13_20250419182810A016.jpg",
                    images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片13_20250419182810A016.jpg"],
                    morphology: "成虫体长2-4mm，深褐色，喙细长；幼虫乳白色，无足，蛀食粮粒",
                    harm: "蛀空仓储粮食（稻谷、玉米），导致霉变",
                    prevention: [
                        "生物防治：仓储用寄生蜂",
                        "化学防治：磷化铝熏蒸，马拉硫磷喷雾",
                        "物理防治：低温（-18℃冷冻24小时）、密封储存"
                    ],
                    habits: {
                        分布区域: "全球仓储环境",
                        活动时间: "终年活动（温度>15℃）",
                        繁殖周期: "1年4-5代",
                        越冬方式: "成虫在粮堆缝隙中越冬"
                    }
                },
                {
                    id: '014',
                    name: "潜叶蝇",
                    latinName: "Liriomyza sativae",
                    description: "美洲斑潜蝇，幼虫潜食叶肉导致叶片早衰",
                    imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片14_20250419182841A017.png",
                    images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片14_20250419182841A017.png"],
                    morphology: "成虫体长2mm，黑色带黄斑；幼虫蛆状，在叶内蛀食形成蛇形白斑",
                    harm: "幼虫潜食叶肉，导致叶片早衰",
                    prevention: [
                        "生物防治：潜蝇姬小蜂",
                        "化学防治：灭蝇胺、阿维菌素喷雾",
                        "物理防治：及时清除受害叶片，悬挂黄色粘板"
                    ],
                    habits: {
                        分布区域: "全球温带至热带",
                        活动时间: "成虫白天活动",
                        繁殖周期: "1年10-15代",
                        越冬方式: "蛹在土壤或残叶中越冬"
                    }
                },
                {
                    id: '015',
                    name: "黏虫",
                    latinName: "Mythimna separata",
                    description: "东方黏虫，暴食性群体迁移害虫",
                    imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片15_20250419182913A018.jpg",
                    images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片15_20250419182913A018.jpg"],
                    morphology: "幼虫体色多变（绿至黑），头部有\"八\"字纹；成虫灰褐色，翅展35-40mm",
                    harm: "暴食性，群体迁移啃食禾本科作物叶片",
                    prevention: [
                        "生物防治：鸟类（如麻雀）、寄生蜂",
                        "化学防治：高效氯氟氰菊酯、甲维盐",
                        "物理防治：糖醋液（3:1:6糖:醋:水）诱杀成虫"
                    ],
                    habits: {
                        分布区域: "亚洲、大洋洲",
                        活动时间: "成虫夜间迁飞，幼虫昼伏夜出",
                        繁殖周期: "1年3-4代",
                        越冬方式: "华南地区终年繁殖，北方成虫迁飞而来"
                    }
                },
                {
                    id: '016',
                    name: "稻绿蝽",
                    latinName: "Nezara viridula",
                    description: "刺吸水稻、豆类汁液的害虫",
                    imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片16_20250419182943A019.jpg",
                    images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片16_20250419182943A019.jpg"],
                    morphology: "成虫体长12-15mm，绿色盾形；若虫绿色带红斑",
                    harm: "刺吸水稻、豆类汁液，导致籽粒空瘪",
                    prevention: [
                        "生物防治：黄猄蚁捕食、卵寄生蜂",
                        "化学防治：氟啶虫胺腈、噻虫嗪",
                        "物理防治：人工振落捕杀若虫"
                    ],
                    habits: {
                        分布区域: "全球热带至温带",
                        活动时间: "白天活动",
                        繁殖周期: "1年2-3代",
                        越冬方式: "成虫在杂草丛中越冬"
                    }
                },
                {
                    id: '017',
                    name: "枣尺蠖",
                    latinName: "Sucra jujuba",
                    description: "枣尺蛾，幼虫食枣树叶片的害虫",
                    imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片17_20250419183007A020.jpg",
                    images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片17_20250419183007A020.jpg"],
                    morphology: "幼虫模拟枣枝，体色灰褐；成虫翅展30-40mm，前翅有波浪纹",
                    harm: "幼虫食枣树叶片，严重时整树光秃",
                    prevention: [
                        "生物防治：枣尺蠖肿腿蜂",
                        "化学防治：甲维盐、虫螨腈",
                        "物理防治：树干绑塑料环阻隔雌虫上树"
                    ],
                    habits: {
                        分布区域: "中国北方枣区",
                        活动时间: "幼虫4-6月危害",
                        繁殖周期: "1年1代",
                        越冬方式: "蛹在土壤中越冬"
                    }
                },
                {
                    id: '018',
                    name: "柑橘木虱",
                    latinName: "Diaphorina citri",
                    description: "亚洲柑橘木虱，传播柑橘黄龙病",
                    imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片18_20250419183035A021.jpg",
                    images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片18_20250419183035A021.jpg"],
                    morphology: "成虫体长3mm，青灰色，停歇时呈45°角；若虫黄色分泌蜜露",
                    harm: "传播柑橘黄龙病（HLB），致果树死亡",
                    prevention: [
                        "生物防治：跳小蜂",
                        "化学防治：噻虫啉、吡虫啉",
                        "物理防治：修剪病枝减少虫源"
                    ],
                    habits: {
                        分布区域: "亚洲、美洲柑橘产区",
                        活动时间: "温暖季节活跃",
                        繁殖周期: "1年8-10代",
                        越冬方式: "成虫在叶片背面越冬"
                    }
                },
                {
                    id: '019',
                    name: "二十八星瓢虫",
                    latinName: "Henosepilachna vigintioctopunctata",
                    description: "茄二十八星瓢虫，啃食茄科作物叶片",
                    imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片19_20250419183102A022.jpg",
                    images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片19_20250419183102A022.jpg"],
                    morphology: "成虫半球形，黄褐色鞘翅有28个黑斑；幼虫纺锤形带枝刺",
                    harm: "啃食茄科作物（茄子、马铃薯）叶片成网状",
                    prevention: [
                        "生物防治：寄生蜂",
                        "化学防治：溴氰菊酯、高效氯氰菊酯",
                        "物理防治：人工捕捉成虫"
                    ],
                    habits: {
                        分布区域: "亚洲、大洋洲",
                        活动时间: "白天活动",
                        繁殖周期: "1年3-4代",
                        越冬方式: "成虫在土缝或残叶下越冬"
                    }
                },
                {
                    id: '020',
                    name: "地老虎",
                    latinName: "Agrotis ipsilon",
                    description: "小地老虎，夜间咬断幼苗茎基部",
                    imageUrl: "http://123.249.36.252:8082/profile/upload/2025/04/19/图片20_20250419183124A023.jpg",
                    images: ["http://123.249.36.252:8082/profile/upload/2025/04/19/图片20_20250419183124A023.jpg"],
                    morphology: "幼虫灰黑色，体表颗粒状；成虫灰褐色，翅展40-50mm",
                    harm: "夜间咬断幼苗茎基部，造成缺苗",
                    prevention: [
                        "生物防治：夜蛾黑卵蜂",
                        "化学防治：毒死蜱灌根、辛硫磷毒饵",
                        "物理防治：傍晚堆鲜草诱杀幼虫"
                    ],
                    habits: {
                        分布区域: "全球温带至热带",
                        活动时间: "幼虫夜间出土危害",
                        繁殖周期: "1年2-5代（南方）",
                        越冬方式: "幼虫或蛹在土壤中越冬"
                    }
                }
            ],
            latestNews: [
                { date: '2024-02-15', title: '发现害虫***' },
                { date: '2024-02-10', title: '发现新型害虫防治方法' },
                { date: '2024-02-05', title: '设备添加功能优化升级' },
                { date: '2024-02-05', title: '设备添加功能优化升级' },
                { date: '2024-02-05', title: '设备添加功能优化升级' },
                { date: '2024-02-05', title: '设备添加功能优化升级' },
                { date: '2024-02-05', title: '设备添加功能优化升级' },
                { date: '2024-02-05', title: '设备添加功能优化升级' }
            ],
            currentNewsIndex: 0
        };
    },
    mounted() {
        setTimeout(() => {
            this.pageLoading = false;
        }, 800);
        this.startNewsSwitching();
    },
    methods: {
        switchTab(index) {
            this.current = index;
        },
        navigateToImageRecognition() {
            uni.navigateTo({ url: '/pages/center/identify' });
        },
        navigateToAddLiveDevice() {
            uni.navigateTo({ url: '/pages/center/addLiveDevice' });
        },
        navigateToForecast() {
            uni.navigateTo({ url: '/pages/center/forecast' });
        },
        startNewsSwitching() {
            setInterval(() => {
                this.currentNewsIndex = (this.currentNewsIndex + 1) % this.latestNews.length;
            }, 1500);
        }
    }
};
</script>


<style scoped lang="less">
body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background-color: #f5faf3;

}

/* 颜色变量 */
@primary-color: #2e7d32; // 主色调
@secondary-color: #4CAF50; // 辅助色
@text-primary: #2D3748; // 主要文字颜色
@text-secondary: #718096; // 次要文字颜色
@background: #f8fafc; // 背景色
@surface-white: #ffffff; // 卡片背景

uni-page-body {
    height: 100%;
}

/* 全局样式 */
.content {
    height: 100%;
    display: flex;
    flex-direction: column;
    background-color: @background;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}

/* 加载遮罩 */
.loading-mask {
    position: fixed;
    z-index: 999;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255, 255, 255, 0.9);
    display: flex;
    align-items: center;
    justify-content: center;
    backdrop-filter: blur(8px);
}

/* 标签栏样式 */
.tab-bar {
    display: flex;
    height: 88rpx;
    background: @surface-white;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    position: relative;

    .tab-item {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 30rpx;
        color: @text-secondary;
        transition: all 0.3s ease;
        position: relative;

        &.active {
            color: @primary-color;
            font-weight: 600;

            &::after {
                content: '';
                position: absolute;
                bottom: 0;
                left: 50%;
                transform: translateX(-50%);
                width: 60%;
                height: 4px;
                background: @primary-color;
                border-radius: 2px;
            }
        }
    }
}

/* 内容区域 */
.tab-content {
    flex: 1;
    overflow-y: auto;
    padding: 32rpx;
}

/* 视频容器 */
.component-container {
    background: @surface-white;
    border-radius: 16px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    overflow: hidden;
    margin-bottom: 32rpx;

    .video-placeholder {
        width: 100%;
        height: 400rpx;
        object-fit: cover;
        border-radius: 16px;
    }
}

/* 操作按钮 */
.nav-buttons {
    display: flex;
    grid-template-columns: repeat(2, 1fr);
    gap: 24rpx;
    margin-bottom: 48rpx;

    .action-btn {
        height: 96rpx;
        background: linear-gradient(135deg, @primary-color, @secondary-color);
        border-radius: 8px;
        color: @surface-white;
        font-size: 32rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 0.2s ease;

        &:active {
            transform: scale(0.98);
        }

        img {
            width: 40rpx;
            height: 40rpx;
            margin-right: 12rpx;
        }
    }
}

/* 最新动态 */
.latest-news {
    background: @surface-white;
    border-radius: 16px;
    padding: 32rpx 0;
    padding-left: 32rpx;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);

    h2 {
        font-size: 36rpx;
        color: @text-primary;
        margin-bottom: 20rpx;
        padding-left: 16rpx;
        border-left: 6rpx solid @primary-color;
    }

    .news-list {
        max-height: 600rpx;
        padding-right: 30rpx;
        overflow-y: auto;

        .news-item {
            padding: 24rpx;
            border-bottom: 1px solid rgba(0, 0, 0, 0.05);
            transition: background 0.3s ease;

            &.active-news {
                background: fade(@primary-color, 20%);
            }

            .news-date {
                font-size: 28rpx;
                color: @text-secondary;
                margin-right: 24rpx;
            }

            .news-title {
                font-size: 30rpx;
                color: @text-primary;
            }
        }
    }
}

/* 科普页样式 */
.slogan {
    text-align: center;
    margin-bottom: 48rpx;

    h3 {
        font-size: 34rpx;
        color: @primary-color;
        text-shadow: 0 2px 8px rgba(76, 175, 80, 0.1);
    }
}

/* 滚动条美化 */
::-webkit-scrollbar {
    width: 6px;
    background-color: transparent;
}

::-webkit-scrollbar-thumb {
    background-color: rgba(0, 0, 0, 0.2);
    border-radius: 4px;

    &:hover {
        background-color: rgba(0, 0, 0, 0.3);
    }
}
</style>