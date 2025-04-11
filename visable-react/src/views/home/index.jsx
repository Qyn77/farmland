import React, { useRef, useEffect } from 'react';
import NavIndex from '../../components/nav/navIndex';
import AiIndex from '../../components/ai/aiIndex';
import styles from './home.module.less';

import { useInView } from 'react-intersection-observer';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
// 导入Swiper核心和模块
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';

// 导入Swiper样式
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';

// 经典著作数据
const classicBooks = [
  {
    id: 1,
    title: "《本草纲目》",
    author: "李时珍 (1518-1593)",
    period: "明朝",
    description: "收录药物1892种，附方11096个，是世界医学史上的巨大成就。集16世纪以前中国药物学成就之大成，被达尔文誉为\"古代中国的百科全书\"。",
    impact: "对欧洲医学与药物学发展产生深远影响，被译为多国语言，推动了西方本草学的发展。",
    imageUrl: "https://images.unsplash.com/photo-1577037834769-203ceb59d0f0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "《天工开物》",
    author: "宋应星 (1587-1666)",
    period: "明朝",
    description: "详尽记述了中国古代农业和手工业生产技术，涵盖冶金、制瓷、造纸、纺织等多个领域，被誉为\"中国17世纪的工艺百科全书\"。",
    impact: "成为研究中国古代科技史的重要文献，对后世工艺技术发展产生重大推动作用。",
    imageUrl: "https://images.unsplash.com/photo-1589305233834-9d9921ffbe2a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "《农政全书》",
    author: "徐光启 (1562-1633)",
    period: "明朝",
    description: "中国古代最全面的农学著作之一，汇集了明代以前农业科技成就，涉及农田水利、农具改良、作物栽培等方面。",
    impact: "奠定了中国古代农学体系基础，对东亚农业发展产生重要影响，推动农业科学化进程。",
    imageUrl: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  }
];

// 示例图片数据
const slides = [
  { id: 1, image: './山水1.jpg' },
  { id: 2, image: './山水2.jpg' },
  { id: 3, image: './山水1.jpg' },
  { id: 4, image: './山水2.jpg' },
];
const Home = () => {
  const swiperRef = useRef(null);
  const [currentSlides, setCurrentSlides] = React.useState(slides);
  const [historyRef, historyInView] = useInView({ threshold: 0.2, triggerOnce: true });
  const historyControls = useAnimation();

  // 为各个部分创建视图监测
  const [classicBooksRef, classicBooksInView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [travelRef1, travelInView1] = useInView({ threshold: 0.2, triggerOnce: true });
  const [travelRef2, travelInView2] = useInView({ threshold: 0.2, triggerOnce: true });

  const classicBooksControls = useAnimation();
  const travelControls1 = useAnimation();
  const travelControls2 = useAnimation();

  // 定义滚动动画控制
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  // 定义卡片动画
  const cardAnimation = {
    hidden: { opacity: 0, y: 30 },
    visible: i => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.7,
        ease: "easeOut"
      }
    })
  };

  // 定义图片动画
  const imgAnimation = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  // 文本动画
  const textAnimation = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: "easeOut" }
    }
  };

  // 添加useEffect来监控并触发动画
  useEffect(() => {
    if (historyInView) {
      historyControls.start('visible');
    }
    if (classicBooksInView) {
      classicBooksControls.start('visible');
    }
    if (travelInView1) {
      travelControls1.start('visible');
    }
    if (travelInView2) {
      travelControls2.start('visible');
    }
  }, [historyControls, historyInView, classicBooksControls, classicBooksInView, travelControls1, travelInView1, travelControls2, travelInView2]);

  return (
    /* 导航区域 */
    <div className={styles.page}>
      <div className={styles.nav}>
        <NavIndex />
      </div>

      {/* 轮播图区域 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className={styles.swiperIndex}
        onMouseEnter={() => swiperRef.current?.autoplay?.stop()} // 鼠标进入时停止轮播
        onMouseLeave={() => {
          if (swiperRef.current && swiperRef.current.autoplay && !swiperRef.current.autoplay.running) {
            swiperRef.current.autoplay.start(); // 鼠标离开时恢复轮播
          }
        }}
      >
        <Swiper
          className={styles.swiperContainer}
          modules={[Autoplay, Pagination, Navigation, EffectFade]}
          spaceBetween={0}
          centeredSlides={true}
          loop={true}
          effect="fade"
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => {
            const realIndex = swiper.realIndex;
            const newSlides = [];
            // 从当前激活的轮播图开始重新排列小图片数组
            for (let i = 0; i < slides.length; i++) {
              const index = (realIndex + i) % slides.length;
              newSlides.push(slides[index]);
            }
            setCurrentSlides(newSlides);
          }}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          breakpoints={{
            640: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 1,
            },
            1024: {
              slidesPerView: 1,
            },
          }}
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id} className={styles.swiperSlide}>
              <motion.img
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 8, ease: "easeOut" }}
                src={slide.image}
                alt={`Banner ${slide.id}`}
                className={styles.slideImage}
              />
              <motion.ul
                className={styles.leftText}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
              >
                <li>
                  <h3>EXPLORE A DIFFERENT WAY TO TRAVEL</h3>
                  <p>
                    自动售货机吞下第三枚硬币时，滚出来的橘子汽水罐身赫然印着十年前的生产日期。
                  </p>
                </li>
              </motion.ul>
              <motion.ul
                className={styles.smallImg}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5 }}
              >
                {
                  currentSlides.map((slide) => (
                    <motion.li
                      key={slide.id}
                      whileHover={{ scale: 1.1, transition: { duration: 0.3 } }}
                      onClick={() => {
                        // 点击小图片时，跳转到对应的轮播图
                        const targetIndex = slides.findIndex(s => s.id === slide.id);
                        if (swiperRef.current) {
                          // 使用slideToLoop方法处理循环模式下的索引计算
                          swiperRef.current.slideToLoop(targetIndex);
                        }
                      }}
                      style={{ cursor: 'pointer' }}
                    >
                      <img
                        src={slide.image}
                        alt={`Banner ${slide.id}`}
                        className={styles.slideImage}
                      />
                    </motion.li>
                  ))
                }
              </motion.ul>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>

      {/* 经典著作展示部分 */}
      <motion.section
        className={styles.classicBooksSection}
        ref={classicBooksRef}
        animate={classicBooksControls}
        initial="hidden"
        variants={fadeInUp}
      >
        <div className={styles.sectionHeader}>
          <motion.h2
            className={styles.sectionTitle}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
            }}
          >
            经典著作
          </motion.h2>
          <motion.div
            className={styles.sectionDivider}
            variants={{
              hidden: { opacity: 0, width: 0 },
              visible: { opacity: 1, width: "100%", transition: { duration: 0.8, delay: 0.3 } }
            }}
          ></motion.div>
        </div>

        <div className={styles.booksContainer}>
          {classicBooks.map((book, index) => (
            <motion.div
              key={book.id}
              className={styles.bookCard}
              custom={index}
              variants={cardAnimation}
              whileHover={{
                y: -10,
                boxShadow: "0 20px 30px rgba(0, 0, 0, 0.2)",
                transition: { duration: 0.3 }
              }}
            >
              <motion.div
                className={styles.bookImage}
                style={{ backgroundImage: `url(${book.imageUrl})` }}
                whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
              ></motion.div>
              <div className={styles.bookContent}>
                <h3 className={styles.bookTitle}>{book.title}</h3>
                <div className={styles.bookMeta}>
                  <span className={styles.bookAuthor}>{book.author}</span>
                  <span className={styles.bookPeriod}>{book.period}</span>
                </div>
                <p className={styles.bookDescription}>{book.description}</p>
                <div className={styles.bookImpact}>
                  <h4>历史影响</h4>
                  <p>{book.impact}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/*卡片1*/}
      <motion.section
        className={styles.travelSection1}
        ref={travelRef1}
        animate={travelControls1}
        initial="hidden"
        variants={fadeInUp}
      >
        <div className={styles.container}>
          <div className={styles.contentWrapper}>
            {/* 左侧文本部分 */}
            <motion.div
              className={styles.textSection}
              variants={textAnimation}
            >
              <motion.h2
                className={styles.title}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2 } }
                }}
              >
                EXPLORE A DIFFERENT WAY TO TRAVEL
              </motion.h2>
              <motion.p
                className={styles.paragraph}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.4 } }
                }}
              >
                Discover new cultures and have a wonderful rest with Backpack Story! Select the country you'd like to visit and provide our agents with estimated time – they'll find and offer the most suitable tours and hotels. During our work, we organize countless journeys for our clients. We started as a small tour bureau, and soon we expanded our offers list. Today we have valuable experience traveling and we can advise the most stunning resorts, cities, and countries to visit!!
              </motion.p>
              <motion.div
                className={styles.signature}
                variants={{
                  hidden: { opacity: 0, scale: 0.8 },
                  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, delay: 0.6 } }
                }}
              >
                <img src="/path/to/signature.png" alt="Megan Sinder" />
              </motion.div>
            </motion.div>
            {/* 右侧图片部分 */}
            <motion.div
              className={styles.imageSection}
              variants={imgAnimation}
            >
              <div className={styles.imageWrapper}>
                <motion.img
                  src="山水2.jpg"
                  alt="Scenic Lake View 1"
                  className={`${styles.image} ${styles.image1}`}
                  whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
                />
                <motion.img
                  src="/山水1.jpg"
                  alt="Scenic Lake View 2"
                  className={`${styles.image} ${styles.image2}`}
                  whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/*卡片2*/}
      <motion.section
        className={styles.journeySection}
        ref={travelRef2}
        animate={travelControls2}
        initial="hidden"
        variants={fadeInUp}
      >
        <div className={styles.journeyWrapper}>
          <div className={styles.journeyContent}>
            {/* 左侧图片部分 */}
            <motion.div
              className={styles.journeyImages}
              variants={{
                hidden: { opacity: 0, x: -30 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.7 } }
              }}
            >
              <div className={styles.journeyImageContainer}>
                <motion.img
                  src="/山水1.jpg"
                  alt="Scenic Lake View 1"
                  className={`${styles.journeyPhoto} ${styles.journeyPhotoOne}`}
                  whileHover={{
                    scale: 1.05,
                    rotate: -2,
                    transition: { duration: 0.3 }
                  }}
                />
                <motion.img
                  src="/山水2.jpg"
                  alt="Scenic Lake View 2"
                  className={`${styles.journeyPhoto} ${styles.journeyPhotoTwo}`}
                  whileHover={{
                    scale: 1.05,
                    rotate: 2,
                    transition: { duration: 0.3 }
                  }}
                />
              </div>
            </motion.div>
            {/* 右侧文本部分 */}
            <motion.div
              className={styles.journeyText}
              variants={{
                hidden: { opacity: 0, x: 30 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.7, delay: 0.3 } }
              }}
            >
              <motion.h2
                className={styles.journeyHeading}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.5 } }
                }}
              >
                EXPLORE A DIFFERENT WAY TO TRAVEL
              </motion.h2>
              <motion.p
                className={styles.journeyDescription}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.7 } }
                }}
              >
                Discover new cultures and have a wonderful rest with Backpack Story! Select the country you'd like to visit and provide our agents with estimated time—they'll find and offer the most suitable tours and hotels. During our work, we organize countless journeys for our clients. We started as a small tour bureau, and soon we expanded our offers list. Today we have valuable experience traveling and we can advise the most stunning resorts, cities, and countries to visit!!
              </motion.p>
              <motion.div
                className={styles.journeySign}
                variants={{
                  hidden: { opacity: 0, scale: 0.8 },
                  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, delay: 0.9 } }
                }}
              >
                <img src="/signature.png" alt="Megan Sinkler" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* 历史时间线部分 */}
      <motion.div
        className={styles['history-section']}
        ref={historyRef}
        animate={historyControls}
        initial="hidden"
        variants={fadeInUp}
      >
        <div className={styles['history-container']}>
          <motion.h2
            className={styles['history-title']}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
            }}
          >
            我们的历史
          </motion.h2>
          <motion.div
            className={styles['history-divider']}
            variants={{
              hidden: { opacity: 0, width: 0 },
              visible: { opacity: 1, width: 60, transition: { duration: 0.8 } }
            }}
          ></motion.div>

          <motion.p
            className={styles['history-intro']}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.3 } }
            }}
          >
            植境设计从一家小型办公室发展成为业内领先品牌的历程充满了创新与坚持。
            我们的设计理念始终围绕着将自然与建筑完美融合，为客户创造和谐舒适的生活空间。
          </motion.p>

          <div className={styles.timeline}>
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
                className={styles['timeline-item']}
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
                <div className={styles['timeline-date']}>{item.date}</div>
                <div className={styles['timeline-connector']}>
                  <motion.div
                    className={styles['timeline-dot']}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.6 + (index * 0.2), duration: 0.4 }}
                  ></motion.div>
                  <div className={styles['timeline-line']}></div>
                </div>
                <div className={styles['timeline-content']}>
                  <h3 className={styles['timeline-event-title']}>{item.title}</h3>
                  <p className={styles['timeline-event-description']}>{item.description}</p>
                </div>
                <motion.div
                  className={`${styles['timeline-image']} ${styles[item.imageClass]}`}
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

      {/* AI助手组件 */}
      <AiIndex />
    </div>
  );
};

export default Home;