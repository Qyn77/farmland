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
      imgSrc: './朝代/商周.jpg',
      year: '前1600年-前256年',
      desc: '数学与天文学奠基时期，《商高算经》记载勾股定理雏形，《周髀算经》确立盖天说理论体系',
      dataText: '《商高算经》、《周髀算经》'
    },
    {
      imgSrc: './朝代/春秋战国.jpg',
      year: '前770年-前221年',
      desc: '百家争鸣催生科技思想，《墨经》包含力学与光学原理，《考工记》规范手工业技术标准',
      dataText: '《墨经》、《考工记》、《甘石星经》'
    },
    {
      imgSrc: './朝代/西汉.jpg',
      year: '前202年-8年',
      desc: '农业技术体系化发展，《氾胜之书》创立区田法耕作技术，《淮南万毕术》记录物理化学实验',
      dataText: '《氾胜之书》、《淮南万毕术》'
    },
    {
      imgSrc: './朝代/东汉.jpg',
      year: '25年-220年',
      desc: '数学与医学里程碑，《九章算术》形成完整数学体系，《伤寒杂病论》奠定临床医学基础',
      dataText: '《九章算术》、《伤寒杂病论》、《灵宪》'
    },
    {
      imgSrc: './朝代/三国.jpg',
      year: '220年-280年',
      desc: '数学理论重大突破，刘徽《九章算术注》首创割圆术，求得圆周率近似值3.1416',
      dataText: '《九章算术注》'
    },
    {
      imgSrc: './朝代/两晋.jpg',
      year: '265年-420年',
      desc: '地理与化学发展时期，《南方草木状》开创植物分类学，《抱朴子》记载火药雏形',
      dataText: '《南方草木状》、《抱朴子》'
    },
    {
      imgSrc: './朝代/魏晋南北朝.jpg',
      year: '220年-589年',
      desc: '农业科技集大成者，《齐民要术》系统总结北方农业技术，《水经注》创立综合地理学',
      dataText: '《齐民要术》、《水经注》、《本草经集注》'
    },
    {
      imgSrc: './朝代/隋代.jpg',
      year: '581年-618年',
      desc: '医学理论体系完善，《诸病源候论》首次系统论述疾病病因与证候',
      dataText: '《诸病源候论》'
    },
    {
      imgSrc: './朝代/唐代.jpg',
      year: '618年-907年',
      desc: '多元科技繁荣期，《茶经》建立茶学体系，《海药本草》引进海外药物知识',
      dataText: '《茶经》、《海药本草》、《开元占经》'
    },
    {
      imgSrc: './朝代/五代十国.jpg',
      year: '907年-979年',
      desc: '物质理论研究突破，《化书》提出"虚化神，神化气"的物质转化理论',
      dataText: '《化书》'
    },
    {
      imgSrc: './朝代/宋朝.jpg',
      year: '960年-1279年',
      desc: '科技巅峰时期，《梦溪笔谈》记载磁偏角发现，《武经总要》收录最早火药配方',
      dataText: '《梦溪笔谈》、《武经总要》、《数书九章》'
    },
    {
      imgSrc: './朝代/元.jpg',
      year: '1271年-1368年',
      desc: '农业技术革新，《王祯农书》首创农器图谱系统，《农桑辑要》确立官方农学标准',
      dataText: '《王祯农书》、《农桑辑要》'
    },
    {
      imgSrc: './朝代/明朝.jpg',
      year: '1368年-1644年',
      desc: '技术百科全书时代，《天工开物》详述300余项工艺，《本草纲目》建立药物分类体系',
      dataText: '《天工开物》、《本草纲目》、《农政全书》'
    },
    {
      imgSrc: './朝代/清朝.jpg',
      year: '1636年-1912年',
      desc: '传统科技总结期，《畴人传》汇编历代科学家传记，《植物名实图考》完善植物分类',
      dataText: '《畴人传》、《植物名实图考》'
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
      {isShow && (
        <div className={styles.toTop}>
          <button className={styles['top-btn']} onClick={scrollToTop}>
            返回<br />
            顶部
          </button>
        </div>
      )}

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
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Time;