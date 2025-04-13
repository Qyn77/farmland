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
    /* 导航区域 */
    <div className={styles.page} style={{ margin: 0, padding: 0, backgroundColor: "#f4ece0" }}>
      <div className={styles.nav} style={{ margin: 0, padding: 0 }}>
        <NavIndex />
      </div>

      {/* 轮播图区域 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className={styles.swiperIndex}
        style={{ margin: 0, padding: 0 }}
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
                古代农学的智慧传承
              </motion.h2>
              <motion.p
                className={styles.paragraph}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.4 } }
                }}
              >
                中国古代农学著作如《齐民要术》、《农政全书》等，记录了丰富的农业生产技术与经验。这些智慧结晶不仅指导了古代农业生产，更为现代可持续农业提供了宝贵借鉴。从精耕细作到四季轮作，从水利灌溉到土壤改良，古人对自然规律的深刻理解与尊重，展现了中华民族与自然和谐共生的生态智慧，为解决当今农业发展面临的挑战提供了独特视角。
              </motion.p>
              <motion.div
                className={styles.signature}
                variants={{
                  hidden: { opacity: 0, scale: 0.8 },
                  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, delay: 0.6 } }
                }}
              >
                <img src="/path/to/signature.png" alt="古农印记" />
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
                传统医药的现代价值
              </motion.h2>
              <motion.p
                className={styles.journeyDescription}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.7 } }
                }}
              >
                《本草纲目》等中医药典籍承载着数千年的实践经验与理论体系，其中记载的药物知识、诊疗方法至今仍具有重要研究价值。在现代科技手段的辅助下，传统医药智慧正焕发新生。从中草药有效成分的提取到针灸理论的科学验证，传统医学知识正与现代医学相互融合，为人类健康事业贡献着独特力量。这一古老智慧体系，正在全球范围内获得越来越多的认可与应用。
              </motion.p>
              <motion.div
                className={styles.journeySign}
                variants={{
                  hidden: { opacity: 0, scale: 0.8 },
                  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, delay: 0.9 } }
                }}
              >
                <img src="/signature.png" alt="医道传承" />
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

      {/* 科技成果展示部分 */}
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
            古代科学著作分类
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
                icon: '🌿',
                title: '本草医药类',
                period: '先秦至清代',
                description: '记录药物知识、医理和诊疗方法的著作，如《神农本草经》、《本草纲目》等，是中医药学的理论基础。'
              },
              {
                icon: '🌾',
                title: '农学园艺类',
                period: '魏晋至明清',
                description: '记载农业技术与经验的著作，如《齐民要术》、《农政全书》等，体现了中国古代先进的农业生产智慧。'
              },
              {
                icon: '⚒️',
                title: '工艺技术类',
                period: '汉至明清',
                description: '记录手工业生产技术的著作，如《天工开物》、《考工记》等，展现了中国古代精湛的工艺制造水平。'
              },
              {
                icon: '🔭',
                title: '天文历法类',
                period: '先秦至清代',
                description: '记录天文观测与历法计算的著作，如《周髀算经》、《授时历》等，反映了古人对宇宙规律的探索。'
              },
              {
                icon: '🧮',
                title: '数学算法类',
                period: '汉至宋元',
                description: '记载数学理论与计算方法的著作，如《九章算术》、《算法统宗》等，奠定了中国传统数学体系。'
              },
              {
                icon: '📚',
                title: '百科全书类',
                period: '宋至清代',
                description: '综合记录各领域科学知识的著作，如《梦溪笔谈》、《农桑衣食撮要》等，是古代科学知识的集大成者。'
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