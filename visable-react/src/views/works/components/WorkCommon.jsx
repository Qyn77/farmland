import React, { useState } from 'react';
import { motion } from 'framer-motion';
import styles from '../index.module.less';
import agricultureBooks from '../data/agricultureData';
import otherScienceBooks from '../data/otherScienceData';
import mathematicsBooks from '../data/mathematicsData';
import astronomyBooks from '../data/astronomyData';
import technologyBooks from '../data/technologyData';
import medicineBooks from '../data/medicineData';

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
            className={styles.mainTitle}
          >
            农学著作
          </motion.h1>

          <div className={styles.booksList}>
            {agricultureBooks.map((book, bookIndex) => (
              <motion.div
                key={`book-${book.id}`}
                className={styles.bookItem}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + (bookIndex * 0.1 > 1 ? 1 : bookIndex * 0.1) }}
              >
                <motion.h2 className={styles.bookTitle}>
                  {book.title}
                </motion.h2>
                <motion.div className={styles.bookInfo}>
                  <span className={styles.author}>{book.author}</span>
                  <span className={styles.time}>{book.period}</span>
                </motion.div>
                <motion.p className={styles.bookDescription}>
                  {book.description}
                </motion.p>
                <div className={styles.bookDetails}>
                  {book.details.map((detail, index) => (
                    <motion.div
                      key={`detail-${book.id}-${index}`}
                      className={styles.detailItem}
                      whileHover={{
                        scale: 1.03,
                        boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                        transition: { duration: 0.2 }
                      }}
                    >
                      <h3>{detail.title}</h3>
                      <p>{detail.content}</p>
                    </motion.div>
                  ))}
                </div>
                {bookIndex < agricultureBooks.length - 1 && (
                  <div className={styles.bookDivider}></div>
                )}
              </motion.div>
            ))}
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
            className={styles.mainTitle}
          >
            医学著作
          </motion.h1>

          <div className={styles.booksList}>
            {medicineBooks.map((book, bookIndex) => (
              <motion.div
                key={`book-${book.id}`}
                className={styles.bookItem}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + (bookIndex * 0.1 > 1 ? 1 : bookIndex * 0.1) }}
              >
                <motion.h2 className={styles.bookTitle}>
                  {book.title}
                </motion.h2>
                <motion.div className={styles.bookInfo}>
                  <span className={styles.author}>{book.author}</span>
                  <span className={styles.time}>{book.period}</span>
                </motion.div>
                <motion.p className={styles.bookDescription}>
                  {book.description}
                </motion.p>
                <div className={styles.bookDetails}>
                  {book.details.map((detail, index) => (
                    <motion.div
                      key={`detail-${book.id}-${index}`}
                      className={styles.detailItem}
                      whileHover={{
                        scale: 1.03,
                        boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                        transition: { duration: 0.2 }
                      }}
                    >
                      <h3>{detail.title}</h3>
                      <p>{detail.content}</p>
                    </motion.div>
                  ))}
                </div>
                {bookIndex < medicineBooks.length - 1 && (
                  <div className={styles.bookDivider}></div>
                )}
              </motion.div>
            ))}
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
            className={styles.mainTitle}
          >
            天文著作
          </motion.h1>

          <div className={styles.booksList}>
            {astronomyBooks.map((book, bookIndex) => (
              <motion.div
                key={`book-${book.id}`}
                className={styles.bookItem}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + (bookIndex * 0.1 > 1 ? 1 : bookIndex * 0.1) }}
              >
                <motion.h2 className={styles.bookTitle}>
                  {book.title}
                </motion.h2>
                <motion.div className={styles.bookInfo}>
                  <span className={styles.author}>{book.author}</span>
                  <span className={styles.time}>{book.period}</span>
                </motion.div>
                <motion.p className={styles.bookDescription}>
                  {book.description}
                </motion.p>
                <div className={styles.bookDetails}>
                  {book.details.map((detail, index) => (
                    <motion.div
                      key={`detail-${book.id}-${index}`}
                      className={styles.detailItem}
                      whileHover={{
                        scale: 1.03,
                        boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                        transition: { duration: 0.2 }
                      }}
                    >
                      <h3>{detail.title}</h3>
                      <p>{detail.content}</p>
                    </motion.div>
                  ))}
                </div>
                {bookIndex < astronomyBooks.length - 1 && (
                  <div className={styles.bookDivider}></div>
                )}
              </motion.div>
            ))}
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
            className={styles.mainTitle}
          >
            数学著作
          </motion.h1>

          <div className={styles.booksList}>
            {mathematicsBooks.map((book, bookIndex) => (
              <motion.div
                key={`book-${book.id}`}
                className={styles.bookItem}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + (bookIndex * 0.1 > 1 ? 1 : bookIndex * 0.1) }}
              >
                <motion.h2 className={styles.bookTitle}>
                  {book.title}
                </motion.h2>
                <motion.div className={styles.bookInfo}>
                  <span className={styles.author}>{book.author}</span>
                  <span className={styles.time}>{book.period}</span>
                </motion.div>
                <motion.p className={styles.bookDescription}>
                  {book.description}
                </motion.p>
                <div className={styles.bookDetails}>
                  {book.details.map((detail, index) => (
                    <motion.div
                      key={`detail-${book.id}-${index}`}
                      className={styles.detailItem}
                      whileHover={{
                        scale: 1.03,
                        boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                        transition: { duration: 0.2 }
                      }}
                    >
                      <h3>{detail.title}</h3>
                      <p>{detail.content}</p>
                    </motion.div>
                  ))}
                </div>
                {bookIndex < mathematicsBooks.length - 1 && (
                  <div className={styles.bookDivider}></div>
                )}
              </motion.div>
            ))}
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
            className={styles.mainTitle}
          >
            工学著作
          </motion.h1>

          <div className={styles.booksList}>
            {technologyBooks.map((book, bookIndex) => (
              <motion.div
                key={`book-${book.id}`}
                className={styles.bookItem}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + (bookIndex * 0.1 > 1 ? 1 : bookIndex * 0.1) }}
              >
                <motion.h2 className={styles.bookTitle}>
                  {book.title}
                </motion.h2>
                <motion.div className={styles.bookInfo}>
                  <span className={styles.author}>{book.author}</span>
                  <span className={styles.time}>{book.period}</span>
                </motion.div>
                <motion.p className={styles.bookDescription}>
                  {book.description}
                </motion.p>
                <div className={styles.bookDetails}>
                  {book.details.map((detail, index) => (
                    <motion.div
                      key={`detail-${book.id}-${index}`}
                      className={styles.detailItem}
                      whileHover={{
                        scale: 1.03,
                        boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                        transition: { duration: 0.2 }
                      }}
                    >
                      <h3>{detail.title}</h3>
                      <p>{detail.content}</p>
                    </motion.div>
                  ))}
                </div>
                {bookIndex < technologyBooks.length - 1 && (
                  <div className={styles.bookDivider}></div>
                )}
              </motion.div>
            ))}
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
            className={styles.mainTitle}
          >
            其他著作
          </motion.h1>

          <div className={styles.booksList}>
            {otherScienceBooks.map((book, bookIndex) => (
              <motion.div
                key={`book-${book.id}`}
                className={styles.bookItem}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + (bookIndex * 0.1 > 1 ? 1 : bookIndex * 0.1) }}
              >
                <motion.h2 className={styles.bookTitle}>
                  {book.title}
                </motion.h2>
                <motion.div className={styles.bookInfo}>
                  <span className={styles.author}>{book.author}</span>
                  <span className={styles.time}>{book.period}</span>
                </motion.div>
                <motion.p className={styles.bookDescription}>
                  {book.description}
                </motion.p>
                <div className={styles.bookDetails}>
                  {book.details.map((detail, index) => (
                    <motion.div
                      key={`detail-${book.id}-${index}`}
                      className={styles.detailItem}
                      whileHover={{
                        scale: 1.03,
                        boxShadow: "0 6px 20px rgba(62, 40, 0, 0.1)",
                        transition: { duration: 0.2 }
                      }}
                    >
                      <h3>{detail.title}</h3>
                      <p>{detail.content}</p>
                    </motion.div>
                  ))}
                </div>
                {bookIndex < otherScienceBooks.length - 1 && (
                  <div className={styles.bookDivider}></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export { Agriculture, Medicine, Astronomy, Mathematics, Technology, OtherScience };