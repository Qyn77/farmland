import React from 'react';
import NavIndex from '../../components/nav/navIndex';
import './index.css';

const Effect = () => {
    return (
        <div className="page">
            <div className="nav">
                <NavIndex />
            </div>
            <div class="content">
                <div className="content-container">
                    <div className="left-content">
                        <h1 className="main-title">领先的外观<br />设计机构</h1>
                        <p className="subtitle">
                            欢迎来到植境，中国最顶尖的外观设计机构，
                            自2005年以来致力于打造舒适空间。
                        </p>
                        <button className="read-more-btn">了解更多</button>
                    </div>

                    <div className="right-content">
                        <div className="image-container">
                            {/* 图片将通过 CSS 背景添加 */}
                        </div>
                    </div>
                </div>
            </div>


            {/* 体验设计旅程部分 */}
            <div className="experience-section">
                <div className="experience-container">
                    <div className="experience-image-wrapper">
                        <img src="/山水1.jpg" alt="关于我们" className="about-picture" />
                    </div>
                    <div className="experience-content">
                        <h2 className="experience-title">与我们共同体验<br />设计之旅</h2>
                        <div className="experience-text">
                            <p>植境设计以客户需求为中心，将自然与建筑完美融合，通过创新理念与精湛工艺，为您带来独特的设计体验。每一个项目都是一次难忘的旅程，我们将与您共同探索、创造和实现理想中的空间。</p>
                            <p>从概念构思到最终落地，我们的设计团队精心打磨每一个细节，确保设计不仅美观，更具实用性与可持续性。无论是住宅改造还是商业空间，我们都能提供全方位的专业解决方案。</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* 服务展示区域 */}
            <div className="services-section">
                <div className="services-container">
                    <div className="services-header">
                        <div className="services-title-area">
                            <p className="services-label">服务项目</p>
                            <h2 className="services-title">高品质外观<br />设计解决方案</h2>
                        </div>
                        <div className="services-description">
                            <p>在植境，我们提供多种外观设计服务，让您的住宅或办公空间焕然一新。以下是我们团队常规提供的最受欢迎的服务项目。</p>
                        </div>
                    </div>

                    <div className="services-grid">
                        <div className="service-item">
                            <div className="service-number">01</div>
                            <h3 className="service-title">装饰美化</h3>
                            <p className="service-description">我们的装饰和涂漆服务将帮助您改造房屋，使其焕然一新并防止风化侵蚀。</p>
                            <div className="service-image service-image-1"></div>
                        </div>

                        <div className="service-item">
                            <div className="service-number">02</div>
                            <h3 className="service-title">项目规划</h3>
                            <p className="service-description">您可以完全依赖我们专业的项目规划服务，确保最佳的设计效果。</p>
                            <div className="service-image service-image-2"></div>
                        </div>

                        <div className="service-item">
                            <div className="service-number">03</div>
                            <h3 className="service-title">花园设计</h3>
                            <p className="service-description">我们设计定制花园和户外空间，完美契合您、您的家人和您的生活方式。</p>
                            <div className="service-image service-image-3"></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 历史时间线部分 */}
            <div className="history-section">
                <div className="history-container">
                    <h2 className="history-title">我们的历史</h2>
                    <div className="history-divider"></div>

                    <p className="history-intro">
                        植境设计从一家小型办公室发展成为业内领先品牌的历程充满了创新与坚持。
                        我们的设计理念始终围绕着将自然与建筑完美融合，为客户创造和谐舒适的生活空间。
                    </p>

                    <div className="timeline">
                        <div className="timeline-item">
                            <div className="timeline-date">2003年4月</div>
                            <div className="timeline-connector">
                                <div className="timeline-dot"></div>
                                <div className="timeline-line"></div>
                            </div>
                            <div className="timeline-content">
                                <h3 className="timeline-event-title">植境设计在北京成立</h3>
                                <p className="timeline-event-description">
                                    我们以三人团队开始，专注于小型住宅的外观设计项目，
                                    逐渐建立起独特的设计风格和良好的市场口碑。
                                </p>
                            </div>
                            <div className="timeline-image timeline-image-1"></div>
                        </div>

                        <div className="timeline-item">
                            <div className="timeline-date">2010年9月</div>
                            <div className="timeline-connector">
                                <div className="timeline-dot"></div>
                                <div className="timeline-line"></div>
                            </div>
                            <div className="timeline-content">
                                <h3 className="timeline-event-title">业务扩展与发展</h3>
                                <p className="timeline-event-description">
                                    公司团队扩展至30人，开始承接大型商业和公共空间项目，
                                    并在上海和深圳设立分支机构，将业务覆盖全国主要城市。
                                </p>
                            </div>
                            <div className="timeline-image timeline-image-2"></div>
                        </div>

                        <div className="timeline-item">
                            <div className="timeline-date">2021年3月</div>
                            <div className="timeline-connector">
                                <div className="timeline-dot"></div>
                            </div>
                            <div className="timeline-content">
                                <h3 className="timeline-event-title">十八周年庆与创新升级</h3>
                                <p className="timeline-event-description">
                                    我们成功完成了超过500个项目，引入数字化设计与可持续发展理念，
                                    获得多项国际设计大奖，成为行业标杆企业。
                                </p>
                            </div>
                            <div className="timeline-image timeline-image-3"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Effect;