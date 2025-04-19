import React from 'react';
import { motion } from 'framer-motion';
import styles from '../index.module.less';

const Statistics = () => {
  const stats = [
    {
      number: "8,400+",
      title: "已发现古代科技著作",
      description: "据不完全统计，中国古代科技著作超过8,400种，涵盖天文、医学、农学等多个领域"
    },
    {
      number: "36%",
      title: "医药类著作占比",
      description: "医药类古代科技著作约占总数的36%，是保存数量最多的科技著作类型"
    },
    {
      number: "42",
      title: "国家级珍贵古籍",
      description: "已有42部自然科学著作被列入《国家珍贵古籍名录》，受到最高级别保护"
    }
  ];

  return (
    <div className={styles.statisticsContainer}>
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          className={styles.statItem}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.2 }}
          whileHover={{
            y: -10,
            boxShadow: "0 15px 30px rgba(62, 40, 0, 0.15)",
            transition: { duration: 0.3 }
          }}
        >
          <motion.div
            className={styles.statNumber}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 + index * 0.2 }}
          >
            {stat.number}
          </motion.div>
          <motion.div
            className={styles.statTitle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 + index * 0.2 }}
          >
            {stat.title}
          </motion.div>
          <motion.div
            className={styles.statProgress}
            initial={{ width: 0 }}
            animate={{ width: "70%" }}
            transition={{ duration: 0.8, delay: 0.5 + index * 0.2 }}
          ></motion.div>
          <motion.div
            className={styles.statDescription}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 + index * 0.2 }}
          >
            {stat.description}
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};

export default Statistics; 