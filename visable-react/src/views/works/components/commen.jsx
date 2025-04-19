import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import styles from '../index.module.less';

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

export { BookInfo, BookTitle, DetailItem, BookCard, BookDescription };