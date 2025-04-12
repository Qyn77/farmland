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
    const policyControls = useAnimation();

    // 使用 IntersectionObserver 触发动画
    const [experienceRef, experienceInView] = useInView({ threshold: 0.2, triggerOnce: true });
    const [servicesRef, servicesInView] = useInView({ threshold: 0.2, triggerOnce: true });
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
        if (historyInView) {
            historyControls.start('visible');
        }
        if (policyInView) {
            policyControls.start('visible');
        }
    }, [experienceControls, experienceInView, servicesControls, servicesInView, historyControls, historyInView, policyControls, policyInView]);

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

            {/* 游艇设施部分 */}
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
                        舒适便利的游艇设施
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
                            <h3 className="facility-title">双人床和电视</h3>
                            <p className="facility-description">
                                所有游艇都舒适地配备双人床和单人床，并配有卫星电视。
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
                            <h3 className="facility-title">宽敞浴室</h3>
                            <p className="facility-description">
                                所有游艇都配备宽敞、舒适、时尚的浴室，让您放松身心，享受美好时光。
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
                            <h3 className="facility-title">空调系统</h3>
                            <p className="facility-description">
                                即使在炎热天气中，也能享受航行体验，这归功于我们游艇上的高品质空调。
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
                            <h3 className="facility-title">餐饮服务</h3>
                            <p className="facility-description">
                                我们提供新鲜有机食品和清爽饮料，为您带来更好的美食体验。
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
                            <h3 className="facility-title">餐饮服务</h3>
                            <p className="facility-description">
                                我们提供新鲜有机食品和清爽饮料，为您带来更好的美食体验。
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
                            <h3 className="facility-title">餐饮服务</h3>
                            <p className="facility-description">
                                我们提供新鲜有机食品和清爽饮料，为您带来更好的美食体验。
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
                        保护政策与传承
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
                        国家高度重视古代科技文化遗产的保护、研究和传承，制定了一系列政策法规，
                        设立专门研究机构，开展多种形式的传播教育活动。
                    </motion.p>

                    <div className="policy-grid">
                        <motion.div
                            className="policy-item"
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 } }
                            }}
                        >
                            <h3 className="policy-item-title">法律法规</h3>
                            <ul className="policy-list">
                                <li>《中华人民共和国非物质文化遗产法》(2011年)：将传统医药、传统工艺等纳入保护范围</li>
                                <li>《古籍保护条例》(2002年)：建立古籍保护工作机制，加强古代科技著作保护</li>
                                <li>《"十四五"文化发展规划》：明确提出加强中华优秀传统文化传承与创新</li>
                            </ul>
                        </motion.div>

                        <motion.div
                            className="policy-item"
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }
                            }}
                        >
                            <h3 className="policy-item-title">保护工程</h3>
                            <ul className="policy-list">
                                <li>"中华古籍保护计划"(2007年启动)：对《本草纲目》等古代科技著作进行整理与出版</li>
                                <li>"国家古籍数字化工程"：开展古代科技著作的数字化保存与共享</li>
                                <li>"中医药古籍数字化建设工程"：重点保护医药类古籍文献</li>
                            </ul>
                        </motion.div>

                        <motion.div
                            className="policy-item"
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.3 } }
                            }}
                        >
                            <h3 className="policy-item-title">研究机构</h3>
                            <ul className="policy-list">
                                <li>中国科学院自然科学史研究所：专门研究中国古代科技发展历程</li>
                                <li>中国农业博物馆：设有古代农学著作专门研究部门</li>
                                <li>中国科技馆：常设"中国古代科技"展区，展示古代科技成就</li>
                            </ul>
                        </motion.div>

                        <motion.div
                            className="policy-item"
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.4 } }
                            }}
                        >
                            <h3 className="policy-item-title">传承举措</h3>
                            <ul className="policy-list">
                                <li>教育部推动将中国古代科技成就纳入中小学课程内容</li>
                                <li>国家文物局开展"博物馆进校园"活动，普及古代科技知识</li>
                                <li>科技部支持古代科技复原研究，推动传统科技创新应用</li>
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Effect;