import React, { useRef, useEffect } from 'react';
import NavIndex from '../../components/nav/navIndex';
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
import { div } from 'framer-motion/client';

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
  },
  {
    id: 4,
    title: "《齐民要术》",
    author: "贾思勰 (约公元533-544)",
    period: "北魏",
    description: "中国现存最早的农书全本，记录了北方地区的农业技术和经验，包含农作物栽培、畜牧养殖、食品加工等内容。",
    impact: "为研究中国古代农业技术提供了珍贵资料，对日本、朝鲜等东亚国家农业技术传播有重要作用。",
    imageUrl: "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    title: "《梦溪笔谈》",
    author: "沈括 (1031-1095)",
    period: "北宋",
    description: "记录了宋代科学技术成就，涉及天文、地理、数学、物理、生物等多个领域，是中国科学史上的重要著作。",
    impact: "展现了宋代科技的发达水平，被英国学者李约瑟誉为\"中国科学史的里程碑\"。",
    imageUrl: "https://images.unsplash.com/photo-1532153955177-f59af40d6472?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    title: "《农桑辑要》",
    author: "司农司 (编)",
    period: "元朝",
    description: "元代官方编纂的农业技术指导书，内容包括耕作技术、水利灌溉、农具使用等，是古代农学的重要文献。",
    impact: "代表了元代农业技术的高度发展，对后世农业生产方式产生深远影响。",
    imageUrl: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  }
];

// 示例图片数据
const slides = [
  { id: 1, image: './山水1.jpg' },
  { id: 2, image: './山水2.jpg' },
  { id: 3, image: './山水1.jpg' },
  { id: 4, image: './山水2.jpg' },
];

// 定义新的中国古典科学著作影响数据
const scientificLegacy = [
  {
    title: "人物传承",
    icon: "👨‍🔬",
    description: "历代科学家的师承关系与学术传承，形成了中国科学发展的脉络，如李时珍与其父李言闻的医学传承，徐光启与利玛窦的科学交流等，推动了知识的代际积累与创新。",
    examples: ["李时珍家族医学传承", "徐光启与西方科学交流", "沈括对宋代科学的系统记录"]
  },
  {
    title: "域外传播",
    icon: "🌏",
    description: "中国古代科学著作通过丝绸之路、海上贸易路线及文化交流传播至国外，对世界科学发展产生了重要影响，如《本草纲目》、《天工开物》等被译为多国语言。",
    examples: ["《本草纲目》影响欧洲植物学", "《齐民要术》传入日韩", "《梦溪笔谈》被译为西方语言"]
  },
  {
    title: "当代应用",
    icon: "🔬",
    description: "古代科学著作中记载的知识在现代科研中仍具参考价值，如中医药古籍中的方剂被用于新药研发，古代农书中的生态农业理念用于现代可持续农业实践。",
    examples: ["本草药物成分提取与药物开发", "传统农法与有机农业结合", "古代工艺技术的现代转化应用"]
  },
  {
    title: "文化价值",
    icon: "🏛️",
    description: "这些著作不仅具有科学价值，更是中华文化的重要组成部分，体现了中国古人的哲学思想、伦理观念和审美情趣，对文学艺术、哲学思想产生了广泛影响。",
    examples: ["科学著作中的哲学观念", "技术描述中的诗文艺术", "实用知识与文化传统的融合"]
  }
];

// 科学著作特点数据
const bookFeatures = [
  {
    title: "实用性",
    description: "中国古代科学著作注重实用性，多为解决生产生活实际问题而作，如《齐民要术》详述农业技术，《伤寒杂病论》总结临床经验。"
  },
  {
    title: "经验性",
    description: "著作内容多来源于长期实践积累的经验，如《本草纲目》记录了大量药物使用经验，《梦溪笔谈》汇集了作者的亲身观察。"
  },
  {
    title: "系统性",
    description: "善于归纳总结，形成完整的知识体系，如《天工开物》系统介绍各种工艺技术，《九章算术》构建完整的算法体系。"
  },
  {
    title: "哲学性",
    description: "科学著作与哲学思想相结合，如中医典籍体现阴阳五行思想，农学著作反映天人合一理念，工艺著作展现道法自然观念。"
  }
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
  const [techContribRef, techContribInView] = useInView({ threshold: 0.2, triggerOnce: true });

  const classicBooksControls = useAnimation();
  const travelControls1 = useAnimation();
  const travelControls2 = useAnimation();
  const techContribControls = useAnimation();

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
    if (techContribInView) {
      techContribControls.start('visible');
    }
  }, [historyControls, historyInView, classicBooksControls, classicBooksInView, travelControls1, travelInView1, travelControls2, travelInView2, techContribControls, techContribInView]);

  return (
    <div className={styles.page} style={{ margin: 0, padding: 0, backgroundColor: "#f4ece0" }}>
      {/* 轮播图区域 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className={styles.swiperIndex}
        style={{ margin: 0, padding: 0, marginTop: '80px' }}
        onMouseEnter={() => swiperRef.current?.autoplay?.stop()}
        onMouseLeave={() => {
          if (swiperRef.current && swiperRef.current.autoplay && !swiperRef.current.autoplay.running) {
            swiperRef.current.autoplay.start();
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
            640: { slidesPerView: 1 },
            768: { slidesPerView: 1 },
            1024: { slidesPerView: 1 },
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
                style={{ filter: 'sepia(25%)' }}
              />
              <motion.ul
                className={styles.leftText}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
              >
                <li>
                  <h3>探索中华古代科技智慧</h3>
                  <p>
                    中国古代科技著作蕴含着先民智慧的结晶，从农业、医药到天文、工艺，展现出东方文明的璀璨光芒。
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
                        const targetIndex = slides.findIndex(s => s.id === slide.id);
                        if (swiperRef.current) {
                          swiperRef.current.slideToLoop(targetIndex);
                        }
                      }}
                      style={{ cursor: 'pointer' }}
                    >
                      <img
                        src={slide.image}
                        alt={`Banner ${slide.id}`}
                        className={styles.slideImage}
                        style={{ filter: 'sepia(25%)' }}
                      />
                    </motion.li>
                  ))
                }
              </motion.ul>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>

      {/* 中式装饰分隔符 */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '20px 0',
        padding: '10px 0'
      }}>
        <div style={{ height: '1px', backgroundColor: '#8a6642', flex: 1, maxWidth: '30%', opacity: 0.5 }}></div>
        <div style={{
          margin: '0 20px',
          fontSize: '24px',
          color: '#8a6642',
          display: 'flex',
          alignItems: 'center'
        }}>
          <span style={{ margin: '0 10px' }}>✦</span>
          <span style={{
            width: '12px',
            height: '12px',
            backgroundColor: '#8a6642',
            transform: 'rotate(45deg)',
            margin: '0 10px'
          }}></span>
          <span style={{ margin: '0 10px' }}>✦</span>
        </div>
        <div style={{ height: '1px', backgroundColor: '#8a6642', flex: 1, maxWidth: '30%', opacity: 0.5 }}></div>
      </div>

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
            style={{ fontFamily: '"STKaiti", "KaiTi", serif' }}
          >
            —— 经典著作 ——
          </motion.h2>
          <motion.div
            className={styles.sectionDivider}
            variants={{
              hidden: { opacity: 0, width: 0 },
              visible: { opacity: 1, width: "60px", transition: { duration: 0.8, delay: 0.3 } }
            }}
          ></motion.div>
        </div>

        <div className={styles.booksContainer}>
          {classicBooks.slice(0, 3).map((book, index) => (
            <motion.div
              key={book.id}
              className={styles.bookCard}
              custom={index}
              variants={cardAnimation}
              whileHover={{
                y: -5,
                boxShadow: "0 8px 20px rgba(97, 65, 36, 0.15)",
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
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 中式装饰分隔符 */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '20px 0',
        padding: '10px 0'
      }}>
        <div style={{ height: '1px', backgroundColor: '#8a6642', flex: 1, maxWidth: '30%', opacity: 0.5 }}></div>
        <div style={{
          margin: '0 20px',
          fontSize: '24px',
          color: '#8a6642',
          display: 'flex',
          alignItems: 'center'
        }}>
          <span style={{ margin: '0 10px' }}>✦</span>
          <span style={{
            width: '12px',
            height: '12px',
            backgroundColor: '#8a6642',
            transform: 'rotate(45deg)',
            margin: '0 10px'
          }}></span>
          <span style={{ margin: '0 10px' }}>✦</span>
        </div>
        <div style={{ height: '1px', backgroundColor: '#8a6642', flex: 1, maxWidth: '30%', opacity: 0.5 }}></div>
      </div>

      {/* 科学著作特点部分 */}
      <motion.section
        style={{
          padding: '80px 0',
          backgroundColor: '#f4ece0',
          backgroundImage: 'url("/path/to/rice-paper-bg.png")',
          backgroundSize: 'cover',
          position: 'relative'
        }}
        animate={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 50 }}
        transition={{ duration: 0.8 }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 15px' }}>
          <motion.h2
            style={{
              fontSize: '36px',
              textAlign: 'center',
              marginBottom: '15px',
              color: '#614124',
              fontFamily: '"STKaiti", "KaiTi", serif',
              position: 'relative',
              transform: 'translateX(-50%)',
              padding: '0 40px'
            }}
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
          >
            古代科学著作的特点
          </motion.h2>
          <motion.div
            style={{
              width: '60px',
              height: '3px',
              backgroundColor: '#8a6642',
              margin: '0 auto 50px',
              position: 'relative'
            }}
            animate={{ opacity: 1, width: '60px' }}
            initial={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <span style={{
              position: 'absolute',
              width: '5px',
              height: '5px',
              backgroundColor: '#8a6642',
              left: '-8px',
              top: '-1px'
            }}></span>
            <span style={{
              position: 'absolute',
              width: '5px',
              height: '5px',
              backgroundColor: '#8a6642',
              right: '-8px',
              top: '-1px'
            }}></span>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '30px' }}>
            {bookFeatures.map((feature, index) => (
              <motion.div
                key={index}
                style={{
                  backgroundColor: 'rgba(255, 245, 226, 0.8)',
                  padding: '40px',
                  borderRadius: '0',
                  boxShadow: '0 5px 15px rgba(97, 65, 36, 0.15)',
                  position: 'relative',
                  overflow: 'hidden',
                  border: '1px solid rgba(138, 102, 66, 0.3)'
                }}
                animate={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 30 }}
                transition={{ delay: 0.2 * index, duration: 0.5 }}
                whileHover={{
                  boxShadow: '0 10px 25px rgba(97, 65, 36, 0.25)',
                  transform: 'translateY(-5px)',
                  transition: { duration: 0.3 }
                }}
              >
                <h3 style={{
                  fontSize: '24px',
                  fontWeight: '700',
                  marginBottom: '20px',
                  color: '#614124',
                  position: 'relative',
                  fontFamily: '"STKaiti", "KaiTi", serif',
                  borderBottom: '1px solid #d9c7af',
                  paddingBottom: '10px'
                }}>
                  <span style={{ position: 'relative', zIndex: 2 }}>{feature.title}</span>
                </h3>
                <p style={{
                  fontSize: '16px',
                  lineHeight: '1.8',
                  color: '#614124',
                  fontFamily: '"FangSong", "STFangsong", serif'
                }}>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 卡片1 */}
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
                古代工艺的精妙技术
              </motion.h2>
              <motion.p
                className={styles.paragraph}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.4 } }
                }}
              >
                《天工开物》等古代工艺著作详细记录了中国古代冶金、制瓷、造纸、纺织等多领域的精湛技艺。这些工艺技术不仅在当时领先世界，更对后世产生深远影响。从青铜器铸造到瓷器烧制，从造纸术到印刷术，古代工匠们对材料特性的深刻理解与创新应用，展现了中华民族精巧的匠心智慧。这些珍贵的技术遗产，为研究古代科技发展提供了宝贵资料，也为现代工艺创新提供了独特启示。
              </motion.p>
              <motion.div
                className={styles.signature}
                variants={{
                  hidden: { opacity: 0, scale: 0.8 },
                  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, delay: 0.6 } }
                }}
              >
                <img src="/path/to/signature.png" alt="古匠印记" />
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

      {/* 卡片2 */}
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
                    transition: { duration: 0.3 }
                  }}
                />
                <motion.img
                  src="/山水2.jpg"
                  alt="Scenic Lake View 2"
                  className={`${styles.journeyPhoto} ${styles.journeyPhotoTwo}`}
                  whileHover={{
                    scale: 1.05,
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
                古代天文历法的奥秘
              </motion.h2>
              <motion.p
                className={styles.journeyDescription}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.7 } }
                }}
              >
                中国古代天文历法著作如《周髀算经》、《授时历》等，记录了古人对宇宙规律的深刻观察与理解。古代天文学家通过精密观测星象运行，创造了世界上最早的天文仪器和最精确的历法系统。从浑天仪到简仪，从二十四节气到干支纪年，古人对天象的敬畏与探索精神，促进了农业生产的发展，也奠定了中国传统时间观念的基础。这些天文智慧不仅指导着古代社会生活，也为现代天文学研究提供了珍贵的历史资料。
              </motion.p>
              <motion.div
                className={styles.journeySign}
                variants={{
                  hidden: { opacity: 0, scale: 0.8 },
                  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, delay: 0.9 } }
                }}
              >
                <img src="/signature.png" alt="天文传承" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* 中式装饰分隔符 */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '20px 0',
        padding: '10px 0'
      }}>
        <div style={{ height: '1px', backgroundColor: '#8a6642', flex: 1, maxWidth: '30%', opacity: 0.5 }}></div>
        <div style={{
          margin: '0 20px',
          fontSize: '24px',
          color: '#8a6642',
          display: 'flex',
          alignItems: 'center'
        }}>
          <span style={{ margin: '0 10px' }}>✦</span>
          <span style={{
            width: '12px',
            height: '12px',
            backgroundColor: '#8a6642',
            transform: 'rotate(45deg)',
            margin: '0 10px'
          }}></span>
          <span style={{ margin: '0 10px' }}>✦</span>
        </div>
        <div style={{ height: '1px', backgroundColor: '#8a6642', flex: 1, maxWidth: '30%', opacity: 0.5 }}></div>
      </div>

      {/* 古籍流传与影响部分 */}
      <motion.section
        ref={techContribRef}
        animate={techContribControls}
        initial="hidden"
        variants={fadeInUp}
        style={{
          padding: '80px 0',
          backgroundColor: '#f4ece0',
          backgroundImage: 'url("/path/to/rice-paper-bg.png")',
          backgroundSize: 'cover'
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 15px' }}>
          <motion.h2
            style={{
              fontSize: '36px',
              textAlign: 'center',
              marginBottom: '15px',
              color: '#614124',
              fontFamily: '"STKaiti", "KaiTi", serif',
              position: 'relative',
              transform: 'translateX(-50%)',
              padding: '0 40px'
            }}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
            }}
          >
            古籍流传与影响
          </motion.h2>
          <motion.div
            style={{
              width: '60px',
              height: '3px',
              backgroundColor: '#8a6642',
              margin: '0 auto 50px',
              position: 'relative'
            }}
            variants={{
              hidden: { opacity: 0, width: 0 },
              visible: { opacity: 1, width: '60px', transition: { duration: 0.8, delay: 0.3 } }
            }}
          >
            <span style={{
              position: 'absolute',
              width: '5px',
              height: '5px',
              backgroundColor: '#8a6642',
              left: '-8px',
              top: '-1px'
            }}></span>
            <span style={{
              position: 'absolute',
              width: '5px',
              height: '5px',
              backgroundColor: '#8a6642',
              right: '-8px',
              top: '-1px'
            }}></span>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px' }}>
            {[
              {
                icon: '🌏',
                title: '域外传播',
                period: '唐宋至明清',
                description: '中国古代科技著作通过丝绸之路、海上贸易和文化交流向世界各地传播，《本草纲目》等被译为多国语言，推动了世界科技发展。'
              },
              {
                icon: '👨‍👦',
                title: '学术传承',
                period: '历朝历代',
                description: '中国古代科学家通过师徒传授、家族传承和官学教育等方式，将科技知识代代相传，形成了独特的学术脉络和流派。'
              },
              {
                icon: '🔬',
                title: '现代应用',
                period: '近现代',
                description: '古代科技著作中的知识在现代仍有重要应用价值，传统农法、中医药理论和古代工艺技术等正被重新发掘和创新利用。'
              },
              {
                icon: '🏛️',
                title: '典籍保护',
                period: '现代',
                description: '通过数字化保存、修复古籍和建立专门图书馆等方式，珍贵的古代科技文献得到了有效保护和传承，便于更多人研究使用。'
              },
              {
                icon: '🧠',
                title: '思想影响',
                period: '历史长河',
                description: '古代科技著作中体现的"天人合一"、"道法自然"等思想理念，对中国传统文化产生深远影响，也为当代生态文明建设提供参考。'
              },
              {
                icon: '🌱',
                title: '创新启示',
                period: '当代',
                description: '古人的创新精神和解决问题的方法，为现代科技创新提供了宝贵启示，许多古代技术原理正被赋予新的生命力。'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                style={{
                  backgroundColor: 'rgba(255, 245, 226, 0.8)',
                  padding: '30px',
                  border: '1px solid rgba(138, 102, 66, 0.3)',
                  borderRadius: '0',
                  boxShadow: '0 5px 15px rgba(97, 65, 36, 0.15)',
                  position: 'relative',
                }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { delay: 0.2 * index, duration: 0.5 }
                  }
                }}
                whileHover={{
                  y: -10,
                  boxShadow: '0 15px 30px rgba(97, 65, 36, 0.25)',
                  transition: { duration: 0.3 }
                }}
              >
                <div style={{ fontSize: '48px', marginBottom: '20px', textAlign: 'center' }}>{item.icon}</div>
                <h3 style={{
                  fontSize: '22px',
                  fontWeight: '700',
                  marginBottom: '10px',
                  textAlign: 'center',
                  color: '#614124',
                  fontFamily: '"STKaiti", "KaiTi", serif',
                  borderBottom: '1px solid #d9c7af',
                  paddingBottom: '10px'
                }}>{item.title}</h3>
                <div style={{
                  color: '#614124',
                  marginBottom: '15px',
                  fontStyle: 'italic',
                  textAlign: 'center',
                  fontFamily: '"FangSong", "STFangsong", serif'
                }}>{item.period}</div>
                <p style={{
                  color: '#614124',
                  lineHeight: '1.8',
                  fontFamily: '"FangSong", "STFangsong", serif'
                }}>{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 中式装饰分隔符 */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '20px 0',
        padding: '10px 0'
      }}>
        <div style={{ height: '1px', backgroundColor: '#8a6642', flex: 1, maxWidth: '30%', opacity: 0.5 }}></div>
        <div style={{
          margin: '0 20px',
          fontSize: '24px',
          color: '#8a6642',
          display: 'flex',
          alignItems: 'center'
        }}>
          <span style={{ margin: '0 10px' }}>✦</span>
          <span style={{
            width: '12px',
            height: '12px',
            backgroundColor: '#8a6642',
            transform: 'rotate(45deg)',
            margin: '0 10px'
          }}></span>
          <span style={{ margin: '0 10px' }}>✦</span>
        </div>
        <div style={{ height: '1px', backgroundColor: '#8a6642', flex: 1, maxWidth: '30%', opacity: 0.5 }}></div>
      </div>
    </div>
  );
};

export default Home;