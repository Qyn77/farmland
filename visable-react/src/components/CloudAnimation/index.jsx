import React, { useState, useEffect, useRef } from 'react';
import styles from './cloud.module.css';

const CloudAnimation = () => {
  const [spreadFactor, setSpreadFactor] = useState(0);
  const [lastMouseX, setLastMouseX] = useState(null);
  const cloudPageRef = useRef(null);
  const leftCloudsRef = useRef(null);
  const rightCloudsRef = useRef(null);

  useEffect(() => {
    setSpreadFactor(0);
    const startTime = Date.now();
    const duration = 1500;

    const animateSpread = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      setSpreadFactor(progress * 110);
      if (progress < 1) {
        requestAnimationFrame(animateSpread);
      }
    };
    requestAnimationFrame(animateSpread);
  }, []);

  const handleMouseMove = React.useCallback((event) => {
    if (!cloudPageRef.current) return;

    const currentMouseX = event.clientX;

    if (lastMouseX !== null) {
      const moveDirection = currentMouseX - lastMouseX;
      // 向左移动时云朵聚拢（spreadFactor减小），向右移动时云朵发散（spreadFactor增大）
      const sensitivity = 4; // 增加灵敏度
      const newFactor = Math.max(70, Math.min(110, spreadFactor + (moveDirection * sensitivity)));
      setSpreadFactor(newFactor);
    }

    setLastMouseX(currentMouseX);
  }, [lastMouseX, spreadFactor]);

  useEffect(() => {
    if (leftCloudsRef.current && rightCloudsRef.current) {
      const leftClouds = leftCloudsRef.current.querySelectorAll('li');
      const rightClouds = rightCloudsRef.current.querySelectorAll('li');

      leftClouds.forEach((cloud, index) => {
        const offset = (index + 1) * spreadFactor * -1.5;
        cloud.style.transform = `translateX(${offset}px)`;
        cloud.style.opacity = 1 - (spreadFactor / 200);
      });

      rightClouds.forEach((cloud, index) => {
        const offset = (index + 1) * spreadFactor * 1.5;
        cloud.style.transform = `translateX(${offset}px)`;
        cloud.style.opacity = 1 - (spreadFactor / 200);
      });
    }
  }, [spreadFactor]);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [handleMouseMove, lastMouseX]);

  return (
    <div className={styles.cloudPage} ref={cloudPageRef}>
      <ul className={styles.left} ref={leftCloudsRef}>
        <li><img src="cloud.png" alt="" /></li>
        <li><img className={styles.imgRotate} src="cloud.png" alt="" /></li>
        <li><img src="cloud.png" alt="" /></li>
        <li><img src="cloud.png" alt="" /></li>
      </ul>
      <ul className={styles.right} ref={rightCloudsRef}>
        <li><img src="cloud.png" alt="" /></li>
        <li><img className={styles.imgRotate} src="cloud.png" alt="" /></li>
        <li><img src="cloud.png" alt="" /></li>
        <li><img src="cloud.png" alt="" /></li>
      </ul>
    </div>
  );
};

export default CloudAnimation;