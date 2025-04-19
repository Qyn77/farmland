import React from 'react';
import { motion } from 'framer-motion';
import styles from '../index.module.less';

// 农学作品组件
const Agriculture = () => {
  return (
    <motion.div className={`${styles.worksItem} ${styles.w}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className={styles.worksItemInner}>
        <div className={`${styles.worksItemText} ${styles.overview}`}>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            农学著作
          </motion.h1>
          <motion.div
            className={styles.bookInfo}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className={styles.author}>贾思勰</span>
            <span className={styles.time}>北魏末年</span>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            《齐民要术》是中国古代第一部完整的农书，总结了公元前5世纪至公元6世纪初期的农业经验，内容涉及农、林、牧、副、渔等多个方面，被誉为"古代百科全书"。书中详细记载了当时农作物栽培、农田水利、农产品加工、畜牧养殖等技术，对后世农业发展产生了深远影响。
          </motion.p>
          <div className={styles.bookDetails}>
            <motion.div
              className={styles.detailItem}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                transition: { duration: 0.2 }
              }}
            >
              <h3>影响</h3>
              <p>作为中国古代农学最高成就之一，《齐民要术》对中国古代农业技术的积累和传播有着不可替代的贡献，被翻译成多国语言，至今仍具有重要的参考价值。</p>
            </motion.div>
            <motion.div
              className={styles.detailItem}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                transition: { duration: 0.2 }
              }}
            >
              <h3>内容特点</h3>
              <p>全书共10卷92篇，内容包括农作物种植、园艺、畜牧、养蚕、酿造、食品加工等方面，并详细描述了24节气的农事安排，具有很高的实用性和科学性。</p>
            </motion.div>
            <motion.div
              className={styles.detailItem}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                transition: { duration: 0.2 }
              }}
            >
              <h3>地位</h3>
              <p>被誉为"世界农学史上的璀璨明珠"，是研究中国古代农业技术和农村经济的宝贵资料，对研究古代社会生活和文化演变也具有重要价值。</p>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// 医学作品组件
const Medicine = () => {
  return (
    <motion.div className={`${styles.worksItem} ${styles.w}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className={styles.worksItemInner}>
        <div className={`${styles.worksItemText} ${styles.overview}`}>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            医学著作
          </motion.h1>
          <motion.div
            className={styles.bookInfo}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className={styles.author}>李时珍</span>
            <span className={styles.time}>明朝</span>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            《本草纲目》是明代医药学家李时珍历时27年编著的一部本草著作，被誉为东方医学史上的伟大著作。全书收载药物1892种，记载方剂11096个，是中国古代最全面、系统的药物学专著，堪称中医药宝库的瑰宝。该书不仅在医药学方面具有重要意义，还对生物学、化学等自然科学的发展产生了深远影响。
          </motion.p>
          <div className={styles.bookDetails}>
            <motion.div
              className={styles.detailItem}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                transition: { duration: 0.2 }
              }}
            >
              <h3>创新点</h3>
              <p>李时珍创新性地建立了"纲目"分类法，将药物分为16部60类，打破了传统本草的分类方法，体现了系统分类学的思想。书中详细记录了药物的形态、产地、采集、炮制及功效等内容。</p>
            </motion.div>
            <motion.div
              className={styles.detailItem}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                transition: { duration: 0.2 }
              }}
            >
              <h3>科学价值</h3>
              <p>《本草纲目》收集了大量实践经验和科学观察结果，纠正了前人著作中的诸多错误，是中国古代科学研究的典范之作。书中关于人体解剖、生理病理等方面的描述，反映了当时医学科学的进步。</p>
            </motion.div>
            <motion.div
              className={styles.detailItem}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                transition: { duration: 0.2 }
              }}
            >
              <h3>国际影响</h3>
              <p>《本草纲目》先后被译成多种文字，传播到日本、朝鲜、东南亚等地，对世界医药学发展产生了重要影响。英国博物学家达尔文曾在《物种起源》中引用了这部著作。</p>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// 天文学作品组件
const Astronomy = () => {
  return (
    <motion.div className={`${styles.worksItem} ${styles.w}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className={styles.worksItemInner}>
        <div className={`${styles.worksItemText} ${styles.overview}`}>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            天文著作
          </motion.h1>
          <motion.div
            className={styles.bookInfo}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className={styles.author}>张衡</span>
            <span className={styles.time}>东汉</span>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            《灵宪》是东汉杰出的天文学家、数学家、发明家张衡所著的天文学专著，全面总结了汉代天文学成就。该书详细阐述了宇宙结构、天体运行规律等内容，提出了"浑天说"的宇宙模型，对后世天文学研究产生了深远影响。张衡还发明了世界上第一台地动仪，能够测定地震方位，展示了中国古代科学技术的高度成就。
          </motion.p>
          <div className={styles.bookDetails}>
            <motion.div
              className={styles.detailItem}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                transition: { duration: 0.2 }
              }}
            >
              <h3>宇宙观</h3>
              <p>张衡在《灵宪》中详细阐述了"浑天说"，认为天如鸡卵，地如鸡中黄，四面悬浮，天地间相去各一万里。这种宇宙模型比当时流行的"盖天说"更符合天象观测事实。</p>
            </motion.div>
            <motion.div
              className={styles.detailItem}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                transition: { duration: 0.2 }
              }}
            >
              <h3>天文成就</h3>
              <p>书中记录了恒星、行星、彗星等天体的运行规律，以及日月食的形成原理。张衡认为月亮本身不发光，只是反射太阳光，这一观点在当时是非常先进的。</p>
            </motion.div>
            <motion.div
              className={styles.detailItem}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                transition: { duration: 0.2 }
              }}
            >
              <h3>科学遗产</h3>
              <p>除《灵宪》外，张衡还发明了浑天仪和地动仪等科学仪器。浑天仪能模拟天体运行，是世界上最早的天文观测仪器之一；地动仪则是世界上最早的地震仪，能够探测远方地震并指示方向。</p>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// 数学作品组件
const Mathematics = () => {
  return (
    <motion.div className={`${styles.worksItem} ${styles.w}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className={styles.worksItemInner}>
        <div className={`${styles.worksItemText} ${styles.overview}`}>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            数学著作
          </motion.h1>
          <motion.div
            className={styles.bookInfo}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className={styles.author}>刘徽</span>
            <span className={styles.time}>三国时期</span>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            《九章算术注》是三国时期数学家刘徽对先秦时期数学经典《九章算术》的注解作品，被誉为中国古代数学的重要里程碑。刘徽在注解中引入了"割圆术"计算圆周率，是世界上最早应用极限思想的数学家之一。他还提出了"出入相补"原理，为后世数学发展奠定了基础。该书不仅对中国数学产生深远影响，也是世界数学史上的重要著作。
          </motion.p>
          <div className={styles.bookDetails}>
            <motion.div
              className={styles.detailItem}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                transition: { duration: 0.2 }
              }}
            >
              <h3>割圆术</h3>
              <p>刘徽首创的"割圆术"是计算圆周率的革命性方法。他通过将圆内接以96边形计算得出圆周率约为3.14，并认识到随着多边形边数的增加，其周长会无限接近圆周长，展现了早期的极限思想。</p>
            </motion.div>
            <motion.div
              className={styles.detailItem}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                transition: { duration: 0.2 }
              }}
            >
              <h3>数学思想</h3>
              <p>刘徽的"出入相补"原理是处理不规则图形面积的重要方法，这一思想类似于现代积分学的基本思想。他还在几何学、代数学等领域提出了许多创新性的见解和方法。</p>
            </motion.div>
            <motion.div
              className={styles.detailItem}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                transition: { duration: 0.2 }
              }}
            >
              <h3>历史地位</h3>
              <p>《九章算术注》使《九章算术》从一部实用算法集提升为具有理论体系的数学著作。刘徽强调数学证明的重要性，注重逻辑推理，使中国古代数学呈现出理论化、系统化的特点。</p>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// 工学作品组件
const Technology = () => {
  return (
    <motion.div className={`${styles.worksItem} ${styles.w}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className={styles.worksItemInner}>
        <div className={`${styles.worksItemText} ${styles.overview}`}>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            工学著作
          </motion.h1>
          <motion.div
            className={styles.bookInfo}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className={styles.author}>宋应星</span>
            <span className={styles.time}>明末清初</span>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            《天工开物》是明末清初科学家宋应星编著的一部综合性的科学技术著作，被誉为"中国17世纪的工艺百科全书"。全书详细记录了农业、手工业等各行各业的生产技术和工艺流程，插图丰富，文字生动，是研究中国古代科技史和经济史的重要资料。该书不仅在中国产生了广泛影响，还传播到日本、欧洲等地，成为中外文化交流的重要桥梁。
          </motion.p>
          <div className={styles.bookDetails}>
            <motion.div
              className={styles.detailItem}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                transition: { duration: 0.2 }
              }}
            >
              <h3>内容特色</h3>
              <p>《天工开物》全书共18篇，内容涵盖粮食作物种植、纺织、染色、制糖、制盐、制瓷、冶金、造纸、印刷等领域的生产技术。书中详细记录了各行业的工具、原料、工艺流程和技术诀窍。</p>
            </motion.div>
            <motion.div
              className={styles.detailItem}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                transition: { duration: 0.2 }
              }}
            >
              <h3>科学价值</h3>
              <p>作者以实证精神记录了当时的科学技术成就，不仅详细描述了生产过程，还尝试解释相关的科学原理，体现了中国古代朴素唯物主义的科学思想。书中多处内容在当时世界范围内都处于领先地位。</p>
            </motion.div>
            <motion.div
              className={styles.detailItem}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                transition: { duration: 0.2 }
              }}
            >
              <h3>国际影响</h3>
              <p>该书于1637年传入日本，随后被翻译成多种语言传播到欧洲。英国科学家李约瑟称其为"中国科学技术史上的里程碑"，法国汉学家伯希和评价其为"17世纪中国最有价值的著作之一"。</p>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// 其他科学作品组件
const OtherScience = () => {
  return (
    <motion.div className={`${styles.worksItem} ${styles.w}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className={styles.worksItemInner}>
        <div className={`${styles.worksItemText} ${styles.overview}`}>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            其他科学著作
          </motion.h1>
          <motion.div
            className={styles.bookInfo}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className={styles.author}>沈括</span>
            <span className={styles.time}>北宋</span>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            《梦溪笔谈》是北宋科学家沈括的一部综合性学术著作，涉及天文、地理、医药、数学、物理、生物等诸多领域，被英国科学史家李约瑟誉为"中国科学史上的里程碑"。全书共30卷，记录了大量科学观察和思考，反映了宋代科学技术的成就，对后世产生了深远影响。沈括在书中记录的许多科学发现领先于世界，充分展示了中国古代科学的卓越成就。
          </motion.p>
          <div className={styles.bookDetails}>
            <motion.div
              className={styles.detailItem}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                transition: { duration: 0.2 }
              }}
            >
              <h3>全面性</h3>
              <p>《梦溪笔谈》内容涵盖古代自然科学的各个领域，包括天文、气象、地质、生物、医药、数学、物理、化学、工程技术等，是中国古代最全面的科学著作之一。</p>
            </motion.div>
            <motion.div
              className={styles.detailItem}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                transition: { duration: 0.2 }
              }}
            >
              <h3>科学发现</h3>
              <p>沈括在书中记录了多项领先世界的科学发现，包括地磁偏角、真北与磁北的区别、化石形成理论、水准仪测量技术等。他对指南针、活字印刷术等重要发明也有独到见解。</p>
            </motion.div>
            <motion.div
              className={styles.detailItem}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                transition: { duration: 0.2 }
              }}
            >
              <h3>科学精神</h3>
              <p>沈括治学态度严谨，注重实证，反对迷信，体现了朴素唯物主义思想和科学精神。他常亲自观察、实验，并结合理论分析，是中国古代实验科学的杰出代表。</p>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export { Agriculture, Medicine, Astronomy, Mathematics, Technology, OtherScience };