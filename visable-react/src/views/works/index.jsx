import React, { useState, useEffect, useRef, memo } from 'react';
import NavIndex from '../../components/nav/navIndex';
import styles from './index.module.less';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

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

// 公共组件 - 书籍信息
const BookInfo = ({ author, time }) => {
    return (
        <motion.div
            className={styles.bookInfo}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
            <motion.span
                className={styles.author}
                whileHover={{
                    y: -5,
                    x: 3,
                    scale: 1.05,
                    backgroundColor: "rgba(122, 78, 44, 0.15)",
                    boxShadow: "0 6px 15px rgba(122, 78, 44, 0.15)",
                    transition: { duration: 0.2 }
                }}
            >
                作者：{author}
            </motion.span>
            <motion.span
                className={styles.time}
                whileHover={{
                    y: -5,
                    x: -3,
                    scale: 1.05,
                    backgroundColor: "rgba(122, 78, 44, 0.15)",
                    boxShadow: "0 6px 15px rgba(122, 78, 44, 0.15)",
                    transition: { duration: 0.2 }
                }}
            >
                时间：{time}
            </motion.span>
        </motion.div>
    );
};

// 公共组件 - 书名标题
const BookTitle = ({ title }) => {
    return (
        <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{
                scale: 1.03,
                textShadow: "0 0 10px rgba(122, 78, 44, 0.3)",
                transition: { duration: 0.2 }
            }}
        >
            {title}
        </motion.h1>
    );
};

// 公共组件 - 详情项
const DetailItem = ({ title, content }) => {
    return (
        <motion.div
            className={styles.detailItem}
            whileHover={{
                y: -8,
                scale: 1.03,
                background: "linear-gradient(135deg, rgba(251, 246, 237, 0.9), rgba(251, 246, 237, 0.8))",
                boxShadow: "0 12px 24px rgba(122, 78, 44, 0.15), 0 6px 12px rgba(122, 78, 44, 0.1)",
                borderLeft: "4px solid #5c3f23",
                transition: { type: "spring", stiffness: 300, damping: 10 }
            }}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 12, delay: 0.3 }}
        >
            <h3>{title}</h3>
            <p>{content}</p>
        </motion.div>
    );
};

// 书籍卡片组件，用于复用动画效果
const BookCard = ({ children, delay = 0 }) => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1
    });

    const controls = useAnimation();

    useEffect(() => {
        if (inView) {
            controls.start("visible");
        }
    }, [controls, inView]);

    const variants = {
        hidden: {
            opacity: 0,
            y: 50
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 40,
                damping: 12,
                delay
            }
        },
        hover: {
            scale: 1.02,
            y: -8,
            transition: {
                type: "spring",
                stiffness: 300,
                damping: 10
            }
        },
        tap: {
            scale: 0.98,
            boxShadow: "0 15px 25px rgba(0,0,0,0.1)",
            transition: {
                type: "spring",
                stiffness: 400,
                damping: 10
            }
        }
    };

    return (
        <motion.div
            className={styles.worksItem}
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={variants}
            whileHover="hover"
            whileTap="tap"
        >
            <motion.div className={styles.worksItemInner}>
                {children}
            </motion.div>
        </motion.div>
    );
};

const Overview = memo(props => {
    // 学科分类数据
    const subjectData = [
        { name: '天文历法', count: 287, color: '#4BACC6' },
        { name: '数学', count: 236, color: '#8064A2' },
        { name: '医药', count: 421, color: '#9BBB59' },
        { name: '农学', count: 178, color: '#F79646' },
        { name: '工艺技术', count: 329, color: '#C0504D' }
    ];

    // 朝代数据
    const dynastyData = [
        { name: '先秦', count: 89 },
        { name: '秦汉', count: 143 },
        { name: '魏晋南北朝', count: 167 },
        { name: '隋唐', count: 205 },
        { name: '宋元', count: 412 },
        { name: '明清', count: 435 }
    ];

    // 区域分布数据
    const regionData = [
        { name: '华北', count: 356, color: '#8064A2' },
        { name: '华东', count: 423, color: '#4BACC6' },
        { name: '华中', count: 271, color: '#9BBB59' },
        { name: '华南', count: 218, color: '#F79646' },
        { name: '西南', count: 124, color: '#C0504D' },
        { name: '西北', count: 159, color: '#D99694' }
    ];

    // 热点图数据 - 历代科技成就影响力
    const heatmapData = [
        { dynasty: '先秦', astronomy: 25, math: 30, medicine: 35, agriculture: 40, technology: 20 },
        { dynasty: '秦汉', astronomy: 45, math: 35, medicine: 55, agriculture: 50, technology: 40 },
        { dynasty: '魏晋南北朝', astronomy: 40, math: 30, medicine: 60, agriculture: 45, technology: 35 },
        { dynasty: '隋唐', astronomy: 60, math: 55, medicine: 70, agriculture: 50, technology: 65 },
        { dynasty: '宋元', astronomy: 75, math: 85, medicine: 80, agriculture: 70, technology: 90 },
        { dynasty: '明清', astronomy: 70, math: 65, medicine: 85, agriculture: 75, technology: 85 }
    ];

    // 计算总数
    const totalWorks = subjectData.reduce((sum, item) => sum + item.count, 0);
    const totalRegionWorks = regionData.reduce((sum, item) => sum + item.count, 0);

    // 计算百分比
    const getPercent = (count, total) => {
        return ((count / total) * 100).toFixed(1) + '%';
    };

    // 最大的朝代数量，用于计算柱状图宽度百分比
    const maxDynastyCount = Math.max(...dynastyData.map(d => d.count));

    // 动画控制
    const [ref, inView] = useInView({
        triggerOnce: false,
        threshold: 0.1
    });

    // 饼图动画控制
    const pieControls = useAnimation();
    const barControls = useAnimation();
    const regionControls = useAnimation();
    const heatmapControls = useAnimation();

    useEffect(() => {
        if (inView) {
            pieControls.start(i => ({
                scale: [0, 1],
                opacity: [0, 1],
                transition: { duration: 0.5, delay: i * 0.1 }
            }));

            barControls.start(i => ({
                width: `${(dynastyData[i].count / maxDynastyCount) * 100}%`,
                transition: { duration: 0.8, delay: i * 0.2, ease: "easeOut" }
            }));

            regionControls.start(i => ({
                scale: [0, 1],
                opacity: [0, 1],
                transition: { duration: 0.5, delay: i * 0.1 }
            }));

            heatmapControls.start(i => ({
                opacity: [0, 1],
                scale: [0, 1],
                transition: { duration: 0.5, delay: i * 0.08 }
            }));
        }
    }, [inView, pieControls, barControls, regionControls, heatmapControls, maxDynastyCount, dynastyData]);

    return (
        <motion.div
            className={styles.worksItem}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            whileHover={{
                y: -8,
                transition: {
                    type: "spring",
                    stiffness: 300,
                    damping: 10
                }
            }}
        >
            <div className={styles.worksItemText}>
                <div className={styles.overviewQuotes}>
                    <p className={styles.motto}>
                        "中国古代科技是人类文明史上的瑰宝，承载着数千年的智慧结晶。"
                    </p>
                </div>

                <div className={styles.overviewIntro}>
                    <p>中国古代科学著作是中华民族智慧的结晶，涵盖天文、数学、医药、农学和工艺技术等多个领域。它们不仅反映了古代中国人民对自然规律的认识和实践经验的总结，还展示了中国古代科学技术的发展水平和创新能力。</p>
                    <p>这些著作以其系统性、实用性和创新性，为中国乃至世界科学技术的发展做出了重要贡献。通过研究这些古代科技著作，我们可以更好地理解中国古代科学技术的发展脉络，领略中华文明的辉煌成就。</p>
                </div>

                <div ref={ref} className={styles.dataVisualization}>
                    <h2>学科分布</h2>
                    <div className={styles.chartContainer}>
                        <div className={styles.pieChart}>
                            {subjectData.map((item, index) => (
                                <motion.div
                                    key={item.name}
                                    className={styles.pieSegment}
                                    custom={index}
                                    animate={pieControls}
                                    initial={{ opacity: 0, scale: 0 }}
                                    style={{
                                        '--segment-index': index,
                                        '--segment-color': item.color,
                                        '--segment-percent': `${(item.count / totalWorks) * 100}%`
                                    }}
                                />
                            ))}
                            <div className={styles.pieCenter}>
                                <span>{totalWorks}</span>
                                <small>总著作数量</small>
                            </div>
                        </div>

                        <div className={styles.chartLegend}>
                            {subjectData.map(item => (
                                <div key={item.name} className={styles.legendItem}>
                                    <div className={styles.colorBox} style={{ backgroundColor: item.color }}></div>
                                    <span className={styles.legendName}>{item.name}</span>
                                    <span className={styles.legendCount}>{item.count} 部</span>
                                    <span className={styles.legendPercent}>{getPercent(item.count, totalWorks)}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className={styles.dynastyStats}>
                    <h2>朝代分布</h2>
                    <div className={styles.barChartContainer}>
                        {dynastyData.map((item, index) => (
                            <div key={item.name} className={styles.barChartItem}>
                                <span className={styles.barLabel}>{item.name}</span>
                                <div className={styles.barWrapper}>
                                    <motion.div
                                        className={styles.barValue}
                                        custom={index}
                                        animate={barControls}
                                        initial={{ width: "0%" }}
                                        data-value={item.count}
                                        style={{
                                            background: `linear-gradient(to right, #8064A2, ${index % 2 === 0 ? '#4BACC6' : '#9BBB59'})`
                                        }}
                                    />
                                </div>
                                <span className={styles.barCount}>{item.count}部</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.dataVisualization}>
                    <h2>区域分布</h2>
                    <div className={styles.chartContainer}>
                        <div className={styles.pieChart}>
                            {regionData.map((item, index) => (
                                <motion.div
                                    key={item.name}
                                    className={styles.pieSegment}
                                    custom={index}
                                    animate={regionControls}
                                    initial={{ opacity: 0, scale: 0 }}
                                    style={{
                                        '--segment-index': index,
                                        '--segment-color': item.color,
                                        '--segment-percent': `${(item.count / totalRegionWorks) * 100}%`
                                    }}
                                />
                            ))}
                            <div className={styles.pieCenter}>
                                <span>{totalRegionWorks}</span>
                                <small>区域分布</small>
                            </div>
                        </div>

                        <div className={styles.chartLegend}>
                            {regionData.map(item => (
                                <div key={item.name} className={styles.legendItem}>
                                    <div className={styles.colorBox} style={{ backgroundColor: item.color }}></div>
                                    <span className={styles.legendName}>{item.name}</span>
                                    <span className={styles.legendCount}>{item.count} 部</span>
                                    <span className={styles.legendPercent}>{getPercent(item.count, totalRegionWorks)}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className={styles.heatmapVisualization}>
                    <h2>历代科技成就热力图</h2>
                    <div className={styles.heatmapContainer}>
                        <div className={styles.heatmapHeader}>
                            <div className={styles.heatmapHeaderCell}>朝代</div>
                            <div className={styles.heatmapHeaderCell}>天文历法</div>
                            <div className={styles.heatmapHeaderCell}>数学</div>
                            <div className={styles.heatmapHeaderCell}>医药</div>
                            <div className={styles.heatmapHeaderCell}>农学</div>
                            <div className={styles.heatmapHeaderCell}>工艺技术</div>
                        </div>
                        {heatmapData.map((row, rowIndex) => (
                            <div key={row.dynasty} className={styles.heatmapRow}>
                                <div className={styles.heatmapLabelCell}>{row.dynasty}</div>
                                {['astronomy', 'math', 'medicine', 'agriculture', 'technology'].map((field, colIndex) => (
                                    <motion.div
                                        key={`${row.dynasty}-${field}`}
                                        className={styles.heatmapCell}
                                        custom={rowIndex * 5 + colIndex}
                                        animate={heatmapControls}
                                        initial={{ opacity: 0, scale: 0 }}
                                        style={{
                                            backgroundColor: `rgba(${field === 'astronomy' ? '75, 172, 198' :
                                                field === 'math' ? '128, 100, 162' :
                                                    field === 'medicine' ? '155, 187, 89' :
                                                        field === 'agriculture' ? '247, 150, 70' :
                                                            '192, 80, 77'}, ${row[field] / 100})`,
                                            transform: `scale(${row[field] / 100 * 0.7 + 0.3})`
                                        }}
                                    >
                                        {row[field]}
                                    </motion.div>
                                ))}
                            </div>
                        ))}
                        <div className={styles.heatmapLegend}>
                            <div className={styles.heatmapLegendLabel}>影响力指数</div>
                            <div className={styles.heatmapLegendGradient}></div>
                            <div className={styles.heatmapLegendValues}>
                                <span>低</span>
                                <span>中</span>
                                <span>高</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.scientificMilestones}>
                    <h2>科技里程碑</h2>
                    <div className={styles.timeline}>
                        <div className={styles.timelineItem}>
                            <div className={styles.timelineDate}>公元前4世纪</div>
                            <div className={styles.timelineContent}>
                                <h3>《考工记》</h3>
                                <p>中国最早的一部手工业技术著作，详细记录了周代的手工业生产技术和工艺标准。</p>
                            </div>
                        </div>

                        <div className={styles.timelineItem}>
                            <div className={styles.timelineDate}>公元前2世纪</div>
                            <div className={styles.timelineContent}>
                                <h3>《九章算术》</h3>
                                <p>代表中国古代数学成就的经典著作，奠定了中国古代数学的基础理论体系。</p>
                            </div>
                        </div>

                        <div className={styles.timelineItem}>
                            <div className={styles.timelineDate}>105年</div>
                            <div className={styles.timelineContent}>
                                <h3>蔡伦改进造纸术</h3>
                                <p>东汉蔡伦改进造纸技术，使纸张成为主要的书写材料，促进了文化传播。</p>
                            </div>
                        </div>

                        <div className={styles.timelineItem}>
                            <div className={styles.timelineDate}>132年</div>
                            <div className={styles.timelineContent}>
                                <h3>《伤寒杂病论》</h3>
                                <p>张仲景著，奠定了中医辨证论治的基础，被誉为中医临床医学的经典。</p>
                            </div>
                        </div>

                        <div className={styles.timelineItem}>
                            <div className={styles.timelineDate}>1088年</div>
                            <div className={styles.timelineContent}>
                                <h3>《梦溪笔谈》</h3>
                                <p>沈括著，记录了宋代在天文、数学、物理、化学等方面的科学发现和成就。</p>
                            </div>
                        </div>

                        <div className={styles.timelineItem}>
                            <div className={styles.timelineDate}>1313年</div>
                            <div className={styles.timelineContent}>
                                <h3>《农书》</h3>
                                <p>元代王祯著，系统总结了中国古代农业生产技术，包含农具图谱等内容。</p>
                            </div>
                        </div>

                        <div className={styles.timelineItem}>
                            <div className={styles.timelineDate}>1578年</div>
                            <div className={styles.timelineContent}>
                                <h3>《本草纲目》</h3>
                                <p>李时珍历时27年编撰，收录药物1892种，是世界医药史上的重要著作。</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.conclusion}>
                    <p>中国古代科技著作不仅记录了丰富的科学知识和实践经验，更展示了中华民族的智慧和创造力。通过这些著作，我们可以看到中国古代科学家在天文、数学、医药、农学和工艺技术等领域的卓越成就，以及他们对世界科技发展的重要贡献。这些宝贵的科技遗产值得我们深入研究和传承。</p>
                </div>
            </div>
        </motion.div>
    );
});

const Agriculture = () => {
    const controls = useAnimation();
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1
    });

    useEffect(() => {
        if (inView) {
            controls.start("visible");
        }
    }, [controls, inView]);

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={staggerContainer}
        >
            <BookCard delay={0.1}>
                <div className={styles.worksItemText}>
                    <BookTitle title="《氾胜之书》" />
                    <BookInfo author="氾胜之" time="西汉晚期（约公元前1世纪）" />
                    <BookDescription>
                        西汉晚期农学巨著，我国现存最早农书之一。该书详细介绍了黄河流域先进的农业生产技术与经验，对后世农业发展影响深远，是中国古代农业技术的重要源头，为后世农学著作树立了典范，推动了中国农业技术的传承与创新。
                    </BookDescription>
                    <div className={styles.bookDetails}>
                        <DetailItem title="主要内容" content="详细记载了耕作技术、土壤管理、灌溉方法、农具设计、作物栽培等内容，特别强调了水利在农业生产中的重要性。" />
                        <DetailItem title="关键贡献" content="首次系统阐述'深耕细作'理论，提出了农田水利和耕作技术的结合方法，为后世农业技术发展奠定了基础。" />
                        <DetailItem title="历史影响" content="影响了此后两千多年中国农业技术的发展方向，其中的许多农业理念至今仍具有实用价值。" />
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.2}>
                <div className={styles.worksItemText}>
                    <BookTitle title="《齐民要术》" />
                    <BookInfo author="贾思勰" time="北魏时期（约533-544年）" />
                    <BookDescription>
                        北魏时期重要农学典籍。内容涵盖农、林、牧、副、渔等多领域，系统总结了六世纪以前黄河中下游地区的农业生产经验，被誉为"中国古代农业百科全书"，对后世农业技术的传承和发展具有不可替代的作用，为古代农业的可持续发展提供了宝贵的经验。
                    </BookDescription>
                    <div className={styles.bookDetails}>
                        <DetailItem
                            title="主要内容"
                            content="全书共10卷92篇，包括农作物种植、水利灌溉、园艺栽培、畜牧养殖、食品加工及保存等多个方面的技术。"
                        />
                        <DetailItem
                            title="关键贡献"
                            content="系统记录了中国古代农业生产的'因时、因地、因物'的科学方法，是中国古代生态农业思想的集中体现。"
                        />
                        <DetailItem
                            title="历史影响"
                            content="对中国乃至东亚地区的农业生产产生了深远影响，在日本、朝鲜等地广为流传，被翻译成多种语言。"
                        />
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.3}>
                <div className={styles.worksItemText}>
                    <h1>《陈敷农书》</h1>
                    <BookInfo author="陈敷" time="南宋时期（约12世纪）" />
                    <p>
                        南宋时期具有创新性的农书。该书强调农业生产的因地制宜，提出了许多先进的农业技术措施，对后世农业技术发展产生了积极的推动作用，是中国古代农学史上的一颗璀璨明珠，为后世农业技术的创新提供了重要的理论支持。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>详细介绍了农田整理、耕作方法、肥料应用以及农作物轮作技术，特别强调了地区差异性和适应性栽培技术。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>创新性地提出了"八害"理论，即对农作物生长有害的八种自然因素，并提出了相应的预防和解决方法。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>推动了中国农业技术的区域化发展，对南方水稻种植技术的提升有特别重要的贡献。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.4}>
                <div className={styles.worksItemText}>
                    <h1>《王祯农书》</h1>
                    <BookInfo author="王祯" time="元代（约1313年）" />
                    <p>
                        元代农学名著。内容丰富，包括农业技术、农具图谱等，对后世农学发展有重要影响。尤其在农业机械和工具方面提供了宝贵的资料，详细介绍了各种农具的结构、原理和使用方法，为后世农业机械化的发展奠定了基础。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>全书共22卷，包括农本、农事、农器、树艺等内容，特别是《农器图谱》部分详细记载了当时使用的85种农具。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>首次系统性地记录和描绘了中国古代农具的设计与使用，是中国农业机械史上的重要文献。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对中国农业机械的发展产生了深远影响，为研究中国古代科技史提供了珍贵资料，被誉为"农业考古之宝"。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.5}>
                <div className={styles.worksItemText}>
                    <h1>《农政全书》</h1>
                    <BookInfo author="徐光启" time="明代（1639年）" />
                    <p>
                        明代重要的农学著作。内容广泛，涵盖了农业生产的各个方面，还吸收了西方的科学知识，是中国古代农学的集大成之作，对明清时期的农业生产和科学发展产生了深远的影响，为后世农业的现代化转型提供了重要的参考。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>全书分天时、地利、人事、农器、种植、蚕桑、荒政、水利等60卷，全面论述了农业生产的各个方面。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>首次系统地引入西方农业技术与中国传统农学相结合，体现了徐光启"中西合璧"的科学思想。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>标志着中国农学进入了一个新的发展阶段，对清代以及近代中国农业的发展产生了深远的影响。</p>
                        </div>
                    </div>
                </div>
            </BookCard>
        </motion.div>
    );
};

const Medicine = () => {
    const controls = useAnimation();
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1
    });

    useEffect(() => {
        if (inView) {
            controls.start("visible");
        }
    }, [controls, inView]);

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={staggerContainer}
        >
            <BookCard delay={0.1}>
                <div className={styles.worksItemText}>
                    <h1>《扁鹊内经》</h1>
                    <BookInfo author="扁鹊" time="战国时期（公元前5-3世纪）" />
                    <p>
                        战国时期的医学著作。主要阐述了中医的理论基础和诊断方法，扁鹊以其高超的医术和诊断技艺著称。该书为中医学的发展奠定了坚实的基础，是中医学理论体系形成的重要标志，对后世中医基础理论的完善和创新具有重要的指导意义。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>主要阐述了"望、闻、问、切"四诊法以及"五脏相通"的理论，建立了中医诊断的核心方法。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>奠定了中医诊断学的基础，扁鹊被尊为中医四大经典作者之一，对后世中医理论体系的形成产生深远影响。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>影响了中医的整体医学观念和诊断体系，扁鹊的望诊技术（号称能"透视"人体）至今仍被推崇。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.2}>
                <div className={styles.worksItemText}>
                    <h1>《扁鹊外经》</h1>
                    <BookInfo author="扁鹊" time="战国时期（公元前5-3世纪）" />
                    <p>
                        同为扁鹊所著，内容主要涉及外科疾病的治疗。尤其是针灸等治疗方法，与《内经》相辅相成，共同构建了中医学的理论与实践体系，对后世中医外科的发展产生了深远的影响，为中医外科技术的传承和创新提供了重要的理论支持。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>详细记载了外科疾病的诊断和治疗方法，特别是针灸、砭石和手术技术，以及各种疮疡的处理方法。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>系统地建立了中医外科学的基础理论，尤其是伤科和针灸方面的技术，对后世外科治疗产生深远影响。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>影响了中医对外科疾病的认识和治疗方法，为后世中医外科学的发展提供了理论基础和技术指导。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.3}>
                <div className={styles.worksItemText}>
                    <h1>《濒湖脉学》</h1>
                    <BookInfo author="李中梓（字濒湖）" time="明代（约1578年）" />
                    <p>
                        明代医学著作。主要讲述脉诊的方法和理论，对中医诊断学有重要贡献。详细阐述了各种脉象及其临床意义，为中医临床诊断提供了重要的理论依据和实践指导，推动了中医诊断技术的发展和创新。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>详细介绍了脉诊的方法和理论，包括脉象的分类、特征、临床应用等。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>丰富了中医诊断学的理论体系，为中医临床诊断提供了重要的参考依据。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对中医诊断学的发展产生了深远影响，成为中医学习的重要参考书。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.4}>
                <div className={styles.worksItemText}>
                    <h1>《奇经八脉考》</h1>
                    <BookInfo author="陈修园" time="清代（约1800年）" />
                    <p>
                        清代医学著作。讨论了中医中奇经八脉的理论和实践，对经络学说有深入研究。为中医理论体系的完善做出了贡献，是研究中医经络学说的重要参考书，为后世中医经络学的研究提供了重要的理论基础。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>详细研究了奇经八脉的理论和实践，包括奇经八脉的分布、功能、与十二经脉的关系等。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>深入探讨了奇经八脉在中医理论中的重要性，为中医经络学的研究提供了重要的理论支持。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对中医经络学的研究产生了深远影响，成为中医学习的重要参考书。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.5}>
                <div className={styles.worksItemText}>
                    <h1>《湿热条辨》</h1>
                    <BookInfo author="王孟英" time="清代（约1800年）" />
                    <p>
                        清代重要的医学著作，主要论述湿热病证的诊断和治疗，在辨证论治方面有独特见解。对于湿热病机的认识和治疗原则的制定具有重要影响，提供了丰富的临床经验和处方，为后世中医治疗湿热疾病提供了重要的理论指导。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>详细阐述了湿热病的辨证论治方法，包括病因病机、辨证要点、治疗原则等。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>为中医临床治疗湿热病症提供了重要的理论依据，对后世中医温病学的发展产生了深远影响。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对中医温病学的发展产生了深远影响，成为中医学习的重要参考书。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.6}>
                <div className={styles.worksItemText}>
                    <h1>《本草纲目》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：李时珍</span>
                        <span className={styles.time}>时间：明代（1578年完成，1596年刊行）</span>
                    </div>
                    <p>
                        明代医学与药学的巅峰之作。全面系统地总结了中医药的知识，涉及药物、药理、治疗等多个方面，被誉为"东方药物巨典"，对世界医学和药学的发展都产生了重要的影响，为后世中药学的研究和创新提供了重要的理论基础。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>全书52卷，收录药物1892种，附药图1109幅，系统记载了药物的产地、形态、性味、功效及药方11000多个。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>首创了按药物自然属性分类的科学方法，纠正了前人本草著作中的错误，新增药物374种，是中医药学发展的里程碑。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>被译成多种语言，对世界药物学产生重大影响，被达尔文称赞为"中国古代百科全书"，至今仍是中医药学研究的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>
        </motion.div>
    );
};

const Astronomy = () => {
    const controls = useAnimation();
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1
    });

    // 天文观测数据
    const observationData = [
        { name: '恒星', ancientCount: 1464, modernCount: 8000, color: '#4BACC6' },
        { name: '星座', ancientCount: 283, modernCount: 88, color: '#8064A2' },
        { name: '行星', ancientCount: 5, modernCount: 8, color: '#9BBB59' },
        { name: '彗星', ancientCount: 89, modernCount: 3743, color: '#F79646' }
    ];

    // 中国古代天文著作时间线数据
    const astronomyTimelineData = [
        { year: '前400年', work: '甘石星经', author: '甘德、石申', achievement: '记录恒星和星座位置' },
        { year: '前120年', work: '淮南子·天文训', author: '刘安', achievement: '系统总结天体运行规律' },
        { year: '104年', work: '四分历', author: '刘欣', achievement: '确立以365.25天为回归年的历法' },
        { year: '440年', work: '宋书·天文志', author: '沈约', achievement: '记录天象和历法改革' },
        { year: '724年', work: '开元占经', author: '瞿昙悉达', achievement: '综合印度和中国天文学成就' },
        { year: '1280年', work: '授时历', author: '郭守敬', achievement: '精确测定回归年长度为365.2425天' }
    ];

    useEffect(() => {
        if (inView) {
            controls.start("visible");
        }
    }, [controls, inView]);

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={staggerContainer}
        >
            <BookCard delay={0.1}>
                <div className={styles.worksItemText}>
                    <BookTitle title="《甘石星经》" />
                    <BookInfo author="甘德、石申" time="战国时期（约公元前4世纪）" />
                    <BookDescription>
                        中国最早的天文著作之一，由战国时期的天文学家甘德和石申分别撰写，后合编为一。详细记录了恒星和星座的位置，是中国古代天文学的重要文献，对后世天文学的发展产生了深远的影响，为中国古代天象观测和历法制定提供了重要的科学依据。
                    </BookDescription>
                    <div className={styles.bookDetails}>
                        <DetailItem title="主要内容" content="记录了800多颗恒星和120多个星官（星座），详细描述了各星官的位置和所含星数。" />
                        <DetailItem title="关键贡献" content="建立了中国第一个完整的恒星系统，为后世天文观测奠定了基础，被誉为'中国古代的星表'。" />
                        <DetailItem title="历史影响" content="是中国古代最早的天文学专著，对后世如《史记·天官书》《晋书·天文志》等天文著作产生了深远影响。" />
                    </div>

                    <div className={styles.starChartVisualization}>
                        <h2>古今天文观测数据对比</h2>
                        <div className={styles.comparisonChart}>
                            {observationData.map((item, index) => (
                                <div key={item.name} className={styles.comparisonItem}>
                                    <div className={styles.comparisonLabel}>{item.name}</div>
                                    <div className={styles.comparisonBars}>
                                        <div className={styles.comparisonBarWrapper}>
                                            <div className={styles.comparisonBarLabel}>古代</div>
                                            <div className={styles.comparisonBarContainer}>
                                                <motion.div
                                                    className={styles.comparisonBar}
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${Math.min(100, item.ancientCount / 30)}%` }}
                                                    transition={{ duration: 1, delay: 0.2 * index }}
                                                    style={{ backgroundColor: item.color }}
                                                >
                                                    <span>{item.ancientCount}</span>
                                                </motion.div>
                                            </div>
                                        </div>
                                        <div className={styles.comparisonBarWrapper}>
                                            <div className={styles.comparisonBarLabel}>现代</div>
                                            <div className={styles.comparisonBarContainer}>
                                                <motion.div
                                                    className={styles.comparisonBar}
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${Math.min(100, item.modernCount / 100)}%` }}
                                                    transition={{ duration: 1, delay: 0.2 * index + 0.1 }}
                                                    style={{ backgroundColor: item.color, opacity: 0.7 }}
                                                >
                                                    <span>{item.modernCount}</span>
                                                </motion.div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className={styles.astronomyTimeline}>
                        <h2>中国古代天文著作时间线</h2>
                        <div className={styles.timelineContainer}>
                            {astronomyTimelineData.map((item, index) => (
                                <motion.div
                                    key={item.work}
                                    className={styles.timelineEvent}
                                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.8, delay: 0.2 * index }}
                                >
                                    <div className={styles.timelineYear}>{item.year}</div>
                                    <div className={styles.timelineContent}>
                                        <h3>{item.work}</h3>
                                        <div className={styles.timelineAuthor}>作者：{item.author}</div>
                                        <p>{item.achievement}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.2}>
                <div className={styles.worksItemText}>
                    <h1>《周髀算经》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：周公旦（传）</span>
                        <span className={styles.time}>时间：春秋战国至西汉时期</span>
                    </div>
                    <p>
                        中国古代重要的天文数学著作，阐述天地测量、天体运行规律等内容。提出了"天圆地方"的宇宙模型，详细记录了测量天体的方法和工具，对古代天文学和数学发展有重要贡献，也是了解中国古代天文观测技术的重要文献。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>主要包括天文测量方法、日影测量、天体运行规律等内容，阐述了"周髀"（古代测量工具）的使用方法。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>首次系统地阐述了中国古代"盖天说"宇宙理论，提出天体距离测量方法，结合了天文学与数学。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对中国古代天文学的发展产生了重要影响，其中记载的"勾股定理"证明方法对数学发展也有重要贡献。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.3}>
                <div className={styles.worksItemText}>
                    <h1>《灵宪》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：张衡</span>
                        <span className={styles.time}>时间：东汉时期（约132年）</span>
                    </div>
                    <p>
                        东汉时期的著名天文学著作。主要讲述天文和占星术，是中国古代天文学的代表性作品之一，展现了当时先进的天文学理论和观测技术，对后世天文学的发展产生了深远的影响，为后世天文学理论的完善和创新提供了重要的理论支持。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>详细记载了天文现象和占星术，包括星象、天文现象的解释和预测。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>是中国古代天文学的重要著作，对后世天文学的发展产生了深远影响。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对中国古代天文学的发展产生了深远影响，成为研究中国古代天文学的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.4}>
                <div className={styles.worksItemText}>
                    <h1>《晋书·天文志》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：房玄龄等</span>
                        <span className={styles.time}>时间：晋代（约3-4世纪）</span>
                    </div>
                    <p>
                        房玄龄等人编撰的《晋书》中的一章。详细记载了晋代的天文和历法，反映了当时天文学的发展状况，为研究晋代天文学提供了详实的资料，是了解晋代天文学成就的重要文献，为后世天文学研究提供了宝贵的历史资料。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>详细记载了晋代的天文和历法，反映了当时天文学的发展状况。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>为研究晋代天文学提供了详实的资料，是了解晋代天文学成就的重要文献。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对后世天文学研究产生了重要影响，成为研究中国古代天文学的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.5}>
                <div className={styles.worksItemText}>
                    <h1>《新唐书·天文志》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：刘昫等</span>
                        <span className={styles.time}>时间：唐代（约758年）</span>
                    </div>
                    <p>
                        刘昫等人编撰的《新唐书》中的一章。记载了唐代的天文和历法情况，特别是天文学的官方记载，对了解唐代天文学成就具有重要意义，为研究唐代天文学的发展提供了宝贵的资料，为后世天文学研究提供了重要的历史参考。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>详细记载了唐代的天文和历法情况，特别是天文学的官方记载。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>为研究唐代天文学的发展提供了宝贵的资料，为后世天文学研究提供了重要的历史参考。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对后世天文学研究产生了重要影响，成为研究中国古代天文学的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.6}>
                <div className={styles.worksItemText}>
                    <h1>《开元占经》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：李淳风和袁天罡</span>
                        <span className={styles.time}>时间：唐代（约718年）</span>
                    </div>
                    <p>
                        唐代重要的占星与历法著作。反映了当时的天文和占卜技术，对唐代及后世的天文学和占星学研究产生了深远影响，是研究唐代天文学和占星学的重要典籍，为后世天文学和占星学的发展提供了重要的理论基础。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>详细记载了占星术和历法，包括星象、天文现象的解释和预测。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>是中国古代占星术的重要著作，对后世占星术的发展产生了深远影响。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对后世天文学和占星学的发展产生了重要影响，成为研究中国古代天文学和占星学的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.7}>
                <div className={styles.worksItemText}>
                    <h1>《历象考成》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：沈括</span>
                        <span className={styles.time}>时间：北宋时期（约1082年）</span>
                    </div>
                    <p>
                        北宋时期的科学家。他的这部作品总结了历法、天文以及中国古代天文学的成就，对推动天文学的发展具有重要的历史意义，为后世天文学的研究提供了重要的参考，为后世天文学技术的创新提供了重要的理论支持。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>详细记载了历法和天文现象，包括天文现象的解释和预测。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>为中国古代天文学的发展做出了重要贡献，对后世天文学的研究产生了重要影响。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对后世天文学的发展产生了重要影响，成为研究中国古代天文学的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>
        </motion.div>
    );
};

const Mathematics = () => {
    const controls = useAnimation();
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1
    });

    useEffect(() => {
        if (inView) {
            controls.start("visible");
        }
    }, [controls, inView]);

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={staggerContainer}
        >
            <BookCard delay={0.1}>
                <div className={styles.worksItemText}>
                    <h1>《九章算术》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：刘徽（注释版）和张丘建（原文）</span>
                        <span className={styles.time}>时间：成书于东汉时期（约200年）</span>
                    </div>
                    <p>
                        成书于东汉时期。是中国古代最为重要的数学经典之一，内容包括了算术、代数、几何等多个方面，对后世数学发展产生了深远的影响，是中国古代数学的奠基之作，为后世数学理论的完善和创新提供了重要的理论基础。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>详细记载了算术、代数、几何等多个方面的数学问题和解法。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>为中国古代数学的发展奠定了基础，对后世数学理论的完善和创新产生了重要影响。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对中国古代数学的发展产生了深远影响，成为研究中国古代数学的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.2}>
                <div className={styles.worksItemText}>
                    <h1>《九章算术注》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：刘徽</span>
                        <span className={styles.time}>时间：三国时期魏国（约220-265年）</span>
                    </div>
                    <p>
                        三国时期魏国的数学家。他对《九章算术》进行了解释和补充，提出了许多重要的数学概念，是中国古代数学的奠基之作。为后世数学研究提供了重要的理论基础，对古代数学的传承和发展起到了关键的作用，推动了中国古代数学的创新与发展。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>对《九章算术》进行了注释和补充，提出了许多重要的数学概念。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>为中国古代数学的发展做出了重要贡献，对后世数学理论的完善和创新产生了重要影响。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对中国古代数学的发展产生了深远影响，成为研究中国古代数学的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.3}>
                <div className={styles.worksItemText}>
                    <h1>《缀术》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：祖冲之</span>
                        <span className={styles.time}>时间：南北朝时期（约429-500年）</span>
                    </div>
                    <p>
                        南北朝时期的著名数学家和天文学家。此书主要是对古代数学内容的补充和整理，尤其在圆周率的计算上有重要贡献，展现了中国古代数学的高超水平，为后世数学的发展提供了重要的参考，为后世数学计算技术的创新提供了重要的理论支持。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>对古代数学内容的补充和整理，尤其在圆周率的计算上有重要贡献。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>为中国古代数学的发展做出了重要贡献，对后世数学的发展产生了重要影响。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对中国古代数学的发展产生了重要影响，成为研究中国古代数学的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.4}>
                <div className={styles.worksItemText}>
                    <h1>《算经十书》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：朱震亨</span>
                        <span className={styles.time}>时间：元代（约1300年）</span>
                    </div>
                    <p>
                        元代数学家。该书是中国古代十本主要算学经典的汇编，包含了古代数学的各个方面，对数学知识的系统整理和传承具有重要的价值，为后世数学的研究和学习提供了系统的资料，为后世数学教育的发展提供了重要的参考。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>汇编了中国古代十本主要算学经典，包括算术、代数、几何等多个方面。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>对中国古代数学知识的系统整理和传承产生了重要影响。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对后世数学的研究和学习产生了重要影响，成为研究中国古代数学的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.5}>
                <div className={styles.worksItemText}>
                    <h1>《黄帝九章算经细草》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：王继升</span>
                        <span className={styles.time}>时间：宋代（约12世纪）</span>
                    </div>
                    <p>
                        此书是对《九章算术》进行详细注解的著作。目的是帮助理解《九章算术》的具体内容和方法，为学习和研究古代数学提供了重要的参考，对古代数学的教育和传播起到了积极的推动作用，为后世数学教育的创新提供了重要的理论支持。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>对《九章算术》进行了详细注解，帮助理解和学习古代数学。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>为中国古代数学的教育和传播做出了重要贡献，对后世数学教育产生了重要影响。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对中国古代数学的教育和传播产生了重要影响，成为研究中国古代数学的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.6}>
                <div className={styles.worksItemText}>
                    <h1>《数书九章》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：秦九韶</span>
                        <span className={styles.time}>时间：南宋时期（约1247年）</span>
                    </div>
                    <p>
                        南宋数学家。这本书是《九章算术》的另一版本，包含了对古代数学问题的深入讨论，尤其在代数和方程解法方面有重要贡献，展现了中国古代数学在理论和应用方面的高度成就，为后世数学理论的创新提供了重要的理论基础。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>对古代数学问题进行了深入讨论，尤其在代数和方程解法方面有重要贡献。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>为中国古代数学的发展做出了重要贡献，对后世数学理论的创新产生了重要影响。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对中国古代数学的发展产生了重要影响，成为研究中国古代数学的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.7}>
                <div className={styles.worksItemText}>
                    <h1>《四元玉鉴》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：朱世杰</span>
                        <span className={styles.time}>时间：元代（约1303年）</span>
                    </div>
                    <p>
                        元代数学家。这本书涉及到四元代数运算、方程解法等内容，是中国古代代数的经典著作。展现了中国古代数学在代数领域的高深造诣，对后世代数学的发展产生了深远的影响，为后世数学理论的完善和创新提供了重要的理论支持。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>详细记载了四元代数运算和方程解法等内容。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>为中国古代数学的发展做出了重要贡献，对后世数学理论的完善和创新产生了重要影响。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对中国古代数学的发展产生了重要影响，成为研究中国古代数学的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.8}>
                <div className={styles.worksItemText}>
                    <h1>《几何原本》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：欧几里得</span>
                        <span className={styles.time}>时间：古希腊时期（约公元前300年）</span>
                    </div>
                    <p>
                        古希腊数学家，成书于公元前3世纪。是古希腊数学家欧几里得所著的几何学经典之一，讲解了几何学的基本原理和定理，是西方数学的基石之一。对世界数学的发展产生了深远的影响，为几何学的研究和发展奠定了坚实的基础，推动了全球数学理论的创新与发展。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>详细讲解了几何学的基本原理和定理。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>为几何学的研究和发展奠定了坚实的基础，推动了全球数学理论的创新与发展。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对世界数学的发展产生了深远影响，成为研究几何学的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>
        </motion.div>
    );
};

const Technology = () => {
    const controls = useAnimation();
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1
    });

    useEffect(() => {
        if (inView) {
            controls.start("visible");
        }
    }, [controls, inView]);

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={staggerContainer}
        >
            <BookCard delay={0.1}>
                <div className={styles.worksItemText}>
                    <h1>《考工记》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：周礼（或称《周官》中的一部分）</span>
                        <span className={styles.time}>时间：春秋战国时期（约前5世纪）</span>
                    </div>
                    <p>
                        成书于春秋战国时期。主要记载了古代工艺、建筑、制造等领域的规范和技艺，是中国古代工艺技术的经典之一。对研究古代工艺技术具有重要的价值，为后世工艺技术的发展提供了宝贵的参考，为后世工艺技术的创新提供了重要的理论支持。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>详细记载了古代工艺、建筑、制造等领域的规范和技艺。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>为中国古代工艺技术的发展提供了宝贵的参考，为后世工艺技术的创新提供了重要的理论支持。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对中国古代工艺技术的发展产生了重要影响，成为研究中国古代工艺技术的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.2}>
                <div className={styles.worksItemText}>
                    <h1>《墨经》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：墨子</span>
                        <span className={styles.time}>时间：战国时期（约前475-391年）</span>
                    </div>
                    <p>
                        战国时期著名的哲学家、军事家和工匠。墨经是墨子及其门徒的学说集，涉及哲学、物理学、工程学等领域，包含了很多关于技术和工艺的内容。展现了古代工匠的精神和智慧，对后世科学技术的发展产生了深远的影响，为后世科学技术的创新提供了重要的理论基础。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>涉及哲学、物理学、工程学等领域，包含了很多关于技术和工艺的内容。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>为中国古代科学技术的发展提供了重要的理论基础，展现了古代工匠的精神和智慧。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对中国古代科学技术的发展产生了重要影响，成为研究中国古代科学技术的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.3}>
                <div className={styles.worksItemText}>
                    <h1>《营造法式》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：李诫</span>
                        <span className={styles.time}>时间：北宋时期（约1100年）</span>
                    </div>
                    <p>
                        北宋时期的工匠和建筑师。此书是中国古代建筑工程的经典之作，详细讲述了建筑、结构、木工等方面的技术，为后世建筑研究和实践提供了宝贵的资料，对古代建筑技术的传承和发展起到了重要的作用，为后世建筑技术的创新提供了重要的理论支持。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>详细讲述了建筑、结构、木工等方面的技术。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>为中国古代建筑技术的发展提供了宝贵的参考，为后世建筑技术的创新提供了重要的理论支持。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对中国古代建筑技术的发展产生了重要影响，成为研究中国古代建筑技术的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.4}>
                <div className={styles.worksItemText}>
                    <h1>《天工开物》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：宋应星</span>
                        <span className={styles.time}>时间：明代（1637年）</span>
                    </div>
                    <p>
                        明代科学家，成书于17世纪。详细记录了当时中国各类生产工艺和技术，内容涉及到机械、农业、化学等多个领域，被誉为中国古代科技的百科全书。对研究古代科技具有极高的价值，为后世科学技术的研究提供了丰富的资料，为后世科学技术的创新提供了重要的理论基础。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>详细记录了当时中国各类生产工艺和技术，内容涉及到机械、农业、化学等多个领域。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>为中国古代科学技术的发展提供了丰富的资料，为后世科学技术的创新提供了重要的理论基础。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对中国古代科学技术的发展产生了重要影响，成为研究中国古代科学技术的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.5}>
                <div className={styles.worksItemText}>
                    <h1>《鲁班经》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：传统上认为是鲁班所著，但具体作者已无法考证</span>
                        <span className={styles.time}>时间：春秋时期（约前5世纪）</span>
                    </div>
                    <p>
                        鲁班是春秋时期的著名工匠，这本书主要包含了与木工和建筑相关的技巧和工艺，有着深厚的文化和历史背景。对传承古代工艺技术具有重要意义，为后世工匠提供了宝贵的技术指导，为后世工艺技术的创新提供了重要的理论支持。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>主要包含了与木工和建筑相关的技巧和工艺。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>为中国古代工艺技术的发展提供了宝贵的技术指导，为后世工艺技术的创新提供了重要的理论支持。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对中国古代工艺技术的发展产生了重要影响，成为研究中国古代工艺技术的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>
        </motion.div>
    );
};

const OtherScience = () => {
    const controls = useAnimation();
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1
    });

    useEffect(() => {
        if (inView) {
            controls.start("visible");
        }
    }, [controls, inView]);

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={staggerContainer}
        >
            <BookCard delay={0.1}>
                <div className={styles.worksItemText}>
                    <h1>《周易》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：周文王、孔子等</span>
                        <span className={styles.time}>时间：成书于西周时期（约前11世纪）</span>
                    </div>
                    <p>
                        成书于西周时期。作为中国古代最重要的经典之一，又称《易经》，其内容主要涉及哲学、卜筮、天地自然等领域。周文王创作了《周易》初稿，而孔子则在其基础上进行了解释与阐述。对中国哲学和文化的发展产生了深远的影响，是中华文化的源头活水，对后世的哲学、文学、艺术等产生了深远的影响，为后世文化创新提供了重要的理论基础。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>主要涉及哲学、卜筮、天地自然等领域。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>对中国哲学和文化的发展产生了深远影响，是中华文化的源头活水。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对后世的哲学、文学、艺术等产生了深远影响，为后世文化创新提供了重要的理论基础。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.2}>
                <div className={styles.worksItemText}>
                    <h1>《三命通会》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：万民英</span>
                        <span className={styles.time}>时间：明代（约1592年）</span>
                    </div>
                    <p>
                        明代命理学家。此书是命理学的经典著作之一，主要讲解了八字命理、四柱命理等内容，集大成了中国传统的命理学理论。对研究中国古代命理学具有重要的参考价值，为后世命理学的研究提供了系统的理论基础，为后世命理学的创新提供了重要的理论支持。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>主要讲解了八字命理、四柱命理等内容。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>为中国古代命理学的发展提供了系统的理论基础，为后世命理学的研究产生了重要影响。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对中国古代命理学的发展产生了重要影响，成为研究中国古代命理学的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.3}>
                <div className={styles.worksItemText}>
                    <h1>《穷通宝鉴》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：邵雍</span>
                        <span className={styles.time}>时间：北宋时期（约1070年）</span>
                    </div>
                    <p>
                        北宋著名的易学家。此书内容融合了命理学、易学和占卜，探讨了天地万物的相互关系，并在此基础上提出了哲学和预测的理论。为易学研究提供了独特的视角和方法，对后世易学的发展产生了深远的影响，为后世易学的创新提供了重要的理论支持。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>内容融合了命理学、易学和占卜，探讨了天地万物的相互关系，并在此基础上提出了哲学和预测的理论。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>为中国古代易学的发展提供了独特的视角和方法，对后世易学的发展产生了重要影响。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对中国古代易学的发展产生了重要影响，成为研究中国古代易学的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.4}>
                <div className={styles.worksItemText}>
                    <h1>《地理五诀》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：蔡元定</span>
                        <span className={styles.time}>时间：南宋时期（约12世纪）</span>
                    </div>
                    <p>
                        南宋时期的地理学家。此书是中国古代风水学经典之一，主要阐述了地理风水的五大法则，包括选址、布局、形势等。对研究中国古代地理观念和风水文化具有重要的意义，为后世风水学的研究提供了重要的理论依据，为后世风水学的创新提供了重要的理论支持。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>主要阐述了地理风水的五大法则，包括选址、布局、形势等。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>为中国古代风水文化的发展提供了重要的理论依据，为后世风水学的研究产生了重要影响。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对中国古代地理观念和风水文化的发展产生了重要影响，成为研究中国古代地理观念和风水文化的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.5}>
                <div className={styles.worksItemText}>
                    <h1>《梅花易数》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：邵雍</span>
                        <span className={styles.time}>时间：北宋时期（约1070年）</span>
                    </div>
                    <p>
                        北宋著名的易学家。此书是邵雍关于易学的一部重要著作，结合了《易经》中的卦象与数理，提出了一套系统的占卜方法。尤其是梅花易数在占卜中使用卦象与数字相结合，丰富了中国古代占卜术的理论和实践，为后世占卜学的发展提供了重要的参考，为后世占卜学的创新提供了重要的理论支持。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>结合了《易经》中的卦象与数理，提出了一套系统的占卜方法。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>为中国古代占卜术的发展提供了重要的参考，为后世占卜学的创新提供了重要的理论支持。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对中国古代占卜术的发展产生了重要影响，成为研究中国古代占卜术的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>

            <BookCard delay={0.6}>
                <div className={styles.worksItemText}>
                    <h1>《六壬神课》</h1>
                    <div className={styles.bookInfo}>
                        <span className={styles.author}>作者：吕洞宾（或称其弟子）</span>
                        <span className={styles.time}>时间：唐代（约7世纪）</span>
                    </div>
                    <p>
                        成书于唐代。是中国古代的占卜术之一，主要是通过"壬"字的象征来推算人事。它是以六个基本因素来推演事物，属于古代预测学和占卜术的重要典籍。对研究中国古代占卜文化具有重要的价值，为后世占卜学的研究提供了宝贵的资料，为后世占卜学的创新提供了重要的理论支持。
                    </p>
                    <div className={styles.bookDetails}>
                        <div className={styles.detailItem}>
                            <h3>主要内容</h3>
                            <p>主要是通过"壬"字的象征来推算人事。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>关键贡献</h3>
                            <p>为中国古代占卜文化的发展提供了宝贵的资料，为后世占卜学的创新提供了重要的理论支持。</p>
                        </div>
                        <div className={styles.detailItem}>
                            <h3>历史影响</h3>
                            <p>对中国古代占卜文化的发展产生了重要影响，成为研究中国古代占卜文化的重要参考。</p>
                        </div>
                    </div>
                </div>
            </BookCard>
        </motion.div>
    );
};

// 公共组件 - 书籍描述
const BookDescription = ({ children }) => {
    return (
        <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{
                scale: 1.01,
                textShadow: "0 1px 2px rgba(122, 78, 44, 0.1)",
                background: "linear-gradient(to right, rgba(122, 78, 44, 0.03), transparent, rgba(122, 78, 44, 0.03))",
                transition: { duration: 0.2 }
            }}
        >
            {children}
        </motion.p>
    );
};

const Works = () => {
    const [activeTab, setActiveTab] = useState(0);
    const [pageLoaded, setPageLoaded] = useState(false);
    const [bgcImage, setBgcImage] = useState('/山水1.jpg');
    const [bgcPosition, setBgcPosition] = useState({ x: 0, y: 0 });
    const bgcRef = useRef(null);

    useEffect(() => {
        // 页面加载动画
        setPageLoaded(true);

        // 背景视差效果
        const handleMouseMove = (e) => {
            if (bgcRef.current) {
                const { width, height } = bgcRef.current.getBoundingClientRect();
                const x = (e.clientX / width - 0.5) * 20;
                const y = (e.clientY / height - 0.5) * 20;
                setBgcPosition({ x, y });
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // 根据标签页改变背景图片
    useEffect(() => {
        const bgImages = [
            '/山水1.jpg',
            '/山水1.jpg',  // 农学
            '/山水2.jpg',  // 医学
            '/山水1.jpg',  // 天文学
            '/山水2.jpg',  // 数学
            '/山水1.jpg',  // 工学
            '/山水2.jpg',  // 其他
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