import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import styles from './index.module.less';
import NavIndex from '../../components/nav/navIndex';
import Overview from './components/Overview.jsx';
import { Agriculture, Medicine, Astronomy, Mathematics, Technology, OtherScience } from './components/WorkCommon.jsx';

// 定义公共的动画变体
const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const Works = () => {
    const [activeTab, setActiveTab] = useState(0);
    const [pageLoaded, setPageLoaded] = useState(false);
    const [bgcImage, setBgcImage] = useState('/山水1.jpg');
    const [bgcPosition, setBgcPosition] = useState({ x: 0, y: 0 });
    const [isMouseInBgc, setIsMouseInBgc] = useState(false);
    const bgcRef = useRef(null);

    useEffect(() => {
        // 页面加载动画
        setPageLoaded(true);

        // 背景视差效果
        const handleMouseMove = (e) => {
            if (bgcRef.current && isMouseInBgc) {
                const { width, height } = bgcRef.current.getBoundingClientRect();
                const x = (e.clientX / width - 0.5) * 20;
                const y = (e.clientY / height - 0.5) * 20;
                setBgcPosition({ x, y });
            }
        };

        const handleMouseEnter = () => {
            setIsMouseInBgc(true);
        };

        const handleMouseLeave = () => {
            setIsMouseInBgc(false);
            // 鼠标离开时缓慢恢复到中心位置
            setBgcPosition({ x: 0, y: 0 });
        };

        if (bgcRef.current) {
            bgcRef.current.addEventListener('mousemove', handleMouseMove);
            bgcRef.current.addEventListener('mouseenter', handleMouseEnter);
            bgcRef.current.addEventListener('mouseleave', handleMouseLeave);
        }

        return () => {
            if (bgcRef.current) {
                bgcRef.current.removeEventListener('mousemove', handleMouseMove);
                bgcRef.current.removeEventListener('mouseenter', handleMouseEnter);
                bgcRef.current.removeEventListener('mouseleave', handleMouseLeave);
            }
        };
    }, [isMouseInBgc]);

    // 根据标签页改变背景图片
    useEffect(() => {
        const bgImages = [
            '/type/gs/gs.jpg',
            '/type/nx/nx.jpg',  // 农学
            '/type/yx/yx.jpg',  // 医学
            '/type/tw/tw.jpg',  // 天文学
            '/type/sx/sx.jpg',  // 数学
            '/type/gx/gx.jpg',  // 工学
            '/type/qt/qt.avif',  // 其他
        ];

        setBgcImage(bgImages[activeTab]);
    }, [activeTab]);

    const handleTabClick = (index) => {
        setActiveTab(index);
    };

    const renderContent = () => {
        switch (activeTab) {
            case 0:
                return <Overview />;
            case 1:
                return <Agriculture />;
            case 2:
                return <Medicine />;
            case 3:
                return <Astronomy />;
            case 4:
                return <Mathematics />;
            case 5:
                return <Technology />;
            case 6:
                return <OtherScience />;
            default:
                return <Overview />;
        }
    };

    const pageVariants = {
        initial: { opacity: 0 },
        animate: {
            opacity: 1,
            transition: { duration: 0.5 }
        },
        exit: { opacity: 0 }
    };

    return (
        <motion.div
            className={styles.page}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            style={{
                "--bgImage": `url(${bgcImage})`,
                backgroundPosition: `calc(50% + ${bgcPosition.x}px) calc(50% + ${bgcPosition.y}px)`
            }}
        >
            <motion.div
                className={styles.nav}
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                <NavIndex />
            </motion.div>
            <motion.div
                className={styles.bgc}
                ref={bgcRef}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                style={{
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.4)), url('${bgcImage}')`,
                    backgroundPosition: `calc(50% + ${bgcPosition.x * 1.5}px) calc(50% + ${bgcPosition.y * 1.5}px)`
                }}
            >
                <div>
                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        作品展示
                    </motion.h1>
                    <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                    >
                        清晨的阳光穿过薄雾，窗台上的绿萝悄悄舒展着新叶，空气里飘来邻居家烤面包的香气。
                    </motion.p>
                </div>
            </motion.div>
            <div className={styles.content}>
                <motion.div
                    className={styles.tab}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 }}
                >
                    <ul>
                        {['概述', '农学', '医学', '天文学', '数学', '工学', '其他'].map((tab, index) => (
                            <motion.li
                                key={index}
                                className={activeTab === index ? styles.active : ''}
                                onClick={() => handleTabClick(index)}
                                whileHover={{
                                    scale: 1.05,
                                    backgroundColor: "rgba(122, 78, 44, 0.15)",
                                    color: "#5c3f23",
                                    boxShadow: "0 10px 20px rgba(120, 75, 32, 0.2)",
                                }}
                                whileTap={{ scale: 0.95 }}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.3,
                                    delay: 0.8 + index * 0.1
                                }}
                            >
                                {tab}
                            </motion.li>
                        ))}
                    </ul>
                </motion.div>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        className={styles.works}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.5 }}
                    >
                        {renderContent()}
                    </motion.div>
                </AnimatePresence>
            </div>
        </motion.div>
    );
};

export default Works;