import React, { useRef } from 'react';
import NavIndex from '../../components/nav/navIndex';
import styles from './home.module.less';
// 导入Swiper核心和模块
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

// 导入Swiper样式
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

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

  return (
    /* 导航区域 */
    <div className={styles.page}>
      <div className={styles.nav}>
        <NavIndex />
      </div>

      {/* 轮播图区域 */}
      <div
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
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={0}
          centeredSlides={true}
          loop={true}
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
              <img
                src={slide.image}
                alt={`Banner ${slide.id}`}
                className={styles.slideImage}
              />
              <ul className={styles.leftText}>
                <li>
                  <h3>EXPLORE A DIFFERENT WAY TO TRAVEL</h3>
                  <p>
                    自动售货机吞下第三枚硬币时，滚出来的橘子汽水罐身赫然印着十年前的生产日期。
                  </p>
                </li>
              </ul>
              <ul className={styles.smallImg}>
                {
                  currentSlides.map((slide) => (
                    <li
                      key={slide.id}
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
                    </li>
                  ))
                }
              </ul>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/*卡片1*/}
      <section className={styles.travelSection1}>
        <div className={styles.container}>
          <div className={styles.contentWrapper}>
            {/* 左侧文本部分 */}
            <div className={styles.textSection}>
              <h2 className={styles.title}>
                EXPLORE A DIFFERENT WAY TO TRAVEL
              </h2>
              <p className={styles.paragraph}>
                Discover new cultures and have a wonderful rest with Backpack Story! Select the country you’d like to visit and provide our agents with estimated time – they’ll find and offer the most suitable tours and hotels. During our work, we organize countless journeys for our clients. We started as a small tour bureau, and soon we expanded our offers list. Today we have valuable experience traveling and we can advise the most stunning resorts, cities, and countries to visit!!
              </p>
              <div className={styles.signature}>
                <img src="/path/to/signature.png" alt="Megan Sinder" />
              </div>
            </div>
            {/* 右侧图片部分 */}
            <div className={styles.imageSection}>
              <div className={styles.imageWrapper}>
                <img
                  src="山水2.jpg"
                  alt="Scenic Lake View 1"
                  className={`${styles.image} ${styles.image1}`}
                />
                <img
                  src="/山水1.jpg"
                  alt="Scenic Lake View 2"
                  className={`${styles.image} ${styles.image2}`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*卡片2*/}
      <section className={styles.journeySection}>
        <div className={styles.journeyWrapper}>
          <div className={styles.journeyContent}>
            {/* 左侧图片部分 */}
            <div className={styles.journeyImages}>
              <div className={styles.journeyImageContainer}>
                <img
                  src="/山水1.jpg"
                  alt="Scenic Lake View 1"
                  className={`${styles.journeyPhoto} ${styles.journeyPhotoOne}`}
                />
                <img
                  src="/山水2.jpg"
                  alt="Scenic Lake View 2"
                  className={`${styles.journeyPhoto} ${styles.journeyPhotoTwo}`}
                />
              </div>
            </div>
            {/* 右侧文本部分 */}
            <div className={styles.journeyText}>
              <h2 className={styles.journeyHeading}>
                EXPLORE A DIFFERENT WAY TO TRAVEL
              </h2>
              <p className={styles.journeyDescription}>
                Discover new cultures and have a wonderful rest with Backpack Story! Select the country you’d like to visit and provide our agents with estimated time—they’ll find and offer the most suitable tours and hotels. During our work, we organize countless journeys for our clients. We started as a small tour bureau, and soon we expanded our offers list. Today we have valuable experience traveling and we can advise the most stunning resorts, cities, and countries to visit!!
              </p>
              <div className={styles.journeySign}>
                <img src="/signature.png" alt="Megan Sinkler" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;