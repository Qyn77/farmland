import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import NavIndex from '../../components/nav/navIndex';
import styles from './index.module.css';

const Experiment = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const boxes = [
        {
            id: '指南针',
            image: '/work/sn/home.jpg',
            text: '司南指向',
            description: '沈括《梦溪笔谈》记载的北宋磁石指南实验',
            period: '北宋',
            year: '约1088年',
            inventor: '沈括',
            importance: '航海革命先驱'
        },
        {
            id: '浑天仪',
            image: '/work/hty/home.jpg',
            text: '浑天仪观星',
            description: '张衡发明的东汉天文观测仪器',
            period: '东汉',
            year: '约132年',
            inventor: '张衡',
            importance: '天文观测奠基'
        },
        {
            id: '日晷',
            image: '/work/rc/home.jpg',
            text: '日晷测时',
            description: '《周髀算经》记载的古代计时技术',
            period: '周朝',
            year: '约前11世纪',
            inventor: '周公',
            importance: '时间测量先导'
        },
        {
            id: '水运仪象台',
            image: '/work/syy/home.jpg',
            text: '水运仪象台',
            description: '苏颂设计的北宋水力驱动天文钟',
            period: '北宋',
            year: '1092年',
            inventor: '苏颂',
            importance: '机械天文钟鼻祖'
        },
    ]

    // 从URL获取当前选中的实验
    const [selectedExperiment, setSelectedExperiment] = useState(null);

    // 实验列表数据 - 用于生成详细页面
    const experiments = [
        {
            id: '指南针',
            title: '司南指向实验',
            author: '沈括《梦溪笔谈》记载',
            description: '模拟北宋时期磁石指南实验，探索地磁原理',
            scientistName: '沈括',
            scientistPeriod: '北宋',
            scientistInfo: '沈括(1031-1095)，北宋科学家，《梦溪笔谈》作者，记录了大量科学发现，包括磁石指向和地磁偏角等现象。',
            stages: [
                {
                    instruction: '请将磁石放在铜盘中央',
                    action: '放置磁石',
                    hint: '点击磁石，将其拖动到铜盘中央',
                    explanation: '古人发现某些天然磁石具有指向性，这种特性被用于制作最早的指南工具。'
                },
                {
                    instruction: '为铜盘注水，使磁石可以自由浮动',
                    action: '倒入水',
                    hint: '点击水瓶，将水倒入铜盘',
                    explanation: '水作为媒介可以减少摩擦，使磁石能够自由转动，更准确地表现其指向性。'
                },
                {
                    instruction: '轻轻拨动磁石，观察其静止后的指向',
                    action: '拨动磁石',
                    hint: '点击并拖动磁石，然后释放',
                    explanation: '无论如何拨动磁石，它总会回到同一方向，这种现象证明了地球磁场的存在。'
                },
                {
                    instruction: '记录磁石指向，验证其是否指向南北方向',
                    action: '记录结果',
                    hint: '点击笔和纸，记录观察结果',
                    explanation: '中国古代发现磁石指向南方，因此称为"指南针"，这与西方称为"指北针"形成有趣对比。'
                }
            ],
            conclusion: '恭喜！你已完成司南指向实验。古人发现磁石在水中自由旋转后，会指向南北方向，这是世界上最早的指南针雏形，开创了人类航海史的新纪元。',
            quiz: {
                question: '根据实验，下列哪项关于中国古代司南的说法是正确的？',
                options: [
                    '司南是利用太阳影子测量方向的工具',
                    '司南通过磁石自动指向南方的特性确定方向',
                    '司南是由罗马人发明后传入中国的',
                    '司南只能在白天使用'
                ],
                correctIndex: 1,
                explanation: '司南是中国古代最早的指南工具，利用磁石自动指向南方的特性来确定方向。《汉书·郊祀志》中曾记载："磁石引针，针常指南"，证明至少在汉代，中国已经发现了磁石的指向性。'
            }
        },
        {
            id: '浑天仪',
            title: '浑天仪观星实验',
            author: '张衡《浑天仪图注》记载',
            description: '模拟东汉时期天文观测实验，探索天体运行规律',
            scientistName: '张衡',
            scientistPeriod: '东汉',
            scientistInfo: '张衡(78-139)，东汉杰出的天文学家、数学家、发明家，制造了世界上第一台浑天仪和地动仪，提出了"浑天说"宇宙理论。',
            stages: [
                {
                    instruction: '架设浑天仪，确保仪器稳固',
                    action: '架设仪器',
                    hint: '点击浑天仪各部件，将其组装完整',
                    explanation: '浑天仪是模拟天体运行的精密仪器，需要稳固的架设才能保证观测精度。'
                },
                {
                    instruction: '调整浑天仪方位，使其与地平线平行',
                    action: '调整方位',
                    hint: '点击并拖动底座调节螺丝，使水平仪气泡居中',
                    explanation: '正确的水平位置是天文观测的基础，可以确保测量角度的准确性。'
                },
                {
                    instruction: '转动赤道环，对准当前季节',
                    action: '转动赤道环',
                    hint: '点击并拖动赤道环，对准刻度',
                    explanation: '赤道环代表天赤道，调整至当前季节可以正确反映当前天体位置。'
                },
                {
                    instruction: '通过观测孔，记录星辰位置',
                    action: '观测记录',
                    hint: '点击观测孔，记录可见星体位置',
                    explanation: '通过精确记录星辰位置，古人能够预测天象变化，编制准确的历法。'
                }
            ],
            conclusion: '恭喜！你已完成浑天仪观星实验。东汉张衡发明的浑天仪是世界上最早的天文观测仪器之一，通过精确观测天体运动，古人建立了完整的历法体系，为农业生产提供了指导。',
            quiz: {
                question: '浑天仪的主要功能是什么？',
                options: [
                    '测量土地面积',
                    '预测地震发生',
                    '模拟和观测天体运行',
                    '计算商业交易税收'
                ],
                correctIndex: 2,
                explanation: '浑天仪是古代中国的天文观测仪器，用于模拟天体运行并进行天文观测。它由张衡改进完善，能够反映出天球上的恒星位置和运动规律，是中国古代天文学成就的重要代表。'
            }
        },
        {
            id: '日晷',
            title: '日晷测时实验',
            author: '《周髀算经》记载',
            description: '模拟古代测量时间的实验，探索日影与时间的关系',
            scientistName: '周公',
            scientistPeriod: '周朝',
            scientistInfo: '《周髀算经》是中国最早的天文数学专著之一，传统上认为与周公有关。书中详细记载了日影测量原理，是中国古代日晷技术的重要文献。',
            stages: [
                {
                    instruction: '选择平坦地面，放置日晷底座',
                    action: '放置底座',
                    hint: '点击并拖动日晷底座到中央平台',
                    explanation: '平坦的地面确保日晷水平放置，是准确测量的前提条件。'
                },
                {
                    instruction: '安装表针，确保垂直竖立',
                    action: '安装表针',
                    hint: '点击表针，将其插入底座中央孔洞',
                    explanation: '表针又称为"晷针"或"圭表"，垂直安装可以产生明确的影子。'
                },
                {
                    instruction: '调整日晷方向，使表针指向正北',
                    action: '调整方向',
                    hint: '点击并旋转底座，使表针投影与刻度对齐',
                    explanation: '日晷需要正确朝向，通常是正北方向，才能根据太阳运行准确显示时间。'
                },
                {
                    instruction: '观察表针日影位置，读取时间',
                    action: '读取时间',
                    hint: '点击计时板，记录表针日影对应的时辰',
                    explanation: '根据日影长度和方向，可以判断时辰。古代将一天分为十二时辰，每个时辰相当于现在的两小时。'
                }
            ],
            conclusion: '恭喜！你已完成日晷测时实验。中国古代的日晷技术可追溯到商周时期，古人通过观察太阳投射的阴影变化测量时间，《周髀算经》中详细记载了相关原理和计算方法，展示了古人对天文学和数学的深刻理解。',
            quiz: {
                question: '中国古代的日晷原理主要基于什么现象？',
                options: [
                    '月相变化',
                    '潮汐规律',
                    '太阳影子长度和方向的变化',
                    '季节温度变化'
                ],
                correctIndex: 2,
                explanation: '中国古代的日晷利用太阳影子的长度和方向变化来测量时间。随着太阳在天空中的位置变化，物体投射的影子也会相应变化，古人通过观察这些变化精确地测量时间，《周髀算经》中记载了"立八尺之表，望其景，以揆日之高下"。'
            }
        },
        {
            id: '水运仪象台',
            title: '水运仪象台实验',
            author: '苏颂《新仪象法要》记载',
            description: '模拟宋代水力驱动天文钟装置，体验中国古代机械与天文技术的结合',
            scientistName: '苏颂',
            scientistPeriod: '北宋',
            scientistInfo: '苏颂(1020-1101)，北宋著名天文学家、药物学家和机械工程师，主持设计制造了世界上最早的机械天文钟"水运仪象台"，并著有《新仪象法要》详细记载其构造原理。',
            stages: [
                {
                    instruction: '设置水箱和翻车系统，准备水动力源',
                    action: '设置水力系统',
                    hint: '点击水箱和翻车组件，将其安装到底座上',
                    explanation: '水运仪象台利用恒定的水流作为动力源，通过水车带动整个装置运转，是世界上最早的机械动力系统之一。'
                },
                {
                    instruction: '安装天球仪和人像传动机构',
                    action: '安装传动系统',
                    hint: '点击并拖动传动齿轮和连接轴，组装传动系统',
                    explanation: '水运仪象台使用复杂的齿轮传动系统，将水力转化为精确的机械运动，驱动多个天文指示器同步运行。'
                },
                {
                    instruction: '调校天球仪，使其显示当前季节星象',
                    action: '调校星象',
                    hint: '点击并调整天球仪上的刻度盘，对准当前时间',
                    explanation: '天球仪上标注了主要星座和恒星位置，通过精确的机械传动，能够自动显示不同时间的天空状态。'
                },
                {
                    instruction: '启动装置，观察天象变化和时间报时',
                    action: '启动装置',
                    hint: '点击启动杆，释放水流，观察装置运行',
                    explanation: '水运仪象台能够自动显示时间，并在固定时刻通过机械人偶敲击铜钟报时，代表了古代中国机械自动化的高度成就。'
                }
            ],
            conclusion: '恭喜！你已完成水运仪象台实验。北宋苏颂设计的水运仪象台是世界上最早的机械天文钟，它通过水力驱动精密齿轮系统，实现了天体运行的自动模拟和准确报时功能，比欧洲类似装置早数百年，展示了中国古代在天文学、机械学和水力技术上的卓越成就。',
            quiz: {
                question: '水运仪象台的主要动力来源是什么？',
                options: [
                    '人力驱动',
                    '水力驱动',
                    '风力驱动',
                    '重力驱动（如沙漏原理）'
                ],
                correctIndex: 1,
                explanation: '水运仪象台使用水力作为主要动力来源，通过恒流的水带动水轮，再通过精密的齿轮系统将动力传递给各个部件。这种水力传动系统确保了装置能够持续稳定运行，实现精确的天文计时和星象模拟。苏颂在《新仪象法要》中详细记载了这一创新技术。'
            }
        }
    ];

    // 当前实验详情状态
    const [currentExperiment, setCurrentExperiment] = useState(null);
    const [experimentStage, setExperimentStage] = useState(0);
    const [completed, setCompleted] = useState(false);
    const [score, setScore] = useState(0);
    const [showAnswer, setShowAnswer] = useState(false);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [fadeIn, setFadeIn] = useState(true);
    const [animatedStage, setAnimatedStage] = useState(0);

    // 科学家提示
    const [showScientistHint, setShowScientistHint] = useState(false);

    // 检查URL参数，加载对应实验
    useEffect(() => {
        const searchParams = new URLSearchParams(location.search);
        const experimentId = searchParams.get('experiment');

        if (experimentId) {
            const experiment = experiments.find(exp => exp.id === experimentId);
            if (experiment) {
                setSelectedExperiment(experimentId);
                setCurrentExperiment(experiment);
                setExperimentStage(0);
                setCompleted(false);
                setShowAnswer(false);
                setSelectedAnswer(null);
            }
        } else {
            // 没有参数时重置状态
            setSelectedExperiment(null);
            setCurrentExperiment(null);
        }
    }, [location.search]);

    // 处理实验选择
    const handleExperimentSelect = (id) => {
        // 通过URL参数进行导航，不直接改变状态
        navigate(`/experiment?experiment=${id}`);
    };

    // 回到实验列表
    const handleBackToList = () => {
        navigate('/experiment');
    };

    // 处理实验进度
    const handleNextStage = () => {
        if (currentExperiment && experimentStage < currentExperiment.stages.length - 1) {
            setExperimentStage(experimentStage + 1);
            // 延迟动画更新，创造平滑效果
            setTimeout(() => {
                setAnimatedStage(experimentStage + 1);
            }, 100);
        } else if (currentExperiment) {
            setCompleted(true);
        }
    };

    // 重置实验
    const handleReset = () => {
        setFadeIn(false);
        setTimeout(() => {
            setExperimentStage(0);
            setAnimatedStage(0);
            setCompleted(false);
            setShowAnswer(false);
            setSelectedAnswer(null);
            setFadeIn(true);
        }, 300);
    };

    // 处理答题
    const handleAnswerSelect = (index) => {
        if (!currentExperiment) return;

        setSelectedAnswer(index);
        if (index === currentExperiment.quiz.correctIndex) {
            setScore(100);
        } else {
            setScore(0);
        }
        setShowAnswer(true);
    };

    // 科学家信息切换
    const toggleScientistHint = () => {
        setShowScientistHint(!showScientistHint);
    };

    // 页面动画效果
    useEffect(() => {
        const timer = setTimeout(() => {
            setAnimatedStage(experimentStage);
        }, 300);
        return () => clearTimeout(timer);
    }, [experimentStage]);

    return (
        <div className={styles.page}>
            <div className={styles.nav}><NavIndex></NavIndex></div>

            {/* 实验选择界面 - 当没有选择实验时显示 */}
            {!selectedExperiment && (
                <div className={styles.experimentCatalog}>
                    <h2 className={styles.catalogTitle}>中国古代科学实验模拟</h2>
                    <p className={styles.catalogIntro}>选择一项实验，体验中国古代科学家的重要发现，探索传统科学智慧</p>

                    <div className={styles.flexBoxContainer}>
                        {boxes.map((box, index) => (
                            <div
                                className={styles.flexBox}
                                key={index}
                                onClick={() => handleExperimentSelect(box.id)}
                            >
                                <img src={box.image} alt={box.text} />
                                <div className={styles.flexBoxContent}>
                                    <h3>{box.text}</h3>
                                    <p className={styles.experimentDesc}>{box.description}</p>
                                    <div className={styles.hiddenContent}>
                                        <div className={styles.experimentMeta}>
                                            <div className={styles.periodTag}>{box.period}</div>
                                            <div className={styles.yearTag}>{box.year}</div>
                                        </div>
                                        <div className={styles.experimentFooter}>
                                            <div className={styles.inventorInfo}>
                                                发明人：<span className={styles.inventor}>{box.inventor}</span>
                                            </div>
                                            <div className={styles.importanceTag}>{box.importance}</div>
                                        </div>
                                    </div>
                                    <div className={styles.experimentCTA}>点击体验</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* 实验详情界面 - 当选择了实验时显示 */}
            {selectedExperiment && currentExperiment && (
                <div className={styles.interactiveExperiment}>
                    <div className={styles.backgroundImage}></div>
                    <div className={styles.borderDecoration}></div>
                    <div className={styles.experimentHeader}>
                        <button
                            className={styles.backButton}
                            onClick={handleBackToList}
                        >
                            ← 返回实验列表
                        </button>
                        <h2 className={styles.experimentTitle}>{currentExperiment.title}</h2>
                    </div>

                    <div className={`${styles.experimentContent} ${fadeIn ? styles.fadeIn : styles.fadeOut}`}>
                        <div className={styles.experimentInfo}>
                            <div className={styles.experimentHeader}>
                                <h3>{currentExperiment.title}</h3>
                                <button
                                    className={styles.scientistButton}
                                    onClick={toggleScientistHint}
                                    title="了解相关科学家"
                                >
                                    <span>科学家介绍</span>
                                </button>
                            </div>

                            {showScientistHint && (
                                <div className={styles.scientistHint}>
                                    <h4>{currentExperiment.scientistName} <span>({currentExperiment.scientistPeriod})</span></h4>
                                    <p>{currentExperiment.scientistInfo}</p>
                                    <div className={styles.closeButton} onClick={toggleScientistHint}>×</div>
                                </div>
                            )}

                            <p className={styles.experimentDescription}>{currentExperiment.description}</p>

                            {!completed ? (
                                <div className={styles.experimentStage}>
                                    <div className={styles.stageProgress}>
                                        {currentExperiment.stages.map((_, i) => (
                                            <div
                                                key={i}
                                                className={`${styles.stagePoint} ${i <= animatedStage ? styles.active : ''}`}
                                            />
                                        ))}
                                    </div>
                                    <h4>实验步骤 {experimentStage + 1}/{currentExperiment.stages.length}</h4>
                                    <p className={styles.stageInstruction}>
                                        {currentExperiment.stages[experimentStage].instruction}
                                    </p>
                                    <div className={styles.stageExplanation}>
                                        <h5>科学原理：</h5>
                                        <p>{currentExperiment.stages[experimentStage].explanation}</p>
                                    </div>
                                    <div className={styles.stageHint}>
                                        <span>提示：</span> {currentExperiment.stages[experimentStage].hint}
                                    </div>
                                </div>
                            ) : (
                                <div>
                                    <div className={styles.experimentConclusion}>
                                        <h4>实验完成！</h4>
                                        <p>{currentExperiment.conclusion}</p>
                                    </div>

                                    <div className={styles.experimentQuiz}>
                                        <h4>知识检验：</h4>
                                        <p className={styles.quizQuestion}>{currentExperiment.quiz.question}</p>
                                        <div className={styles.quizOptions}>
                                            {currentExperiment.quiz.options.map((option, index) => (
                                                <div
                                                    key={index}
                                                    className={`${styles.quizOption} ${selectedAnswer === index
                                                        ? index === currentExperiment.quiz.correctIndex
                                                            ? styles.correct
                                                            : styles.incorrect
                                                        : ''
                                                        } ${showAnswer && index === currentExperiment.quiz.correctIndex ? styles.highlight : ''}`}
                                                    onClick={() => !showAnswer && handleAnswerSelect(index)}
                                                >
                                                    <span className={styles.optionLabel}>{String.fromCharCode(65 + index)}.</span>
                                                    <span className={styles.optionText}>{option}</span>
                                                </div>
                                            ))}
                                        </div>

                                        {showAnswer && (
                                            <div className={styles.quizExplanation}>
                                                <div className={styles.scoreDisplay}>
                                                    <h5>得分：{score}</h5>
                                                </div>
                                                <h5>解析：</h5>
                                                <p>{currentExperiment.quiz.explanation}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* 延伸阅读模块放在左侧实验信息下方 */}
                            <div className={styles.additionalResources}>
                                <div className={styles.decorativeLine}></div>
                                <h3>延伸阅读</h3>
                                <div className={styles.resourceList}>
                                    <div className={styles.resourceItem}>
                                        <div className={styles.resourceIcon}>📚</div>
                                        <div className={styles.resourceInfo}>
                                            <h4>相关古籍</h4>
                                            <p>
                                                {selectedExperiment === '指南针'
                                                    ? '《梦溪笔谈》'
                                                    : selectedExperiment === '浑天仪'
                                                        ? '《天工开物》'
                                                        : selectedExperiment === '日晷'
                                                            ? '《周髀算经》'
                                                            : '《新仪象法要》'}
                                            </p>
                                        </div>
                                    </div>
                                    <div className={styles.resourceItem}>
                                        <div className={styles.resourceIcon}>🔬</div>
                                        <div className={styles.resourceInfo}>
                                            <h4>科学原理</h4>
                                            <p>
                                                {selectedExperiment === '指南针'
                                                    ? '地磁学'
                                                    : selectedExperiment === '浑天仪'
                                                        ? '天文学'
                                                        : selectedExperiment === '日晷'
                                                            ? '太阳视运动'
                                                            : '机械工程学'}
                                            </p>
                                        </div>
                                    </div>
                                    <div className={styles.resourceItem}>
                                        <div className={styles.resourceIcon}>🌏</div>
                                        <div className={styles.resourceInfo}>
                                            <h4>世界影响</h4>
                                            <p>
                                                {selectedExperiment === '指南针'
                                                    ? '航海技术革命'
                                                    : selectedExperiment === '浑天仪'
                                                        ? '天文观测发展'
                                                        : selectedExperiment === '日晷'
                                                            ? '时间计量标准'
                                                            : '机械天文钟'}
                                            </p>
                                        </div>
                                    </div>
                                    <div className={styles.resourceItem}>
                                        <div className={styles.resourceIcon}>🧪</div>
                                        <div className={styles.resourceInfo}>
                                            <h4>相关实验</h4>
                                            <p>
                                                {selectedExperiment === '指南针'
                                                    ? '磁悬浮实验'
                                                    : selectedExperiment === '浑天仪'
                                                        ? '星象观测'
                                                        : selectedExperiment === '日晷'
                                                            ? '光影测量'
                                                            : '水力传动'}
                                            </p>
                                        </div>
                                    </div>
                                    <div className={styles.resourceItem}>
                                        <div className={styles.resourceIcon}>👨‍🔬</div>
                                        <div className={styles.resourceInfo}>
                                            <h4>相关人物</h4>
                                            <p>
                                                {selectedExperiment === '指南针'
                                                    ? '郭守敬'
                                                    : selectedExperiment === '浑天仪'
                                                        ? '刘洪'
                                                        : selectedExperiment === '日晷'
                                                            ? '祖冲之'
                                                            : '贾思勰'}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className={styles.cornerDecoration}></div>
                            </div>
                        </div>

                        <div className={styles.experimentSimulation}>
                            <div className={styles.simulationArea}>
                                <div
                                    className={styles.simulationScene}
                                    style={{
                                        backgroundImage: `url(${selectedExperiment === '指南针'
                                            ? `/work/sn/${experimentStage === 0 ? 'home' :
                                                experimentStage === 1 ? '2' :
                                                    experimentStage === 2 ? '3' :
                                                        '4'
                                            }${experimentStage === 1 ? '.webp' : '.jpg'}`
                                            : selectedExperiment === '浑天仪'
                                                ? `/work/hty/${experimentStage === 0 ? 'home' :
                                                    experimentStage === 1 ? '1' :
                                                        experimentStage === 2 ? '2' :
                                                            '3'
                                                }.jpg`
                                                : selectedExperiment === '日晷'
                                                    ? `/work/rc/${experimentStage === 0 ? '1' :
                                                        experimentStage === 1 ? '2' :
                                                            experimentStage === 2 ? '3' :
                                                                '4'
                                                    }.jpg`
                                                    : selectedExperiment === '水运仪象台'
                                                        ? `/work/syy/${experimentStage === 0 ? 'home' :
                                                            experimentStage === 1 ? '2' :
                                                                experimentStage === 2 ? '3' :
                                                                    '4'
                                                        }.jpg`
                                                        : `/experiments/${selectedExperiment}_${experimentStage}.jpg`
                                            })`,
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center',
                                        backgroundRepeat: 'no-repeat'
                                    }}
                                >
                                    <div className={styles.interactiveElements} onClick={handleNextStage}>
                                        <div className={styles.actionButton}>
                                            {completed ? '查看实验结果' : currentExperiment.stages[experimentStage].action}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.simulationControls}>
                                <button
                                    className={styles.controlButton}
                                    onClick={handleReset}
                                >
                                    重置实验
                                </button>
                                {!completed && (
                                    <button
                                        className={styles.controlButton}
                                        onClick={handleNextStage}
                                    >
                                        下一步
                                    </button>
                                )}
                            </div>

                            {/* 实验进度指示器 */}
                            {!completed && (
                                <div className={styles.progressIndicator}>
                                    <div className={styles.progressBar}>
                                        <div
                                            className={styles.progressFill}
                                            style={{ width: `${(experimentStage + 1) / currentExperiment.stages.length * 100}%` }}
                                        ></div>
                                    </div>
                                    <div className={styles.progressText}>
                                        实验进度：{Math.round((experimentStage + 1) / currentExperiment.stages.length * 100)}%
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Experiment;