import React, { useEffect } from 'react';
import NavIndex from '../../components/nav/navIndex';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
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
        }
        if (historyInView) {
            historyControls.start('visible');
        }
        if (policyInView) {
            policyControls.start('visible');
        }
    }, [experienceControls, experienceInView, servicesControls, servicesInView, dataControls, dataInView, historyControls, historyInView, policyControls, policyInView]);

    return (
        <div className="page">
            <div className="nav">
                <NavIndex />
            </div>
            <div className="content" style={{ marginTop: '-1px' }}>
                <div className="content-container">
                    <motion.div
                        className="left-content"
                        initial={{ opacity: 0, x: -100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <h1 className="main-title">中国古典<br />自然科学著作</h1>
                        <p className="subtitle">
                            探索中华文明的智慧结晶，数千年科学技术的精华汇集，
                            影响深远的古代学术遗产。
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
                        <img src="/山水1.jpg" alt="古代自然科学著作" className="about-picture" />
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

            {/* 科学著作数据展示部分 */}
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
                        古典科学著作数据统计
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
                        通过数据可视化，直观了解中国古典自然科学著作在各领域的分布情况及其传播影响力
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
                                <div className="stat-number">8,400+</div>
                                <div className="stat-label">已发现古代科技著作</div>
                                <div className="stat-bar-container">
                                    <div className="stat-bar" style={{ width: '84%' }}></div>
                                </div>
                                <div className="stat-description">
                                    据不完全统计，中国古代科技著作超过8,400种，涵盖天文、医学、农学等多个领域
                                </div>
                            </motion.div>

                            <motion.div
                                className="data-stat-item"
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }
                                }}
                            >
                                <div className="stat-number">36%</div>
                                <div className="stat-label">医药类著作占比</div>
                                <div className="stat-bar-container">
                                    <div className="stat-bar" style={{ width: '36%' }}></div>
                                </div>
                                <div className="stat-description">
                                    医药类古代科技著作约占总数的36%，是保存数量最多的科技著作类型
                                </div>
                            </motion.div>

                            <motion.div
                                className="data-stat-item"
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.3 } }
                                }}
                            >
                                <div className="stat-number">42</div>
                                <div className="stat-label">国家级珍贵古籍</div>
                                <div className="stat-bar-container">
                                    <div className="stat-bar" style={{ width: '42%' }}></div>
                                </div>
                                <div className="stat-description">
                                    已有42部自然科学著作被列入《国家珍贵古籍名录》，受到最高级别保护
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
                                <h3 className="chart-title">古代科技著作分类统计</h3>
                                <div className="pie-chart-container">
                                    <div className="pie-chart">
                                        <div className="pie-segment segment-1" data-value="36%"></div>
                                        <div className="pie-segment segment-2" data-value="24%"></div>
                                        <div className="pie-segment segment-3" data-value="18%"></div>
                                        <div className="pie-segment segment-4" data-value="12%"></div>
                                        <div className="pie-segment segment-5" data-value="10%"></div>
                                    </div>
                                    <div className="pie-legend">
                                        <div className="legend-item">
                                            <span className="legend-color color-1"></span>
                                            <span className="legend-text">医药类 (36%)</span>
                                        </div>
                                        <div className="legend-item">
                                            <span className="legend-color color-2"></span>
                                            <span className="legend-text">农学类 (24%)</span>
                                        </div>
                                        <div className="legend-item">
                                            <span className="legend-color color-3"></span>
                                            <span className="legend-text">天文历法 (18%)</span>
                                        </div>
                                        <div className="legend-item">
                                            <span className="legend-color color-4"></span>
                                            <span className="legend-text">数学类 (12%)</span>
                                        </div>
                                        <div className="legend-item">
                                            <span className="legend-color color-5"></span>
                                            <span className="legend-text">其他类 (10%)</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                className="data-chart"
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.5 } }
                                }}
                            >
                                <h3 className="chart-title">古代科技著作年代分布</h3>
                                <div className="bar-chart-container">
                                    <div className="bar-chart">
                                        <div className="bar-item">
                                            <div className="bar-label">先秦</div>
                                            <div className="bar-value-container">
                                                <div className="bar-value" style={{ height: '15%' }}></div>
                                            </div>
                                            <div className="bar-percent">5%</div>
                                        </div>
                                        <div className="bar-item">
                                            <div className="bar-label">汉唐</div>
                                            <div className="bar-value-container">
                                                <div className="bar-value" style={{ height: '30%' }}></div>
                                            </div>
                                            <div className="bar-percent">20%</div>
                                        </div>
                                        <div className="bar-item">
                                            <div className="bar-label">宋元</div>
                                            <div className="bar-value-container">
                                                <div className="bar-value" style={{ height: '45%' }}></div>
                                            </div>
                                            <div className="bar-percent">35%</div>
                                        </div>
                                        <div className="bar-item">
                                            <div className="bar-label">明代</div>
                                            <div className="bar-value-container">
                                                <div className="bar-value" style={{ height: '60%' }}></div>
                                            </div>
                                            <div className="bar-percent">25%</div>
                                        </div>
                                        <div className="bar-item">
                                            <div className="bar-label">清代</div>
                                            <div className="bar-value-container">
                                                <div className="bar-value" style={{ height: '40%' }}></div>
                                            </div>
                                            <div className="bar-percent">15%</div>
                                        </div>
                                    </div>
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
                            <h3 className="translations-title">重要著作国际影响</h3>
                            <div className="translations-container">
                                <div className="translation-item">
                                    <div className="translation-book">《本草纲目》</div>
                                    <div className="translation-languages">
                                        <span className="language-tag">英语</span>
                                        <span className="language-tag">法语</span>
                                        <span className="language-tag">德语</span>
                                        <span className="language-tag">日语</span>
                                        <span className="language-tag">俄语</span>
                                        <span className="language-tag">韩语</span>
                                        <span className="language-tag">+12种</span>
                                    </div>
                                </div>
                                <div className="translation-item">
                                    <div className="translation-book">《天工开物》</div>
                                    <div className="translation-languages">
                                        <span className="language-tag">英语</span>
                                        <span className="language-tag">法语</span>
                                        <span className="language-tag">日语</span>
                                        <span className="language-tag">德语</span>
                                        <span className="language-tag">+8种</span>
                                    </div>
                                </div>
                                <div className="translation-item">
                                    <div className="translation-book">《农政全书》</div>
                                    <div className="translation-languages">
                                        <span className="language-tag">英语</span>
                                        <span className="language-tag">日语</span>
                                        <span className="language-tag">法语</span>
                                        <span className="language-tag">+5种</span>
                                    </div>
                                </div>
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
                        重要科学典籍价值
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
                                <div className="facility-icon bed-icon"></div>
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
                                <div className="facility-icon bathroom-icon"></div>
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
                                <div className="facility-icon ac-icon"></div>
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
                                <div className="facility-icon catering-icon"></div>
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
                                <div className="facility-icon catering-icon"></div>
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
                                <div className="facility-icon catering-icon"></div>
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