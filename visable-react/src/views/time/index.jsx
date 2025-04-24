import React, { useState, useEffect, useRef } from 'react';
import styles from './time.module.less';
import NavIndex from '../../components/nav/navIndex';
import SplitText from '@/utils/text';

const Time = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeImage, setActiveImage] = useState('');
  const [isShow, setIsShow] = useState(false);
  const [isManualScroll, setIsManualScroll] = useState(false);
  const shellRef = useRef(null);
  const itemRefs = useRef([]);
  const scrollTimeout = useRef(null);

  const timelineItems = [
    {
      imgSrc: '/dynasty/sz.jpg',
      year: '前1600年-前256年',
      desc: '数学与天文学奠基时期，《商高算经》记载勾股定理雏形，《周髀算经》确立盖天说理论体系，《甲骨文》开创文字记录科技成就',
      dataText: '《商高算经》、《周髀算经》',
      works: [
        { name: '《商高算经》', info: '最早记载勾股定理的数学著作' },
        { name: '《周髀算经》', info: '我国现存最早的一部数学著作，确立盖天说理论' },
        { name: '《甲骨文》', info: '记录天象、气象等自然现象的占卜文字' },
        { name: '《诗经》', info: '含有丰富的天文、地理、植物、动物等自然知识' }
      ]
    },
    {
      imgSrc: '/dynasty/cq.jpg',
      year: '前770年-前221年',
      desc: '百家争鸣催生科技思想，《墨经》包含力学与光学原理，《考工记》规范手工业技术标准，《甘石星经》创立星象学',
      dataText: '《墨经》、《考工记》、《甘石星经》',
      works: [
        { name: '《墨经》', info: '记载了多种力学和光学原理，提出"光线直行"理论' },
        { name: '《考工记》', info: '我国最早的工艺技术专著，规范了手工业技术标准' },
        { name: '《甘石星经》', info: '最早的天文著作之一，记载了恒星观测资料' },
        { name: '《山海经》', info: '古代地理名著，记载了大量地理、动植物和矿物资源信息' }
      ]
    },
    {
      imgSrc: '/dynasty/xh.jpg',
      year: '前202年-8年',
      desc: '农业技术体系化发展，《氾胜之书》创立区田法耕作技术，《淮南万毕术》记录物理化学实验，《太初历》奠定历法学基础',
      dataText: '《氾胜之书》、《淮南万毕术》',
      works: [
        { name: '《氾胜之书》', info: '最早的农学著作之一，创立区田法耕作技术' },
        { name: '《淮南万毕术》', info: '记录了大量物理、化学实验和工艺技术' },
        { name: '《太初历》', info: '由邓平创制，确立了历法学的基本理论' },
        { name: '《汉书·律历志》', info: '系统记录了西汉时期的天文历法成就' }
      ]
    },
    {
      imgSrc: '/dynasty/dh.jpg',
      year: '25年-220年',
      desc: '数学与医学里程碑，《九章算术》形成完整数学体系，《伤寒杂病论》奠定临床医学基础，《灵宪》开创天文地理学理论',
      dataText: '《九章算术》、《伤寒杂病论》、《灵宪》',
      works: [
        { name: '《九章算术》', info: '我国古代最重要的数学著作，形成了完整的数学体系' },
        { name: '《伤寒杂病论》', info: '张仲景著，奠定了中医临床理论基础' },
        { name: '《灵宪》', info: '张衡著，系统阐述天体运行规律和宇宙结构' },
        { name: '《神农本草经》', info: '我国最早的药物学专著，记载365种药物' }
      ]
    },
    {
      imgSrc: '/dynasty/three.jpg',
      year: '220年-280年',
      desc: '数学理论重大突破，刘徽《九章算术注》首创割圆术，求得圆周率近似值3.1416，《陇西园志》开创植物栽培学',
      dataText: '《九章算术注》',
      works: [
        { name: '《九章算术注》', info: '刘徽著，首创割圆术，求得圆周率近似值3.1416' },
        { name: '《陇西园志》', info: '谢承著，我国最早的园艺专著' },
        { name: '《辞赋》', info: '曹植著，记载了大量天文物理观察现象' },
        { name: '《物理论》', info: '葛洪著，阐述自然物质变化规律' }
      ]
    },
    {
      imgSrc: '/dynasty/lj.jpg',
      year: '265年-420年',
      desc: '地理与化学发展时期，《南方草木状》开创植物分类学，《抱朴子》记载火药雏形，《肘后备急方》提出早期急救医学',
      dataText: '《南方草木状》、《抱朴子》',
      works: [
        { name: '《南方草木状》', info: '嵇含著，我国最早的植物学专著' },
        { name: '《抱朴子》', info: '葛洪著，记载了火药雏形的实验和炼丹术' },
        { name: '《肘后备急方》', info: '葛洪著，我国最早的急救医学专著' },
        { name: '《洞冥记》', info: '郭珮著，记载了大量的地理探索发现' }
      ]
    },
    {
      imgSrc: '/dynasty/wj.jpg',
      year: '220年-589年',
      desc: '农业科技集大成者，《齐民要术》系统总结北方农业技术，《水经注》创立综合地理学，《本草经集注》奠定药物学基础',
      dataText: '《齐民要术》、《水经注》、《本草经集注》',
      works: [
        { name: '《齐民要术》', info: '贾思勰著，系统总结了北方农业技术，古代农学百科全书' },
        { name: '《水经注》', info: '郦道元著，我国古代重要的地理著作' },
        { name: '《本草经集注》', info: '陶弘景著，奠定了中药学理论基础' },
        { name: '《南齐书·艺术传》', info: '首次记录了指南针在航海中的应用' }
      ]
    },
    {
      imgSrc: '/dynasty/sc.jpg',
      year: '581年-618年',
      desc: '医学理论体系完善，《诸病源候论》首次系统论述疾病病因与证候，《隋堤制》创立水利工程学，《黄帝内经太素》整理古医术',
      dataText: '《诸病源候论》',
      works: [
        { name: '《诸病源候论》', info: '巢元方著，首次系统论述疾病病因与证候' },
        { name: '《隋堤制》', info: '李春著，记录了大运河等水利工程的建设技术' },
        { name: '《黄帝内经太素》', info: '杨上善著，对《黄帝内经》的重要注解' },
        { name: '《颜氏家训》', info: '颜之推著，含有丰富的科技教育思想' }
      ]
    },
    {
      imgSrc: '/dynasty/td.jpg',
      year: '618年-907年',
      desc: '多元科技繁荣期，《茶经》建立茶学体系，《海药本草》引进海外药物知识，《开元占经》完善天文学理论，《新修本草》开创药物分类',
      dataText: '《茶经》、《海药本草》、《开元占经》',
      works: [
        { name: '《茶经》', info: '陆羽著，世界第一部茶叶专著' },
        { name: '《海药本草》', info: '李珣著，记录了海外引进的药物' },
        { name: '《开元占经》', info: '瞿昙悉达著，唐代最重要的天文著作' },
        { name: '《新修本草》', info: '苏敬等编撰，记载850种药物' }
      ]
    },
    {
      imgSrc: '/dynasty/wdsg.jpg',
      year: '907年-979年',
      desc: '物质理论研究突破，《化书》提出"虚化神，神化气"的物质转化理论，《泉志》研究货币铸造技术，《赵宋泉谱》开创钱币学',
      dataText: '《化书》',
      works: [
        { name: '《化书》', info: '淮南子著，提出了"虚化神，神化气"的物质转化理论' },
        { name: '《泉志》', info: '杜佑著，研究了货币铸造技术' },
        { name: '《赵宋泉谱》', info: '开创了中国钱币学研究' },
        { name: '《续汉书》', info: '司马光著，记录了大量天文历法资料' }
      ]
    },
    {
      imgSrc: '/dynasty/sd.jpg',
      year: '960年-1279年',
      desc: '科技巅峰时期，《梦溪笔谈》记载磁偏角发现，《武经总要》收录最早火药配方，《数书九章》创立代数学理论，《本草图经》建立药物图谱',
      dataText: '《梦溪笔谈》、《武经总要》、《数书九章》',
      works: [
        { name: '《梦溪笔谈》', info: '沈括著，记载了磁偏角发现等重大科学发现' },
        { name: '《武经总要》', info: '曾公亮著，收录了最早的火药兵器配方' },
        { name: '《数书九章》', info: '秦九韶著，创立了代数学理论' },
        { name: '《本草图经》', info: '苏颂著，首创药物图谱检索系统' }
      ]
    },
    {
      imgSrc: '/dynasty/yd.jpg',
      year: '1271年-1368年',
      desc: '农业技术革新，《王祯农书》首创农器图谱系统，《农桑辑要》确立官方农学标准，《饮膳正要》奠定营养学基础，《授时历》提高历法精度',
      dataText: '《王祯农书》、《农桑辑要》',
      works: [
        { name: '《王祯农书》', info: '王祯著，首创了农具图谱分类系统' },
        { name: '《农桑辑要》', info: '官方编撰，确立了农学技术标准' },
        { name: '《饮膳正要》', info: '忽思慧著，奠定了中国营养学基础' },
        { name: '《授时历》', info: '郭守敬设计，将历法精度提高到新水平' }
      ]
    },
    {
      imgSrc: '/dynasty/mc.jpg',
      year: '1368年-1644年',
      desc: '技术百科全书时代，《天工开物》详述300余项工艺，《本草纲目》建立药物分类体系，《农政全书》汇集农业技术，《徐霞客游记》开创地质考察',
      dataText: '《天工开物》、《本草纲目》、《农政全书》',
      works: [
        { name: '《天工开物》', info: '宋应星著，详述300余项工艺技术的"中国17世纪工艺百科全书"' },
        { name: '《本草纲目》', info: '李时珍著，收录药物1892种，建立了药物分类体系' },
        { name: '《农政全书》', info: '徐光启著，综合汇集了农业技术' },
        { name: '《徐霞客游记》', info: '徐霞客著，开创了实地地质考察方法' }
      ]
    },
    {
      imgSrc: '/dynasty/qd.jpg',
      year: '1636年-1912年',
      desc: '传统科技总结期，《畴人传》汇编历代科学家传记，《植物名实图考》完善植物分类，《本草纲目拾遗》补充药物研究，《授衣广训》总结纺织技术',
      dataText: '《畴人传》、《植物名实图考》',
      works: [
        { name: '《畴人传》', info: '阮元编，汇编了历代科学家的生平和贡献' },
        { name: '《植物名实图考》', info: '吴其濬著，记载了1714种植物' },
        { name: '《本草纲目拾遗》', info: '赵学敏著，补充了921种新药物' },
        { name: '《授衣广训》', info: '总结了中国传统纺织技术和工艺' }
      ]
    }
  ];

  // 生命周期
  useEffect(() => {
    // 立即激活第一张图片
    setActiveIndex(0);
    setActiveImage(timelineItems[0].imgSrc);

    // 初始化时间线
    initTimeline();
    itemRefs.current = itemRefs.current.slice(0, timelineItems.length);

    // 使用捕获阶段，确保我们能够尽早捕获滚动事件
    window.addEventListener('scroll', handleScroll, { passive: true, capture: true });
    window.addEventListener('keydown', handleKeyDown);

    // 初始加载时执行一次滚动处理以设置正确的激活卡片
    // 延迟执行确保DOM已完全渲染
    const timer = setTimeout(() => {
      // 如果页面不在顶部，滚动到顶部
      if (window.scrollY > 0) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }

      // 再次确保第一个卡片被激活
      setActiveIndex(0);
      setActiveImage(timelineItems[0].imgSrc);

      // 执行滚动处理
      handleScroll();
    }, 300);

    return () => {
      window.removeEventListener('scroll', handleScroll, { capture: true });
      window.removeEventListener('keydown', handleKeyDown);
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
      clearTimeout(timer);
    };
  }, []);

  // 初始化
  const initTimeline = () => {
    setActiveIndex(0);
    setActiveImage(timelineItems[0].imgSrc);
  };

  // 更新高亮状态，无论是滚动触发还是点击触发
  const updateActiveItem = (index) => {
    if (activeIndex !== index) {
      setActiveIndex(index);
      setActiveImage(timelineItems[index].imgSrc);
    }
  };

  // 滚动处理
  const handleScroll = () => {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    const windowHeight = window.innerHeight;
    setIsShow(scrollY > 100);

    // 如果是手动触发的滚动，不进行卡片检测
    if (isManualScroll) return;

    // 找到视窗中最靠近中心的卡片
    let minDistance = Infinity;
    let newActiveIndex = activeIndex;

    for (let i = 0; i < itemRefs.current.length; i++) {
      const itemRef = itemRefs.current[i];
      if (!itemRef) continue;

      // 使用 getBoundingClientRect 获取相对于视口的位置
      const rect = itemRef.getBoundingClientRect();

      // 计算元素中心点
      const elementMiddle = rect.top + rect.height / 2;

      // 视窗中心点
      const viewportMiddle = windowHeight / 2;

      // 计算距离
      const distance = Math.abs(elementMiddle - viewportMiddle);

      // 如果这个元素离视窗中心更近 (特殊处理西汉和三国卡片，给它们一些优势)
      if (distance < minDistance - (i === 2 ? 20 : 0) - (i === 4 ? 25 : 0)) {
        minDistance = distance;
        newActiveIndex = i;
      }
    }

    // 更新激活状态
    if (newActiveIndex !== activeIndex) {
      updateActiveItem(newActiveIndex);
    }
  };

  // 点击卡片处理
  const handleItemClick = (index) => {
    // 标记正在进行手动滚动
    setIsManualScroll(true);

    // 清除之前的超时
    if (scrollTimeout.current) {
      clearTimeout(scrollTimeout.current);
    }

    // 滚动到该卡片
    scrollToItem(index);

    // 设置超时，在滚动结束后恢复自动检测
    const delay = (index === 2 || index === 4) ? 1200 : 1000; // 西汉和三国卡片需要更长的延迟
    scrollTimeout.current = setTimeout(() => {
      setIsManualScroll(false);

      // 对于特殊卡片，确保它在滚动结束后被聚焦
      if (index === 2 || index === 4) {
        updateActiveItem(index);
      }
    }, delay);
  };

  // 滚动到指定卡片
  const scrollToItem = (index) => {
    // 直接更新当前激活的卡片
    updateActiveItem(index);

    const itemRef = itemRefs.current[index];
    if (itemRef) {
      // 获取元素位置
      const rect = itemRef.getBoundingClientRect();
      const scrollTop = window.scrollY || document.documentElement.scrollTop;

      // 计算目标滚动位置（使元素中心点对齐到视窗中心点）
      let targetScrollPosition;

      // 特殊处理西汉和三国卡片的位置
      if (index === 2) {
        // 将西汉卡片对齐到视窗上方1/3处
        const viewportThird = window.innerHeight / 3;
        targetScrollPosition = scrollTop + rect.top - viewportThird;
      } else if (index === 4) {
        // 将三国卡片对齐到视窗上方1/4处
        const viewportQuarter = window.innerHeight / 4;
        targetScrollPosition = scrollTop + rect.top - viewportQuarter;
      } else {
        const elementMiddle = rect.top + rect.height / 2;
        const viewportMiddle = window.innerHeight / 2;
        targetScrollPosition = scrollTop + elementMiddle - viewportMiddle;
      }

      // 确保滚动位置合理，不要超出页面范围
      targetScrollPosition = Math.max(0, targetScrollPosition);

      // 平滑滚动
      window.scrollTo({
        top: targetScrollPosition,
        behavior: 'smooth'
      });
    }
  };

  // 键盘导航
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (activeIndex > 0) {
        handleItemClick(activeIndex - 1);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (activeIndex < timelineItems.length - 1) {
        handleItemClick(activeIndex + 1);
      }
    }
  };

  // 返回顶部
  const scrollToTop = () => {
    setIsManualScroll(true);

    // 立即设置第一个卡片为激活状态
    setActiveIndex(0);
    setActiveImage(timelineItems[0].imgSrc);

    // 平滑滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (scrollTimeout.current) {
      clearTimeout(scrollTimeout.current);
    }

    scrollTimeout.current = setTimeout(() => {
      setIsManualScroll(false);
    }, 1000);
  };

  return (
    <div className={styles['time-page']}>
      <div className={styles.shell} style={{ backgroundImage: `url(${activeImage})` }} ref={shellRef}>
        <div className={styles.header}>
          <SplitText
            text="往昔先辈于自然万象寻规律，智慧薪火相传，照亮当代科研征途"
            className={styles.title}
            delay={20}
            animationFrom={{ opacity: 0, transform: 'translate3d(0,40px,0)' }}
            animationTo={{ opacity: 1, transform: 'translate3d(0,0,0)' }}
            easing="easeOutCubic"
          />
        </div>

        <div className={styles['timeline']}>
          {timelineItems.map((item, index) => (
            <div
              key={index}
              ref={el => itemRefs.current[index] = el}
              className={`${styles.item} ${activeIndex === index ? styles['item--active'] : ''}`}
              data-text={item.dataText}
              onClick={() => handleItemClick(index)}
              style={{ cursor: 'pointer' }}
            >
              <div className={styles['content']}>
                <img className={styles['img']} src={item.imgSrc} alt="" />
                <h2 className={styles['content-title']}>{item.year}</h2>
                <p className={styles['content-desc']}>{item.desc}</p>

                {activeIndex === index && (
                  <div className={styles['works-list']}>
                    {item.works.map((work, workIndex) => (
                      <div key={workIndex} className={styles['work-item']}>
                        <h4 className={styles['work-title']}>{work.name}</h4>
                        <p className={styles['work-info']}>{work.info}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {isShow && (
          <div className={styles.toTop}>
            <button className={styles['top-btn']} onClick={scrollToTop}>
              返回<br />
              顶部
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Time;