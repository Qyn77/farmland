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
    const historyControls = useAnimation();

    // 使用 IntersectionObserver 触发动画
    const [experienceRef, experienceInView] = useInView({ threshold: 0.2, triggerOnce: true });
    const [servicesRef, servicesInView] = useInView({ threshold: 0.2, triggerOnce: true });
    const [historyRef, historyInView] = useInView({ threshold: 0.2, triggerOnce: true });

    // 当元素进入视图时触发动画
    useEffect(() => {
        if (experienceInView) {
            experienceControls.start('visible');
        }
        if (servicesInView) {
            servicesControls.start('visible');
        }
        if (historyInView) {
            historyControls.start('visible');
        }
    }, [experienceControls, experienceInView, servicesControls, servicesInView, historyControls, historyInView]);

    return (
        <div className="page">
            <div className="nav">
                <NavIndex />
            </div>
            <div className="content">
                <div className="content-container">
                    <motion.div
                        className="left-content"
                        initial={{ opacity: 0, x: -100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <h1 className="main-title">领先的外观<br />设计机构</h1>
                        <p className="subtitle">
                            欢迎来到植境，中国最顶尖的外观设计机构，
                            自2005年以来致力于打造舒适空间。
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

            {/* 体验设计旅程部分 */}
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
                        <img src="/山水1.jpg" alt="关于我们" className="about-picture" />
                    </motion.div>
                    <motion.div
                        className="experience-content"
                        variants={{
                            hidden: { opacity: 0, x: 50 },
                            visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.2 } }
                        }}
                    >
                        <h2 className="experience-title">与我们共同体验<br />设计之旅</h2>
                        <div className="experience-text">
                            <p>植境设计以客户需求为中心，将自然与建筑完美融合，通过创新理念与精湛工艺，为您带来独特的设计体验。每一个项目都是一次难忘的旅程，我们将与您共同探索、创造和实现理想中的空间。</p>
                            <p>从概念构思到最终落地，我们的设计团队精心打磨每一个细节，确保设计不仅美观，更具实用性与可持续性。无论是住宅改造还是商业空间，我们都能提供全方位的专业解决方案。</p>
                        </div>
                    </motion.div>
                </div>
            </motion.div>

            {/* 服务展示区域 */}
            <motion.div
                className="services-section"
                ref={servicesRef}
                animate={servicesControls}
                initial="hidden"
                variants={fadeInUp}
            >
                <div className="services-container">
                    <div className="services-header">
                        <motion.div
                            className="services-title-area"
                            variants={{
                                hidden: { opacity: 0, y: 30 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                            }}
                        >
                            <h2 className="services-title">高品质外观<br />设计解决方案</h2>
                        </motion.div>
                        <motion.div
                            className="services-description"
                            variants={{
                                hidden: { opacity: 0, y: 30 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }
                            }}
                        >
                            <p>在植境，我们提供多种外观设计服务，让您的住宅或办公空间焕然一新。以下是我们团队常规提供的最受欢迎的服务项目。</p>
                        </motion.div>
                    </div>

                    <div className="services-grid">
                        {[1, 2, 3].map((i) => (
                            <motion.div
                                key={i}
                                className="service-item"
                                variants={{
                                    hidden: { opacity: 0, y: 50 },
                                    visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 * i } }
                                }}
                                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                            >
                                <div className="service-number">{i < 10 ? `0${i}` : i}</div>
                                <h3 className="service-title">
                                    {i === 1 ? "装饰美化" : i === 2 ? "项目规划" : "花园设计"}
                                </h3>
                                <p className="service-description">
                                    {i === 1
                                        ? "我们的装饰和涂漆服务将帮助您改造房屋，使其焕然一新并防止风化侵蚀。"
                                        : i === 2
                                            ? "您可以完全依赖我们专业的项目规划服务，确保最佳的设计效果。"
                                            : "我们设计定制花园和户外空间，完美契合您、您的家人和您的生活方式。"}
                                </p>
                                <motion.div
                                    className={`service-image service-image-${i}`}
                                    whileHover={{
                                        scale: 1.08,
                                        boxShadow: "0 15px 30px rgba(0, 0, 0, 0.2)"
                                    }}
                                    transition={{ duration: 0.3 }}
                                ></motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* 历史时间线部分 */}
            <motion.div
                className="history-section"
                ref={historyRef}
                animate={historyControls}
                initial="hidden"
                variants={fadeInUp}
            >
                <div className="history-container">
                    <motion.h2
                        className="history-title"
                        variants={{
                            hidden: { opacity: 0, y: 30 },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                        }}
                    >
                        我们的历史
                    </motion.h2>
                    <motion.div
                        className="history-divider"
                        variants={{
                            hidden: { opacity: 0, width: 0 },
                            visible: { opacity: 1, width: 60, transition: { duration: 0.8 } }
                        }}
                    ></motion.div>

                    <motion.p
                        className="history-intro"
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.3 } }
                        }}
                    >
                        植境设计从一家小型办公室发展成为业内领先品牌的历程充满了创新与坚持。
                        我们的设计理念始终围绕着将自然与建筑完美融合，为客户创造和谐舒适的生活空间。
                    </motion.p>

                    <div className="timeline">
                        {[
                            {
                                date: "2003年4月",
                                title: "植境设计在北京成立",
                                description: "我们以三人团队开始，专注于小型住宅的外观设计项目，逐渐建立起独特的设计风格和良好的市场口碑。",
                                imageClass: "timeline-image-1"
                            },
                            {
                                date: "2010年9月",
                                title: "业务扩展与发展",
                                description: "公司团队扩展至30人，开始承接大型商业和公共空间项目，并在上海和深圳设立分支机构，将业务覆盖全国主要城市。",
                                imageClass: "timeline-image-2"
                            },
                            {
                                date: "2021年3月",
                                title: "十八周年庆与创新升级",
                                description: "我们成功完成了超过500个项目，引入数字化设计与可持续发展理念，获得多项国际设计大奖，成为行业标杆企业。",
                                imageClass: "timeline-image-3"
                            }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                className="timeline-item"
                                variants={{
                                    hidden: { opacity: 0, y: 50 },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        transition: {
                                            duration: 0.5,
                                            delay: 0.4 + (index * 0.2)
                                        }
                                    }
                                }}
                            >
                                <div className="timeline-date">{item.date}</div>
                                <div className="timeline-connector">
                                    <motion.div
                                        className="timeline-dot"
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ delay: 0.6 + (index * 0.2), duration: 0.4 }}
                                    ></motion.div>
                                    <div className="timeline-line"></div>
                                </div>
                                <div className="timeline-content">
                                    <h3 className="timeline-event-title">{item.title}</h3>
                                    <p className="timeline-event-description">{item.description}</p>
                                </div>
                                <motion.div
                                    className={`timeline-image ${item.imageClass}`}
                                    whileHover={{
                                        scale: 1.05,
                                        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)"
                                    }}
                                    transition={{ duration: 0.3 }}
                                ></motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Effect;