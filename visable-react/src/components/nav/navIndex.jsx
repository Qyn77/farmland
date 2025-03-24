import React from 'react';
import styles from './nav.module.less';
import { useNavigate, useLocation } from 'react-router-dom';

const NavIndex = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const getActiveClass = (path) => {
        return location.pathname === path ? styles.active : '';
    };
    const navigateTo = (path) => {
        navigate(path);
    };

    return (
        <nav className={styles['navigation-bar']}>
            <div className={styles.logo}>
                <span>中国古代自然科学著作</span>
            </div>
            <ul className={styles['nav-links']}>
                <li className={`${styles.navItem} ${getActiveClass('/home')}`} onClick={() => navigateTo('/home')}>
                    首页总览
                    <div className={styles.underline}></div>
                </li>
                <li className={`${styles.navItem} ${getActiveClass('/time')}`} onClick={() => navigateTo('/time')}>
                    发展历程
                    <div className={styles.underline}></div>
                </li>
                <li className={`${styles.navtype} ${getActiveClass('/works')}`} onClick={() => navigateTo('/works')}>
                    学科分类
                    <div className={styles.underline}></div>
                </li>
                <li className={`${styles.navItem} ${getActiveClass('/experiment')}`} onClick={() => navigateTo('/experiment')}>
                    互动实验
                    <div className={styles.underline}></div>
                </li>
                <li className={`${styles.navItem} ${getActiveClass('/effect')}`} onClick={() => navigateTo('/effect')}>
                    价值影响
                    <div className={styles.underline}></div>
                </li>
                <li className={styles.navItem} onClick={() => {
                    window.location.href = '/screen/index.html';
                }}>
                    数据统计
                    <div className={styles.underline}></div>
                </li>
            </ul>
        </nav>
    );
};

export default NavIndex;