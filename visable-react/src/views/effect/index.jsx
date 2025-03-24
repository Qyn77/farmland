import React from 'react';
import NavIndex from '../../components/nav/navIndex';
import './index.css';

const People = () => {
    const toPage = () => {
        window.location.href = '/screen/index.html';
    };
    return (
        <div class="page">
            <div class="c1"><div><NavIndex />
            </div>
                <button onClick={toPage}>跳转可视化大屏 </button>
                </div>
        </div>

    );
};

export default People;