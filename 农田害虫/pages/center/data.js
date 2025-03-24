export default [
    {
        id: '001',
        name: '草地贪夜蛾',
        latinName: 'Spodoptera frugiperda',
        images: [
            '/static/pests/001-1.jpg',
            '/static/pests/001-2.jpg'
        ],
        morphology: '成虫翅展32-40mm，前翅深棕色...',
        harm: '主要危害玉米、水稻等作物...',
        prevention: [
            '农业防治：及时清除田间杂草',
            '化学防治：使用氯虫苯甲酰胺等药剂',
            '生物防治：释放天敌昆虫'
        ],
        habits: {
            分布区域: '全国主要农业区',
            活动时间: '夜间活动',
            繁殖周期: '每年2-4代',
            越冬方式: '以蛹在土壤中越冬'
        }
    },
    {
        id: '002',
        name: "蚜虫",
        latinName: "Aphidoidea",
        description: "蚜虫又称腻虫、蜜虫，是一类植食性昆虫...",
        imageUrl: "/static/aphid.jpg",
        images: ["/static/aphid.jpg"],
        morphology: "体长1-7毫米，体型较小，多为卵圆形或梨形，体色多样...",
        harm: "以刺吸式口器吸食植物汁液，导致植物生长发育不良，严重时造成死亡...",
        prevention: ["生物防治：利用瓢虫等天敌", "化学防治：喷洒高效低毒农药", "物理防治：设置黄板诱捕"],
        habits: {
            分布区域: "全球广泛分布",
            活动时间: "全天活动，以晴天为主",
            繁殖周期: "年繁殖10-20代",
            越冬方式: "以卵或成虫形式越冬"
        }
    },
    {
        id: '003',
        name: "红蜘蛛",
        latinName: "Tetranychus cinnabarinus",
        description: "红蜘蛛，又名棉红蜘蛛，俗称大蜘蛛...",
        imageUrl: "/static/red-spider.jpg",
        images: ["/static/red-spider.jpg"],
        morphology: "雌成螨体长0.4-0.5毫米，呈椭圆形，体色鲜红...",
        harm: "以刺吸式口器吸食植物表皮细胞，造成叶片失绿、黄化、干枯...",
        prevention: ["农业防治：加强田间管理", "生物防治：利用捕食螨", "化学防治：喷施专门杀螨剂"],
        habits: {
            分布区域: "全国各地普遍分布",
            活动时间: "春夏秋三季活动频繁",
            繁殖周期: "15-20天一代",
            越冬方式: "以成年雌螨在杂草或土壤中越冬"
        }
    }
]