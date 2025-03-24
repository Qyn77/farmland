import React from 'react';
import NavIndex from '../../components/nav/navIndex';
import styles from './index.module.css';
const Experiment = () => {
    const boxes = [
        { image: '/山水1.jpg', text: 'Box 1' },
        { image: '/山水2.jpg', text: 'Box 2' },
        { image: '/山水1.jpg', text: 'Box 3' },
        { image: '/山水2.jpg', text: 'Box 4' },
    ]
    return (
        <div className={styles.page}>
            <div className={styles.nav}><NavIndex></NavIndex></div>
            <div className={styles.shell}>
                {boxes.map((box, index) => (
                    <div className={styles.box} key={index}>
                        <img src={box.image} alt={box.text} />
                        <span>{box.text}</span>
                    </div>
                ))}
            </div>
        </div>

    );
};

export default Experiment;