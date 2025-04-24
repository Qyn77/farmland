import React, { useEffect, useRef, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import * as echarts from 'echarts';
import './index.css';

const Effect = () => {
    // 定义滚动动画控制
    const fadeInUp = {
        hidden: { opacity: 0, y: 60 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    // 为各部分设置动画控制器
    const experienceControls = useAnimation();
    const servicesControls = useAnimation();
    const dataControls = useAnimation();
    const historyControls = useAnimation();
    const policyControls = useAnimation();

    // 使用 IntersectionObserver 触发动画
    const [experienceRef, experienceInView] = useInView({ threshold: 0.2, triggerOnce: true });
    const [servicesRef, servicesInView] = useInView({ threshold: 0.2, triggerOnce: true });
    const [dataRef, dataInView] = useInView({ threshold: 0.2, triggerOnce: true });
    const [historyRef, historyInView] = useInView({ threshold: 0.2, triggerOnce: true });
    const [policyRef, policyInView] = useInView({ threshold: 0.2, triggerOnce: true });

    // 饼图和柱状图的引用
    const pieChartRef = useRef(null);
    const barChartRef = useRef(null);
    const translationChartRef = useRef(null);

    // 定义所有著作数据
    const bookData = [
        { id: 1, name: '本草纲目', author: '李时珍', category: '医药学', color: '#C23531' },
        { id: 2, name: '天工开物', author: '宋应星', category: '工艺学', color: '#2F4554' },
        { id: 3, name: '九章算术', author: '佚名', category: '数学', color: '#61A0A8' },
        { id: 4, name: '农政全书', author: '徐光启', category: '农学', color: '#D48265' },
        { id: 5, name: '黄帝内经', author: '佚名', category: '医药学', color: '#91C7AE' },
        { id: 6, name: '伤寒杂病论', author: '张仲景', category: '医药学', color: '#749F83' },
        { id: 7, name: '梦溪笔谈', author: '沈括', category: '综合科学', color: '#CA8622' },
        { id: 8, name: '齐民要术', author: '贾思勰', category: '农学', color: '#BDA29A' },
        { id: 9, name: '周髀算经', author: '佚名', category: '天文数学', color: '#6E7074' },
        { id: 10, name: '神农本草经', author: '佚名', category: '医药学', color: '#546570' },
        { id: 11, name: '水经注', author: '郦道元', category: '地理学', color: '#C4CCD3' },
        { id: 12, name: '物理小识', author: '方以智', category: '物理学', color: '#9A60B4' },
        { id: 13, name: '测圆海镜', author: '李冶', category: '数学', color: '#C23531' },
        { id: 14, name: '授时历', author: '郭守敬', category: '天文学', color: '#2F4554' },
        { id: 15, name: '几何原本', author: '徐光启(译)', category: '数学', color: '#61A0A8' }
    ];

    // 状态管理：选中的著作
    const [selectedBooks, setSelectedBooks] = useState([bookData[0], bookData[1], bookData[6]]);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('全部');

    // 处理点击外部关闭下拉菜单
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // 处理著作选择
    const handleBookSelection = (book) => {
        const isSelected = selectedBooks.some(selected => selected.id === book.id);

        if (isSelected) {
            // 如果已选择，则移除
            setSelectedBooks(selectedBooks.filter(selected => selected.id !== book.id));
        } else {
            // 如果未选择，检查是否达到上限
            if (selectedBooks.length >= 6) {
                alert('最多只能选择6本书籍进行比较');
                return;
            }
            // 添加新选择
            setSelectedBooks([...selectedBooks, book]);
        }
    };

    // 过滤书籍
    const getFilteredBooks = () => {
        return bookData.filter(book => {
            // 基于搜索词过滤
            const matchesSearch = book.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                book.author.toLowerCase().includes(searchTerm.toLowerCase());

            // 基于分类过滤
            const matchesCategory = filterCategory === '全部' || book.category === filterCategory;

            return matchesSearch && matchesCategory;
        });
    };

    // 获取唯一的分类列表
    const categories = ['全部', ...new Set(bookData.map(book => book.category))];

    // 当选中的著作变更时，更新图表
    useEffect(() => {
        if (translationChartRef.current && dataInView) {
            updateTranslationChart();
        }
    }, [selectedBooks]);

    // 当元素进入视图时触发动画
    useEffect(() => {
        if (experienceInView) {
            experienceControls.start('visible');
        }
        if (servicesInView) {
            servicesControls.start('visible');
        }
        if (dataInView) {
            dataControls.start('visible');
            // 当数据部分进入视图时，初始化图表
            initCharts();
        }
        if (historyInView) {
            historyControls.start('visible');
        }
        if (policyInView) {
            policyControls.start('visible');
        }
    }, [experienceControls, experienceInView, servicesControls, servicesInView, dataControls, dataInView, historyControls, historyInView, policyControls, policyInView]);

    // 更新影响力评估图表
    const updateTranslationChart = () => {
        if (!translationChartRef.current) return;

        const translationChart = echarts.getInstanceByDom(translationChartRef.current) || echarts.init(translationChartRef.current);

        // 生成随机评估数据
        function generateRandomData() {
            // 根据不同类别的书籍调整数据值
            let baseValues = [
                Math.floor(65 + Math.random() * 20),  // 科学价值
                Math.floor(60 + Math.random() * 30),  // 国际影响
                Math.floor(55 + Math.random() * 35),  // 历史地位
                Math.floor(70 + Math.random() * 25),  // 学术传承
                Math.floor(50 + Math.random() * 40)   // 创新贡献
            ];
            return baseValues;
        }

        const seriesData = selectedBooks.map(book => ({
            name: book.name,
            type: 'parallel',
            lineStyle: {
                width: 4,
                color: book.color,
                opacity: 0.7
            },
            emphasis: {
                lineStyle: {
                    width: 6,
                    opacity: 0.9
                }
            },
            data: [generateRandomData()]
        }));

        const translationOption = {
            tooltip: {
                trigger: 'axis',
                axisPointer: {
                    type: 'shadow'
                }
            },
            legend: {
                data: selectedBooks.map(book => book.name),
                right: '5%',
                top: '5%',
                textStyle: {
                    color: '#8c7b6b'
                }
            },
            parallelAxis: [
                {
                    dim: 0,
                    name: '科学价值',
                    max: 100,
                    nameLocation: 'start',
                    axisLine: {
                        lineStyle: {
                            color: '#8c7b6b'
                        }
                    },
                    nameTextStyle: {
                        color: '#8c7b6b',
                        fontSize: 12,
                        padding: [0, 0, 0, -10]
                    }
                },
                {
                    dim: 1,
                    name: '国际影响',
                    max: 100,
                    nameLocation: 'start',
                    axisLine: {
                        lineStyle: {
                            color: '#8c7b6b'
                        }
                    },
                    nameTextStyle: {
                        color: '#8c7b6b',
                        fontSize: 12
                    }
                },
                {
                    dim: 2,
                    name: '历史地位',
                    max: 100,
                    nameLocation: 'start',
                    axisLine: {
                        lineStyle: {
                            color: '#8c7b6b'
                        }
                    },
                    nameTextStyle: {
                        color: '#8c7b6b',
                        fontSize: 12
                    }
                },
                {
                    dim: 3,
                    name: '学术传承',
                    max: 100,
                    nameLocation: 'start',
                    axisLine: {
                        lineStyle: {
                            color: '#8c7b6b'
                        }
                    },
                    nameTextStyle: {
                        color: '#8c7b6b',
                        fontSize: 12
                    }
                },
                {
                    dim: 4,
                    name: '创新贡献',
                    max: 100,
                    nameLocation: 'start',
                    axisLine: {
                        lineStyle: {
                            color: '#8c7b6b'
                        }
                    },
                    nameTextStyle: {
                        color: '#8c7b6b',
                        fontSize: 12
                    }
                }
            ],
            parallel: {
                left: '5%',
                right: '13%',
                bottom: '10%',
                top: '20%',
                parallelAxisDefault: {
                    type: 'value',
                    nameLocation: 'end',
                    nameGap: 20,
                    splitLine: {
                        show: true,
                        lineStyle: {
                            color: 'rgba(166, 124, 82, 0.2)'
                        }
                    },
                    axisLabel: {
                        color: '#8c7b6b',
                        fontSize: 11
                    }
                }
            },
            series: seriesData
        };

        translationChart.setOption(translationOption);

        // 窗口大小变化时重新调整图表
        window.addEventListener('resize', () => {
            translationChart.resize();
        });
    };

    // 初始化ECharts图表
    const initCharts = () => {
        // 初始化饼图 - 古典科学著作对现代科研的创新启发程度
        if (pieChartRef.current) {
            const pieChart = echarts.init(pieChartRef.current);

            const pieOption = {
                tooltip: {
                    trigger: 'item',
                    formatter: '{a} <br/>{b}: {c}%'
                },
                legend: {
                    orient: 'vertical',
                    right: '5%',
                    top: 'center',
                    textStyle: {
                        color: '#8c7b6b'
                    },
                    formatter: function (name) {
                        const data = [
                            { value: 32, name: '医药研发领域' },
                            { value: 24, name: '农业科技领域' },
                            { value: 18, name: '天文历法领域' },
                            { value: 14, name: '数学方法领域' },
                            { value: 12, name: '工艺技术领域' }
                        ];
                        let targetValue;
                        data.forEach(function (item) {
                            if (item.name === name) {
                                targetValue = item.value;
                            }
                        });
                        return name + ' (' + targetValue + '%)';
                    }
                },
                color: ['#b3967b', '#c4b4a4', '#8b6c4e', '#e9e1d5', '#a88b6f', '#d2c0a5'],
                series: [
                    {
                        name: '创新启发占比',
                        type: 'pie',
                        radius: ['40%', '70%'],
                        center: ['40%', '50%'],  // 向左移动以给图例留出空间
                        avoidLabelOverlap: false,
                        itemStyle: {
                            borderRadius: 4,
                            borderColor: '#fff',
                            borderWidth: 2
                        },
                        label: {
                            show: false,
                            position: 'center'
                        },
                        emphasis: {
                            label: {
                                show: true,
                                fontSize: '18',
                                fontWeight: 'bold'
                            }
                        },
                        labelLine: {
                            show: false
                        },
                        data: [
                            { value: 32, name: '医药研发领域' },
                            { value: 24, name: '农业科技领域' },
                            { value: 18, name: '天文历法领域' },
                            { value: 14, name: '数学方法领域' },
                            { value: 12, name: '工艺技术领域' }
                        ]
                    }
                ]
            };

            pieChart.setOption(pieOption);

            // 窗口大小变化时重新调整图表
            window.addEventListener('resize', () => {
                pieChart.resize();
            });
        }

        // 初始化柱状图 - 古典科学著作的数字化保护与传播效果
        if (barChartRef.current) {
            const barChart = echarts.init(barChartRef.current);

            const barOption = {
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        type: 'shadow'
                    }
                },
                legend: {
                    data: ['数字化完成率', '网络访问量'],
                    right: '5%',
                    top: '5%',
                    textStyle: {
                        color: '#8c7b6b'
                    }
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '3%',
                    containLabel: true
                },
                xAxis: {
                    type: 'category',
                    data: ['医药类著作', '农学类著作', '天文类著作', '数学类著作', '工艺类著作'],
                    axisLine: {
                        lineStyle: {
                            color: '#8c7b6b'
                        }
                    },
                    axisLabel: {
                        color: '#8c7b6b',
                        interval: 0
                    }
                },
                yAxis: [
                    {
                        type: 'value',
                        name: '数字化完成率',
                        min: 0,
                        max: 100,
                        interval: 20,
                        axisLine: {
                            show: true,
                            lineStyle: {
                                color: '#8b6c4e'
                            }
                        },
                        axisLabel: {
                            formatter: '{value}%',
                            color: '#8b6c4e'
                        },
                        splitLine: {
                            lineStyle: {
                                color: '#eae0cc',
                                type: 'dashed'
                            }
                        }
                    },
                    {
                        type: 'value',
                        name: '年访问量(万次)',
                        min: 0,
                        max: 500,
                        interval: 100,
                        axisLine: {
                            show: true,
                            lineStyle: {
                                color: '#a67c52'
                            }
                        },
                        axisLabel: {
                            formatter: '{value}',
                            color: '#a67c52'
                        },
                        splitLine: {
                            show: false
                        }
                    }
                ],
                series: [
                    {
                        name: '数字化完成率',
                        type: 'bar',
                        barWidth: 25,
                        data: [92, 85, 78, 80, 73],
                        itemStyle: {
                            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                                { offset: 0, color: '#b3967b' },
                                { offset: 1, color: '#8b6c4e' }
                            ]),
                            borderRadius: [4, 4, 0, 0]
                        },
                        label: {
                            show: true,
                            position: 'top',
                            formatter: '{c}%',
                            color: '#5e4c3e'
                        }
                    },
                    {
                        name: '网络访问量',
                        type: 'line',
                        yAxisIndex: 1,
                        smooth: true,
                        symbol: 'circle',
                        symbolSize: 8,
                        data: [380, 245, 210, 185, 160],
                        lineStyle: {
                            width: 3,
                            color: '#a67c52'
                        },
                        itemStyle: {
                            color: '#a67c52',
                            borderWidth: 2,
                            borderColor: '#fff'
                        },
                        label: {
                            show: true,
                            position: 'top',
                            formatter: '{c}万',
                            color: '#a67c52'
                        }
                    }
                ]
            };

            barChart.setOption(barOption);

            // 窗口大小变化时重新调整图表
            window.addEventListener('resize', () => {
                barChart.resize();
            });
        }

        // 初始化平行坐标图 - 调用更新函数
        updateTranslationChart();
    };

    // 组件卸载时清理ECharts实例
    useEffect(() => {
        return () => {
            if (pieChartRef.current) {
                echarts.dispose(pieChartRef.current);
            }
            if (barChartRef.current) {
                echarts.dispose(barChartRef.current);
            }
            if (translationChartRef.current) {
                echarts.dispose(translationChartRef.current);
            }
        };
    }, []);

    return (
        <div className="page">
            <div className="content" style={{ marginTop: '-1px' }}>
                <div className="content-container">
                    <motion.div
                        className="left-content"
                        initial={{ opacity: 0, x: -100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <h1 className="main-title">中国古代<br />自然科学著作</h1>
                        <p className="subtitle">
                            探索中华文明的科学智慧，数千年科学技术的精华汇集，
                            影响深远的自然科学遗产。
                        </p>

                    </motion.div>

                    <motion.div
                        className="right-content"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        <motion.div
                            className="image-container"
                            whileHover={{ scale: 1.05, boxShadow: "0px 30px 50px rgba(0, 0, 0, 0.4)" }}
                            transition={{ duration: 0.3 }}
                        >
                            {/* 图片将通过 CSS 背景添加 */}
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* 添加滚动指示器 */}
            <motion.div
                className="scroll-indicator"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.5 }}
            ></motion.div>

            {/* 体验设计旅程部分 - 替换为科学著作历史价值部分 */}
            <motion.div
                className="experience-section"
                ref={experienceRef}
                animate={experienceControls}
                initial="hidden"
                variants={fadeInUp}
            >
                <div className="experience-container">
                    <motion.div
                        className="experience-image-wrapper"
                        whileHover={{ scale: 1.03 }}
                        transition={{ duration: 0.3 }}
                    >
                        <img src="/public/effect/top/3.jpg" alt="古代自然科学著作" className="about-picture" />
                    </motion.div>
                    <motion.div
                        className="experience-content"
                        variants={{
                            hidden: { opacity: 0, x: 50 },
                            visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.2 } }
                        }}
                    >
                        <h2 className="experience-title">中国古典自然科学<br />的历史价值</h2>
                        <div className="experience-text">
                            <p>中国古典自然科学著作是中华文明的瑰宝，记录了古代先民对自然界的系统探索与理解。这些著作不仅在当时具有实用价值，促进了生产力发展，也为人类科学文明贡献了宝贵的财富。从《周髀算经》的天文计算到《本草纲目》的药物分类，从《九章算术》的数学算法到《天工开物》的工艺技术，中国古代科学家们以其严谨求实的态度，探索出了丰富多彩的科学成果。</p>
                            <p>这些古代科学著作的价值不仅体现在其记录的具体知识和技术，更体现在其蕴含的科学思想和方法论上。它们反映了中国古人的宇宙观、方法论和价值观，是中华文明智慧的结晶，对今天的科学研究依然具有启发意义。</p>
                        </div>
                    </motion.div>
                </div>
            </motion.div>

            {/* 科学著作对当时及后世的影响部分 */}
            <motion.div
                className="classics-section"
                ref={servicesRef}
                animate={servicesControls}
                initial="hidden"
                variants={fadeInUp}
            >
                <div className="classics-container">
                    <motion.h2
                        className="classics-title"
                        variants={{
                            hidden: { opacity: 0, y: 30 },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                        }}
                    >
                        科学著作的历史影响
                    </motion.h2>
                    <motion.div
                        className="classics-divider"
                        variants={{
                            hidden: { opacity: 0, width: 0 },
                            visible: { opacity: 1, width: 60, transition: { duration: 0.8 } }
                        }}
                    ></motion.div>

                    <motion.p
                        className="classics-intro"
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.3 } }
                        }}
                    >
                        中国古典自然科学著作对当时社会和后世文明产生了深远影响，不仅推动了中国古代科技的发展，也对世界科学进步做出了重要贡献。
                    </motion.p>

                    <div className="classics-grid">
                        <motion.div
                            className="classics-item"
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }
                            }}
                        >
                            <h3 className="classics-item-title">对当时社会的影响</h3>
                            <div className="classics-content">
                                <div className="classics-book">
                                    <h4>推动生产技术进步</h4>
                                    <p>如《齐民要术》记载的农业技术直接提高了当时的农业产量，《天工开物》中的工艺制作方法推动了手工业发展，改善了人民生活水平。</p>
                                </div>
                                <div className="classics-book">
                                    <h4>引导国家治理实践</h4>
                                    <p>天文历法著作帮助制定准确历法，指导农业生产；医药著作如《伤寒杂病论》为疾病防治提供了系统方法，在瘟疫流行时发挥重要作用。</p>
                                </div>
                                <div className="classics-book">
                                    <h4>促进文化教育发展</h4>
                                    <p>许多科学著作成为官学或私学的重要教材，如《九章算术》成为数学教育的基础教材，培养了大批科技人才，推动了科学知识的传播。</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            className="classics-item"
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }
                            }}
                        >
                            <h3 className="classics-item-title">对后世的长远影响</h3>
                            <div className="classics-content">
                                <div className="classics-book">
                                    <h4>推动世界科技交流</h4>
                                    <p>《本草纲目》、《天工开物》等被翻译成多国语言，成为外国学者了解中国科技的重要窗口，对世界医药学、农学等领域产生深远影响。</p>
                                </div>
                                <div className="classics-book">
                                    <h4>奠定现代科学基础</h4>
                                    <p>中国古代在数学、天文、医学等领域的成就为现代科学发展奠定了基础。如祖冲之的圆周率计算，李时珍的药物分类学等都是世界科学宝库中的重要财富。</p>
                                </div>
                                <div className="classics-book">
                                    <h4>启发科技创新思维</h4>
                                    <p>古代科学著作中的创新思想和方法论对现代科技创新仍有启示作用。如《周易》中的系统思想、《梦溪笔谈》中的实验精神等，都对现代科学方法论有重要借鉴价值。</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.div>

            {/* 科学著作价值影响部分 */}
            <motion.div
                className="data-section"
                ref={dataRef}
                animate={dataControls}
                initial="hidden"
                variants={fadeInUp}
            >
                <div className="data-container">
                    <motion.h2
                        className="data-title"
                        variants={{
                            hidden: { opacity: 0, y: 30 },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                        }}
                    >
                        中国古代自然科学著作的价值影响
                    </motion.h2>
                    <motion.div
                        className="data-divider"
                        variants={{
                            hidden: { opacity: 0, width: 0 },
                            visible: { opacity: 1, width: 60, transition: { duration: 0.8 } }
                        }}
                    ></motion.div>

                    <motion.p
                        className="data-intro"
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.3 } }
                        }}
                    >
                        中国古代自然科学著作在科学发展、文化传承和国际交流等方面具有深远的价值和影响
                    </motion.p>

                    <div className="data-stats-container">
                        <div className="data-row">
                            <motion.div
                                className="data-stat-item"
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }
                                }}
                            >
                                <h3 className="value-title">科学研究价值</h3>
                                <div className="value-content">
                                    <p>系统记录了古代科学发现和技术创新，为现代科学研究提供重要参考。如《本草纲目》详细记载的药物性能至今仍具有重要研究价值，《天工开物》中的工艺技术对现代工业制造有重要启发。</p>
                                </div>
                            </motion.div>

                            <motion.div
                                className="data-stat-item"
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }
                                }}
                            >
                                <h3 className="value-title">文化传承价值</h3>
                                <div className="value-content">
                                    <p>承载着中华民族的科学智慧和创新精神，体现了中国古人对自然规律的深刻认知。如《周髀算经》展现的天文历法知识，《九章算术》蕴含的数学思维方法等。</p>
                                </div>
                            </motion.div>

                            <motion.div
                                className="data-stat-item"
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.3 } }
                                }}
                            >
                                <h3 className="value-title">国际交流价值</h3>
                                <div className="value-content">
                                    <p>促进了东西方科技文化交流，对世界科学发展做出重要贡献。众多著作被翻译成多国文字，成为沟通中外文明的重要桥梁，展现了中国古代科技的世界影响力。</p>
                                </div>
                            </motion.div>
                        </div>

                        <div className="data-row">
                            <motion.div
                                className="data-chart"
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.4 } }
                                }}
                            >
                                <h3 className="chart-title">古代自然科学著作的创新启发度分析</h3>
                                <div className="echart-container">
                                    <div ref={pieChartRef} className="echart-box"></div>
                                </div>
                            </motion.div>

                            <motion.div
                                className="data-chart"
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.5 } }
                                }}
                            >
                                <h3 className="chart-title">古代自然科学著作的学科影响力分布</h3>
                                <div className="echart-container">
                                    <div ref={barChartRef} className="echart-box"></div>
                                </div>
                            </motion.div>
                        </div>

                        <motion.div
                            className="data-translations"
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.6 } }
                            }}
                        >
                            <h3 className="translations-title">重要中国古代自然科学著作的多维度影响力评估</h3>

                            <div className="book-selector" ref={dropdownRef}>
                                <div
                                    className="selected-books"
                                    onClick={() => setDropdownOpen(!dropdownOpen)}
                                >
                                    <div>
                                        选择中国古代自然科学著作进行对比
                                        {selectedBooks.length > 0 && (
                                            <span> ({selectedBooks.length}/6)</span>
                                        )}
                                    </div>
                                    <span className={`dropdown-arrow ${dropdownOpen ? 'open' : ''}`}></span>
                                </div>

                                {dropdownOpen && (
                                    <div className="books-dropdown">
                                        {/* 搜索和筛选区域 */}
                                        <div style={{ padding: '10px', borderBottom: '1px solid #ebeef5' }}>
                                            <input
                                                type="text"
                                                placeholder="搜索中国古代自然科学著作或作者..."
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                style={{
                                                    width: '100%',
                                                    padding: '8px',
                                                    border: '1px solid #dcdfe6',
                                                    borderRadius: '4px',
                                                    marginBottom: '8px'
                                                }}
                                                onClick={(e) => e.stopPropagation()}
                                            />
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                                                {categories.map(category => (
                                                    <span
                                                        key={category}
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setFilterCategory(category);
                                                        }}
                                                        style={{
                                                            padding: '3px 8px',
                                                            fontSize: '12px',
                                                            background: filterCategory === category ? '#409eff' : '#f4f4f5',
                                                            color: filterCategory === category ? 'white' : '#606266',
                                                            borderRadius: '3px',
                                                            cursor: 'pointer'
                                                        }}
                                                    >
                                                        {category}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* 书籍列表 */}
                                        {getFilteredBooks().map(book => (
                                            <div
                                                key={book.id}
                                                className={`book-option ${selectedBooks.some(selected => selected.id === book.id) ? 'selected' : ''}`}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleBookSelection(book);
                                                }}
                                            >
                                                <span className="book-color" style={{ backgroundColor: book.color }}></span>
                                                <span className="book-name">{book.name}</span>
                                                <span className="book-author" style={{ marginRight: '10px', color: '#909399', fontSize: '12px' }}>
                                                    {book.author}
                                                </span>
                                                {selectedBooks.some(selected => selected.id === book.id) && (
                                                    <span className="check-mark">✓</span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="echart-container">
                                <div ref={translationChartRef} className="echart-box translation-chart"></div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.div>

            {/* 重要科学典籍精选部分 */}
            <motion.div
                className="facilities-section"
                ref={historyRef}
                animate={historyControls}
                initial="hidden"
                variants={fadeInUp}
            >
                <div className="facilities-container">
                    <motion.h2
                        className="facilities-title"
                        variants={{
                            hidden: { opacity: 0, y: 30 },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                        }}
                    >
                        重要中国古代自然科学典籍价值
                    </motion.h2>
                    <motion.div
                        className="facilities-divider"
                        variants={{
                            hidden: { opacity: 0, width: 0 },
                            visible: { opacity: 1, width: 60, transition: { duration: 0.8 } }
                        }}
                    ></motion.div>

                    <div className="facilities-grid">
                        <motion.div
                            className="facility-item"
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }
                            }}
                        >
                            <div className="facility-icon-wrapper">
                                <div style={{ width: '100%', height: '100%', overflow: 'hidden', borderRadius: '50%' }}>
                                    <img src="/public/effect/book/tg.jpg" alt="天工开物" className="about-picture" />
                                </div>
                            </div>
                            <h3 className="facility-title">《天工开物》</h3>
                            <p className="facility-description">
                                其工艺技术记录对后世手工业发展至关重要，被称为"中国17世纪的工艺百科全书"，对研究中国古代技术史提供了第一手资料，日本、欧洲多国对其进行翻译研究。
                            </p>
                        </motion.div>

                        <motion.div
                            className="facility-item"
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }
                            }}
                        >
                            <div className="facility-icon-wrapper">
                                <div style={{ width: '100%', height: '100%', overflow: 'hidden', borderRadius: '50%' }}>
                                    <img src="/public/effect/book/bc.jpg" alt="天工开物" className="about-picture" />
                                </div>
                            </div>
                            <h3 className="facility-title">《本草纲目》</h3>
                            <p className="facility-description">
                                被誉为东方医学巨典，其系统的药物分类方法和详尽的药效记载，对中医药学发展产生深远影响，成为世界医药学重要参考，被翻译成多种文字在全球传播。
                            </p>
                        </motion.div>

                        <motion.div
                            className="facility-item"
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.3 } }
                            }}
                        >
                            <div className="facility-icon-wrapper">
                                <div style={{ width: '100%', height: '100%', overflow: 'hidden', borderRadius: '50%' }}>
                                    <img src="/public/effect/book/mx.jpg" alt="天工开物" className="about-picture" />
                                </div>
                            </div>
                            <h3 className="facility-title">《梦溪笔谈》</h3>
                            <p className="facility-description">
                                记录了众多科学观察与发明，是宋代科技成就的集大成者，其中关于指南针、活字印刷等记载对研究中国科技史具有重要价值，体现了古人朴素的唯物主义思想。
                            </p>
                        </motion.div>

                        <motion.div
                            className="facility-item"
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.4 } }
                            }}
                        >
                            <div className="facility-icon-wrapper">
                                <div style={{ width: '100%', height: '100%', overflow: 'hidden', borderRadius: '50%' }}>
                                    <img src="/public/effect/book/jz.jpg" alt="天工开物" className="about-picture" />
                                </div>
                            </div>
                            <h3 className="facility-title">《九章算术》</h3>
                            <p className="facility-description">
                                奠定了中国数学基础，其中记载的分数运算、比例原理、线性方程组等内容领先世界数学发展水平，对东亚数学发展影响深远，成为后世数学教育的基石。
                            </p>
                        </motion.div>
                        <motion.div
                            className="facility-item"
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.5 } }
                            }}
                        >
                            <div className="facility-icon-wrapper">
                                <div style={{ width: '100%', height: '100%', overflow: 'hidden', borderRadius: '50%' }}>
                                    <img src="/public/effect/book/hd.jpg" alt="天工开物" className="about-picture" />
                                </div>
                            </div>
                            <h3 className="facility-title">《黄帝内经》</h3>
                            <p className="facility-description">
                                中医理论体系的奠基之作，其阴阳五行理论、经络学说等对中医学发展影响深远，至今仍是中医教育的核心教材，其整体观和预防医学思想对现代医学也有重要启示。
                            </p>
                        </motion.div>
                        <motion.div
                            className="facility-item"
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.6 } }
                            }}
                        >
                            <div className="facility-icon-wrapper">
                                <div style={{ width: '100%', height: '100%', overflow: 'hidden', borderRadius: '50%' }}>
                                    <img src="/public/effect/book/nz.jpg" alt="天工开物" className="about-picture" />
                                </div>
                            </div>
                            <h3 className="facility-title">《农政全书》</h3>
                            <p className="facility-description">
                                集中国古代农学之大成，融合了西方农业技术，其系统性和实用性对中国明清时期农业发展有重大贡献，是中西方科技交流的重要成果，推动了农业科学的进步。
                            </p>
                        </motion.div>
                    </div>
                </div>
            </motion.div>

            {/* 保护政策与传承部分 */}
            <motion.div
                className="policy-section"
                ref={policyRef}
                animate={policyControls}
                initial="hidden"
                variants={fadeInUp}
            >
                <div className="policy-container">
                    <motion.h2
                        className="policy-title"
                        variants={{
                            hidden: { opacity: 0, y: 30 },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                        }}
                    >
                        古典自然科学著作的政策支持
                    </motion.h2>
                    <motion.div
                        className="policy-divider"
                        variants={{
                            hidden: { opacity: 0, width: 0 },
                            visible: { opacity: 1, width: 60, transition: { duration: 0.8 } }
                        }}
                    ></motion.div>

                    <motion.p
                        className="policy-intro"
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.3 } }
                        }}
                    >
                        中国政府高度重视古典自然科学著作的保护、研究和传承工作，出台了一系列政策措施，建立了完善的保护体系，
                        为这些珍贵文化遗产的保存和发扬提供了强有力的支持。
                    </motion.p>

                    <div className="policy-grid">
                        <motion.div
                            className="policy-item"
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }
                            }}
                        >
                            <h3 className="policy-item-title">法律法规支持</h3>
                            <ul className="policy-list">
                                <li>《中华人民共和国文物保护法》：将珍贵古籍纳入文物保护范畴</li>
                                <li>《古籍保护条例》(2002年)：专门针对古籍保护制定的法规，明确保护责任</li>
                                <li>《"十四五"国家文化发展规划》：将古代科技典籍整理出版列为重点工作</li>
                            </ul>
                        </motion.div>

                        <motion.div
                            className="policy-item"
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }
                            }}
                        >
                            <h3 className="policy-item-title">专项保护工程</h3>
                            <ul className="policy-list">
                                <li>"中华古籍保护计划"：2007年启动，对《本草纲目》等科技典籍进行系统整理修复</li>
                                <li>"珍贵古籍数字化工程"：利用现代技术对古代科技著作进行数字化保存</li>
                                <li>"中国古籍保护基本单位"建设：建立专门机构负责古籍保护工作</li>
                            </ul>
                        </motion.div>

                        <motion.div
                            className="policy-item"
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.3 } }
                            }}
                        >
                            <h3 className="policy-item-title">研究与出版支持</h3>
                            <ul className="policy-list">
                                <li>"国家古籍整理出版规划"：资助古代科技著作的整理、校注和出版</li>
                                <li>"中国古代科学家研究"专项课题：支持对古代科学家及其著作的研究</li>
                                <li>"国家社科基金重大项目"：资助古代科技典籍的研究与阐释工作</li>
                            </ul>
                        </motion.div>

                        <motion.div
                            className="policy-item"
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.4 } }
                            }}
                        >
                            <h3 className="policy-item-title">传承与创新措施</h3>
                            <ul className="policy-list">
                                <li>"中华优秀传统文化传承发展工程"：推动古代科技知识的现代转化</li>
                                <li>"古籍资源库建设工程"：构建便于学者研究和公众获取的古籍资源平台</li>
                                <li>"科技史教育纳入国民教育体系"：将中国科技史教育纳入学校课程</li>
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Effect;