import React, { useState } from 'react';
import NavIndex from '../../components/nav/navIndex';
import styles from './index.module.less';

const Overview = () => (
    <div className={styles.worksItem}>
        <div className={styles.worksItemText}>
            <h1>《云影徘徊处》</h1>
            <p>作者：李文</p>
            <p>
                暮色将山峦浸染成青黛色时，溪畔的卵石正在讲述地质纪年的密语。游云在山脊投下瞬息万变的印章，惊起一羽白鹭掠过水面，翅尖划破的波纹里荡漾着北宋山水的余韵。樵夫遗落的斗笠在芦苇丛中半浮半沉，苔痕正沿着篾条编织的经纬线缓慢生长，像极了古画卷上褪色的题跋。此时若俯耳贴地，或能听见岩层深处传来造山运动的低吟——那是时光将刹那定格为永恒的装帧术。
            </p>
        </div>
    </div>
);

const Agriculture = () => (
    <div className={styles.worksItem}>
        <div className={styles.worksItemText}>
            <h1>《齐民要术》</h1>
            <p>作者：贾思勰</p>
            <p>
                北魏时期最重要的农学著作，系统总结了北方地区的农业技术。全书共十卷，内容包括农作物栽培、园艺、畜牧、酿造等方面，是中国古代农学理论的集大成者。
            </p>
        </div>
    </div>
);

const Medicine = () => (
    <div className={styles.worksItem}>
        <div className={styles.worksItemText}>
            <h1>《伤寒杂病论》</h1>
            <p>作者：张仲景</p>
            <p>
                东汉末年最具影响力的医学著作，奠定了中医临床医学的基础。全书系统地论述了外感病和内科杂病的治疗原则和方法，创立了"辨证论治
            </p>
        </div>
    </div>
);

const Astronomy = () => (
    <div className={styles.worksItem}>
        <div className={styles.worksItemText}>
            <h1>《周髀算经》</h1>
            <p>作者：未知</p>
            <p>
                中国最早的天文数学著作之一，建立了完整的盖天说理论体系。全书详细记载了古代天文观测方法、日影测量技术，以及与之相关的数学计算方法。
            </p>
        </div>
    </div>
);

const Mathematics = () => (
    <div className={styles.worksItem}>
        <div className={styles.worksItemText}>
            <h1>《九章算术》</h1>
            <p>作者：未知（张苍、耿寿昌整理）</p>
            <p>
                汉代最重要的数学著作，奠定了中国古代数学的理论基础。全书共九章，系统地总结了古代数学的各个领域，包括面积计算、比例运算、方程求解等。
            </p>
        </div>
    </div>
);

const Technology = () => (
    <div className={styles.worksItem}>
        <div className={styles.worksItemText}>
            <h1>《天工开物》</h1>
            <p>作者：宋应星</p>
            <p>
                明代科学技术著作，被判为中国17世纪的工艺百科全书。全书详细记载了农业、手工业等各领域的生产技术，展现了明代工艺技术的最高水平。
            </p>
        </div>
    </div>
);

const OtherScience = () => (
    <div className={styles.worksItem}>
        <div className={styles.worksItemText}>
            <h1>《本草纲目》</h1>
            <p>作者：李时珍</p>
            <p>
                明代最具影响力的医药学著作，是中国古代本草学的集大成之作。全书收录药物1892种，记载药方11096个，建立了完整的药物分类系统。
            </p>
        </div>

    </div>
);

const Works = () => {
    const [activeTab, setActiveTab] = useState(0);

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

    return (
        <div className={styles.page}>
            <div className={styles.nav}><NavIndex /></div>
            <div className={styles.bgc}>
                <div>
                    <h1>作品展示</h1>
                    <p>清晨的阳光穿过薄雾，窗台上的绿萝悄悄舒展着新叶，空气里飘来邻居家烤面包的香气。</p>
                </div>
            </div>
            <div className={styles.content}>
                <div className={styles.tab}>
                    <ul>
                        {['概述', '农学', '医学', '天文学', '数学', '技术综合', '其他自然科学'].map((tab, index) => (
                            <li
                                key={index}
                                className={activeTab === index ? styles.active : ''}
                                onClick={() => handleTabClick(index)}
                            >
                                {tab}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className={`${styles.works} ${styles.fadeIn}`}>
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default Works;