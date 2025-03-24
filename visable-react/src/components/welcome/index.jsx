import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './index.module.less';
import CloudAnimation from '../../components/CloudAnimation';
import SplitText from '@/utils/text';

const Welcome = () => {
  const navigate = useNavigate();
  const [showNext, setShowNext] = useState(false);

  const handleClick = () => {
    navigate('/home');
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNext(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={styles['home-page']} onClick={handleClick}>
      <div className={styles.nav}>
      </div>
      <div className={`${styles['content-layer']} ${styles['content-visible']}`}>
        <SplitText
          text="中国古典自然科学著作——千年智慧的科技之光"
          className={styles.text}
          animationFrom={{ opacity: 0, transform: 'translate3d(0,40px,0)' }}
          animationTo={{ opacity: 1, transform: 'translate3d(0,0,0)' }}
          easing="easeOutCubic"
          threshold={0.1}
          delay={120}
        />
      </div>
      <CloudAnimation />
      {showNext && (
        <div className={styles.next}>
          <SplitText
            text="点击任意地方继续  > > >"
            className={styles.text}
            animationFrom={{ opacity: 0, transform: 'translate3d(0,40px,0)' }}
            animationTo={{ opacity: 1, transform: 'translate3d(0,0,0)' }}
            easing="easeOutCubic"
            threshold={0.1}
            delay={10}
          />
        </div>
      )}
    </div>
  );
};

export default Welcome;
