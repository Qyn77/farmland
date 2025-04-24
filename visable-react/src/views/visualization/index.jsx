import React, { useEffect, useState, useRef } from 'react';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import 'echarts-wordcloud';
import { useNavigate } from 'react-router-dom';
import styles from './visualization.module.less';

// 导入数据
import {
  dynastyData,
  fieldData,
  keywordData,
  relationData,
  dynastyWorks,
  statsData,
  updatedStatsData
} from '../../data/visualization';

const Visualization = () => {
  const [loading, setLoading] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleString('zh-CN', { hour12: false }));
  const [refreshing, setRefreshing] = useState(false);
  const [dataVersion, setDataVersion] = useState(1);
  const [selectedDynasty, setSelectedDynasty] = useState('全部');
  const [showHistoricalContext, setShowHistoricalContext] = useState(false);
  const timeIntervalRef = useRef(null);
  const navigate = useNavigate();
  const [selectedAuthors, setSelectedAuthors] = useState([]);
  const [filteredRelationData, setFilteredRelationData] = useState(relationData);
  // 添加统计数据状态
  const [statsDisplayData, setStatsDisplayData] = useState(updatedStatsData);

  // 设置classicalColors - 调整为与浅米色背景(rgb(244, 236, 224))协调的配色
  const classicalColors = [
    '#8a4119', '#a26b39', '#bb765c', '#d6a391',
    '#5b6e34', '#6b7f44', '#879d65', '#a9be8c',
    '#4d6160', '#5e7271', '#738e8d', '#9cb4b3',
    '#93573a', '#b17d5c', '#cf9e7d', '#e5c4a8'
  ];

  // 水墨动画背景
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  // 古代文化装饰元素
  const culturalElements = [
    '道', '理', '气', '阴', '阳', '五行', '天人合一',
    '格物', '致知', '诚意', '正心', '修身',
    '仁', '义', '礼', '智', '信', '和', '中庸'
  ];

  // 刷新数据
  const refreshData = () => {
    if (refreshing) return;

    setRefreshing(true);

    // 模拟数据加载
    setTimeout(() => {
      setDataVersion(prev => prev + 1);
      setRefreshing(false);
    }, 1000);
  };

  // 返回上一级
  const goBack = () => {
    navigate(-1);
  };

  // 绘制水墨效果
  const drawInkEffect = () => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // 清空画布
    ctx.clearRect(0, 0, width, height);

    // 背景色 - 调整为与浅米色背景协调的颜色
    ctx.fillStyle = 'rgba(93, 75, 53, 0.02)';
    ctx.fillRect(0, 0, width, height);

    // 绘制水墨效果
    for (let i = 0; i < 5; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const radius = Math.random() * 100 + 50;
      const alpha = Math.random() * 0.05;

      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, `rgba(138, 65, 25, ${alpha})`);
      gradient.addColorStop(0.5, `rgba(91, 110, 52, ${alpha * 0.6})`);
      gradient.addColorStop(1, 'rgba(93, 75, 53, 0)');

      ctx.beginPath();
      ctx.fillStyle = gradient;
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // 循环动画
    animationRef.current = requestAnimationFrame(drawInkEffect);
  };

  useEffect(() => {
    // 加载完成
    setTimeout(() => setLoading(false), 800);

    // 监听全屏变化
    document.addEventListener('fullscreenchange', handleFullscreenChange);

    // 设置时间更新定时器
    timeIntervalRef.current = setInterval(() => {
      setCurrentTime(new Date().toLocaleString('zh-CN', { hour12: false }));
    }, 1000);

    // 初始化水墨动画
    if (canvasRef.current) {
      canvasRef.current.width = window.innerWidth;
      canvasRef.current.height = window.innerHeight;
      drawInkEffect();
    }

    // 窗口大小改变时重设画布尺寸
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };

    window.addEventListener('resize', handleResize);

    // 自动定时刷新数据 (每5分钟)
    const dataRefreshInterval = setInterval(() => {
      refreshData();
    }, 5 * 60 * 1000);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      if (timeIntervalRef.current) {
        clearInterval(timeIntervalRef.current);
      }

      // 清除动画
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', handleResize);
      clearInterval(dataRefreshInterval);
    };
  }, []);

  // 处理全屏变化
  const handleFullscreenChange = () => {
    setFullscreen(!!document.fullscreenElement);
  };

  // 切换全屏模式
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`全屏请求错误: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  // 筛选当前朝代的数据
  const getFilteredData = () => {
    if (selectedDynasty === '全部') {
      return {
        dynasty: dynastyData,
        field: fieldData,
        keyword: keywordData
      };
    }

    // 过滤出当前朝代的数据
    const dynasty = dynastyData.filter(d => d.name === selectedDynasty);

    // 这里是简单模拟，实际项目中应根据真实数据关联进行筛选
    const multiplier = dynasty.length > 0 ? dynasty[0].count / 10 : 1;

    const field = fieldData.map(f => ({
      ...f,
      value: Math.round(f.value * (0.5 + Math.random() * 0.7))
    }));

    const keyword = keywordData.map(k => ({
      ...k,
      value: Math.round(k.value * (0.5 + Math.random() * 0.7))
    }));

    return { dynasty, field, keyword };
  };

  // 获取当前筛选后的数据
  const filteredData = getFilteredData();

  // 获取所有作者
  const authors = relationData.nodes
    .filter(node => node.category === 0)
    .map(author => ({
      id: author.id,
      name: author.name,
      dynasty: author.dynasty
    }));

  // 筛选关系图谱数据
  const filterRelationData = () => {
    if (selectedAuthors.length === 0) {
      // 如果没有选择任何作者，显示全部数据
      setFilteredRelationData(relationData);
      return;
    }

    // 获取选中作者的ID
    const selectedAuthorIds = selectedAuthors.map(authorId => authorId);

    // 筛选出选中作者的节点和他们相关的作品节点
    let relatedWorkIds = [];
    const filteredLinks = relationData.links.filter(link => {
      // 如果连接的源节点是选中的作者
      if (selectedAuthorIds.includes(link.source)) {
        relatedWorkIds.push(link.target);
        return true;
      }
      return false;
    });

    // 所有需要显示的节点ID
    const displayNodeIds = [...selectedAuthorIds, ...relatedWorkIds];

    // 筛选节点
    const filteredNodes = relationData.nodes.filter(node =>
      displayNodeIds.includes(node.id)
    );

    // 更新筛选后的数据
    setFilteredRelationData({
      nodes: filteredNodes,
      links: filteredLinks
    });
  };

  // 处理作者选择变化
  const handleAuthorChange = (e) => {
    const value = e.target.value;
    let newSelectedAuthors;

    if (value === "all") {
      // 全选或取消全选
      newSelectedAuthors = selectedAuthors.length === authors.length ? [] : authors.map(author => author.id);
    } else if (value === "") {
      // 如果选择了"请选择作者"选项，保持当前选择不变
      return;
    } else if (value.startsWith("dynasty-")) {
      // 按朝代筛选
      const dynasty = value.replace("dynasty-", "");
      const authorIdsInDynasty = authors
        .filter(author => author.dynasty === dynasty)
        .map(author => author.id);

      // 如果该朝代的作者都已选中，则取消选择；否则全选
      const allSelected = authorIdsInDynasty.every(id => selectedAuthors.includes(id));

      if (allSelected) {
        // 取消选择该朝代的所有作者
        newSelectedAuthors = selectedAuthors.filter(id => !authorIdsInDynasty.includes(id));
      } else {
        // 添加该朝代的所有未选作者
        const currentSelected = new Set(selectedAuthors);
        authorIdsInDynasty.forEach(id => currentSelected.add(id));
        newSelectedAuthors = Array.from(currentSelected);
      }
    } else if (selectedAuthors.includes(value)) {
      // 如果已经选中，则取消选择
      newSelectedAuthors = selectedAuthors.filter(id => id !== value);
    } else {
      // 否则添加到选择中
      newSelectedAuthors = [...selectedAuthors, value];
    }

    setSelectedAuthors(newSelectedAuthors);
  };

  // 当所选作者变化时，更新关系图谱
  useEffect(() => {
    filterRelationData();
  }, [selectedAuthors]);

  // 柱状图配置
  const getDynastyBarOption = () => {
    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' }
      },
      grid: {
        left: '2%',
        right: '2%',
        bottom: '0%',
        top: '10%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: filteredData.dynasty.map(item => item.name),
        axisLabel: {
          fontFamily: 'STKaiti, KaiTi, "楷体", serif',
          interval: 0,
          rotate: filteredData.dynasty.length > 6 ? 30 : 0,
          color: '#5d4b35' // 更改为深色文字
        },
        axisLine: {
          lineStyle: {
            color: '#8a4119' // 更改为红棕色，与主题一致
          }
        }
      },
      yAxis: {
        type: 'value',
        name: '著作数量',
        nameTextStyle: {
          fontFamily: 'STKaiti, KaiTi, "楷体", serif',
          color: '#5d4b35', // 更改为深色文字
          padding: [0, 0, 0, 40]
        },
        axisLabel: {
          color: '#5d4b35' // 更改为深色文字
        },
        splitLine: {
          lineStyle: {
            color: 'rgba(138, 65, 25, 0.2)' // 更改为红棕色，透明度降低
          }
        },
        axisLine: {
          lineStyle: {
            color: '#8a4119' // 更改为红棕色
          }
        }
      },
      series: [
        {
          name: '著作数量',
          type: 'bar',
          data: filteredData.dynasty.map(item => item.count),
          itemStyle: {
            color: function (params) {
              return classicalColors[params.dataIndex % classicalColors.length];
            },
            shadowBlur: 10,
            shadowColor: 'rgba(93, 75, 53, 0.3)' // 更改阴影颜色
          },
          barWidth: '50%'
        }
      ]
    };
  };

  // 饼图配置
  const getFieldPieOption = () => {
    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        formatter: '{a} <br/>{b}: {c} ({d}%)'
      },
      legend: {
        orient: 'vertical',
        right: '3%',
        top: '30%',
        textStyle: {
          fontFamily: 'STKaiti, KaiTi, "楷体", serif',
          color: '#5d4b35' // 更改为深色文字
        },
        itemWidth: 12,
        itemHeight: 12
      },
      series: [
        {
          name: '学科领域',
          type: 'pie',
          radius: ['40%', '75%'],
          center: ['40%', '45%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 10,
            borderColor: 'rgba(93, 75, 53, 0.2)', // 更改为浅棕色，降低透明度
            borderWidth: 2,
            shadowBlur: 10,
            shadowColor: 'rgba(93, 75, 53, 0.3)' // 更改阴影颜色
          },
          label: {
            show: false,
            position: 'center'
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 16,
              fontWeight: 'bold',
              fontFamily: 'STKaiti, KaiTi, "楷体", serif',
              color: '#5d4b35' // 更改为深色文字
            }
          },
          labelLine: {
            show: false
          },
          data: filteredData.field,
          color: classicalColors
        }
      ]
    };
  };

  // 词云图配置
  const getWordCloudOption = () => {
    return {
      backgroundColor: 'transparent',
      tooltip: {
        show: true
      },
      series: [{
        type: 'wordCloud',
        shape: 'circle',
        left: 'center',
        top: 'center',
        width: '100%',
        height: '100%',
        right: null,
        bottom: null,
        sizeRange: [14, 50],
        rotationRange: [-90, 90],
        rotationStep: 45,
        gridSize: 8,
        drawOutOfBound: false,
        textStyle: {
          fontFamily: 'STKaiti, KaiTi, "楷体", serif',
          fontWeight: 'normal',
          color: function () {
            return classicalColors[Math.floor(Math.random() * classicalColors.length)];
          },
          shadowBlur: 10,
          shadowColor: 'rgba(93, 75, 53, 0.3)' // 更改阴影颜色
        },
        emphasis: {
          textStyle: {
            shadowBlur: 20,
            shadowColor: 'rgba(93, 75, 53, 0.5)' // 更改阴影颜色
          }
        },
        data: filteredData.keyword
      }]
    };
  };

  // 关系图谱配置 - 修改为使用筛选后的数据
  const getRelationGraphOption = () => {
    return {
      backgroundColor: 'transparent',
      tooltip: {
        formatter: '{b}'
      },
      legend: {
        data: ['学者', '著作'],
        orient: 'horizontal',
        bottom: 10,
        textStyle: {
          fontFamily: 'STKaiti, KaiTi, "楷体", serif',
          color: '#5d4b35'
        },
        itemWidth: 12,
        itemHeight: 12
      },
      series: [
        {
          type: 'graph',
          layout: 'force',
          animation: true,
          label: {
            show: true,
            position: 'right',
            formatter: '{b}',
            fontFamily: 'STKaiti, KaiTi, "楷体", serif',
            color: '#5d4b35'
          },
          draggable: true,
          data: filteredRelationData.nodes.map((node) => ({
            ...node,
            symbolSize: node.symbolSize || 30,
            category: node.category,
            itemStyle: {
              color: node.category === 0 ? '#8a4119' : '#5b6e34',
              shadowBlur: 10,
              shadowColor: 'rgba(93, 75, 53, 0.3)'
            }
          })),
          categories: [
            { name: '学者' },
            { name: '著作' }
          ],
          force: {
            repulsion: 300,
            edgeLength: 150,
            gravity: 0.1
          },
          edges: filteredRelationData.links.map((link) => ({
            ...link,
            lineStyle: {
              color: 'rgba(138, 65, 25, 0.6)',
              width: 2,
              curveness: 0.1
            }
          })),
          emphasis: {
            lineStyle: {
              width: 5
            }
          }
        }
      ]
    };
  };

  // 折线图配置
  const getTimelineOption = () => {
    const timeData = dynastyData.map(item => ({
      year: Math.floor((item.startYear + item.endYear) / 2),
      count: item.count
    })).sort((a, b) => a.year - b.year);

    let cumulativeData = [];
    let sum = 0;
    timeData.forEach(item => {
      sum += item.count;
      cumulativeData.push([item.year, sum]);
    });

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        formatter: function (params) {
          const data = params[0].data;
          return `时间: ${data[0]} 年<br/>累积著作数: ${data[1]}`;
        }
      },
      grid: {
        left: '0%',
        right: '10%',
        bottom: '0%',
        top: '10%',
        containLabel: true
      },
      xAxis: {
        type: 'value',
        name: '年份',
        axisLabel: {
          formatter: value => {
            return value < 0 ? Math.abs(value) + '公元前' : value;
          },
          fontFamily: 'STKaiti, KaiTi, "楷体", serif',
          color: '#5d4b35'
        },
        nameTextStyle: {
          fontFamily: 'STKaiti, KaiTi, "楷体", serif',
          color: '#5d4b35',
          padding: [5, 0, 0, 0]
        },
        splitLine: {
          lineStyle: {
            color: 'rgba(81, 99, 123, 0.4)'
          }
        },
        axisLine: {
          lineStyle: {
            color: '#51637b'
          }
        }
      },
      yAxis: {
        type: 'value',
        name: '累积著作数',
        nameTextStyle: {
          fontFamily: 'STKaiti, KaiTi, "楷体", serif',
          color: '#5d4b35',
          padding: [0, 0, 0, 40]
        },
        axisLabel: {
          color: '#5d4b35'
        },
        splitLine: {
          lineStyle: {
            color: 'rgba(81, 99, 123, 0.4)'
          }
        },
        axisLine: {
          lineStyle: {
            color: '#51637b'
          }
        }
      },
      series: [
        {
          name: '累积著作数',
          type: 'line',
          smooth: true,
          symbol: 'emptyCircle',
          symbolSize: 8,
          data: cumulativeData,
          lineStyle: {
            width: 3,
            color: '#8a4119'
          },
          itemStyle: {
            color: '#8a4119',
            shadowBlur: 10,
            shadowColor: 'rgba(138, 65, 25, 0.5)'
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(138, 65, 25, 0.8)' },
              { offset: 1, color: 'rgba(138, 65, 25, 0.1)' }
            ])
          }
        }
      ]
    };
  };

  // 处理朝代切换
  const handleDynastyChange = (dynasty) => {
    setSelectedDynasty(dynasty);
  };

  // 切换历史上下文显示
  const toggleHistoricalContext = () => {
    setShowHistoricalContext(!showHistoricalContext);
  };

  // 切换统计数据
  const toggleStatsData = () => {
    setStatsDisplayData(prev =>
      prev === statsData ? updatedStatsData : statsData
    );
  };

  return (
    <div className={styles.visualizationContainer} style={fullscreen ? { margin: 0 } : {}}>
      <canvas ref={canvasRef} className={styles.backgroundCanvas} />

      {/* 文化元素装饰 */}
      <div className={styles.culturalElements}>
        {culturalElements.map((element, index) => (
          <span
            key={index}
            className={styles.culturalElement}
            style={{
              left: `${Math.random() * 90 + 5}%`,
              top: `${Math.random() * 90 + 5}%`,
              opacity: Math.random() * 0.3 + 0.05,
              transform: `rotate(${Math.random() * 45 - 22.5}deg) scale(${Math.random() * 0.5 + 0.8})`,
              animationDelay: `${Math.random() * 5}s`
            }}
          >
            {element}
          </span>
        ))}
      </div>

      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.time} id="current-time">
            {currentTime}
          </div>
        </div>
        <h1 className={styles.title}>中国古代自然科学著作可视化大屏</h1>
        <div className={styles.headerRight}>
          <button
            className={styles.backBtn}
            onClick={goBack}
          >
            返回上一级
          </button>
          <button
            className={styles.refreshBtn}
            onClick={refreshData}
            disabled={refreshing}
          >
            {refreshing ? '更新中...' : '刷新数据'}
          </button>
          <button className={styles.fullscreenBtn} onClick={toggleFullscreen}>
            {fullscreen ? '退出全屏' : '全屏展示'}
          </button>
        </div>
      </div>

      {/* 朝代时间轴 */}
      <div className={styles.dynastyTimeline}>
        <div
          className={`${styles.dynastyItem} ${selectedDynasty === '全部' ? styles.selected : ''}`}
          onClick={() => handleDynastyChange('全部')}
        >
          <span className={styles.dynastyName}>全部</span>
        </div>
        {dynastyData.map((dynasty, index) => (
          <div
            key={index}
            className={`${styles.dynastyItem} ${selectedDynasty === dynasty.name ? styles.selected : ''}`}
            onClick={() => handleDynastyChange(dynasty.name)}
          >
            <span className={styles.dynastyName}>{dynasty.name}</span>
            <div className={styles.dynastyYearContainer}>
              <span className={styles.dynastyYear}>
                {Math.abs(dynasty.startYear)}-{Math.abs(dynasty.endYear)}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.dashboardContent}>
        <div className={styles.leftPanel}>
          <div className={styles.chartCard}>
            <div className={styles.cardDecoration}></div>
            <h3 className={styles.cardTitle}>各朝代著作数量</h3>
            {loading ? (
              <div className={styles.chartPlaceholder}>
                <span className={styles.placeholderText}>加载中...</span>
              </div>
            ) : (
              <ReactECharts
                option={getDynastyBarOption()}
                style={{ height: '95%', width: '100%' }}
                notMerge={true}
                className={styles.chartComponent}
              />
            )}
          </div>
          <div className={styles.chartCard}>
            <div className={styles.cardDecoration}></div>
            <h3 className={styles.cardTitle}>学科领域分布</h3>
            {loading ? (
              <div className={styles.chartPlaceholder}>
                <span className={styles.placeholderText}>加载中...</span>
              </div>
            ) : (
              <ReactECharts
                option={getFieldPieOption()}
                style={{ height: '95%', width: '100%' }}
                notMerge={true}
                className={styles.chartComponent}
              />
            )}
          </div>
        </div>

        <div className={styles.centerPanel}>
          {/* 统计卡片区域 */}
          <div className={styles.statsCards} onClick={toggleStatsData}>
            {statsDisplayData.map((stat, index) => (
              <div key={index} className={styles.statsCard}>
                <div className={styles.statsCardTopRight}></div>
                <div className={styles.statsCardBottomLeft}></div>
                <div className={styles.statsValue}>{stat.value}</div>
                <div className={styles.statsLabel}>{stat.label}</div>
                <div className={styles.statsProgress}>
                  <div className={styles.progressBar} style={{ width: `${stat.progressValue}%` }}></div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.chartCard} style={{ height: 'calc(100% - 165px)' }}>
            <div className={styles.cardDecoration}></div>

            {/* 使用新的布局结构 */}
            <div className={styles.cardHeader}>
              <div className={styles.cardTitleContainer}>
                <h3 className={styles.cardTitle}>学者与著作关系图谱</h3>

                {/* 添加作者筛选下拉菜单 */}
                <div className={styles.authorFilter}>
                  <select
                    className={styles.authorSelect}
                    value=""
                    onChange={handleAuthorChange}
                  >
                    <option value="">请选择作者</option>
                    <option value="all">{selectedAuthors.length === authors.length ? "取消全选" : "全选"}</option>
                    <optgroup label="按朝代筛选">
                      {[...new Set(authors.map(a => a.dynasty))].sort().map(dynasty => {
                        const authorIdsInDynasty = authors
                          .filter(author => author.dynasty === dynasty)
                          .map(author => author.id);
                        const allSelected = authorIdsInDynasty.every(id => selectedAuthors.includes(id));
                        const someSelected = authorIdsInDynasty.some(id => selectedAuthors.includes(id));

                        return (
                          <option
                            key={dynasty}
                            value={`dynasty-${dynasty}`}
                          >
                            {dynasty} {allSelected ? "✓" : (someSelected ? "..." : "")}
                          </option>
                        );
                      })}
                    </optgroup>
                    <optgroup label="作者列表">
                      {authors.map(author => (
                        <option
                          key={author.id}
                          value={author.id}
                        >
                          {selectedAuthors.includes(author.id) ? "✓ " : ""}{author.name}（{author.dynasty}）
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>
              </div>

              {/* 显示已选作者标签 */}
              <div className={styles.selectedAuthors}>
                {selectedAuthors.length > 0 ? (
                  authors
                    .filter(a => selectedAuthors.includes(a.id))
                    .sort((a, b) => a.dynasty.localeCompare(b.dynasty))
                    .map(author => (
                      <span key={author.id} className={styles.authorTag}>
                        {author.name}
                        <button
                          className={styles.removeAuthor}
                          onClick={() => setSelectedAuthors(selectedAuthors.filter(id => id !== author.id))}
                          title="移除"
                        >
                          ×
                        </button>
                      </span>
                    ))
                ) : (
                  <span className={styles.authorTagHint}>请选择作者以筛选图谱</span>
                )}
              </div>
            </div>

            {loading ? (
              <div className={styles.chartPlaceholder} style={{ height: '100%' }}>
                <span className={styles.placeholderText}>加载中...</span>
              </div>
            ) : (
              <ReactECharts
                option={getRelationGraphOption()}
                style={{ height: 'calc(100% - 70px)', width: '100%' }}  /* 调整高度以适应筛选区域 */
                notMerge={true}
                className={styles.chartComponent}
              />
            )}
          </div>
        </div>

        <div className={styles.rightPanel}>
          <div className={styles.chartCard}>
            <div className={styles.cardDecoration}></div>
            <h3 className={styles.cardTitle}>跨朝代著作发展脉络</h3>
            {loading ? (
              <div className={styles.chartPlaceholder}>
                <span className={styles.placeholderText}>加载中...</span>
              </div>
            ) : (
              <ReactECharts
                option={getTimelineOption()}
                style={{ height: '95%', width: '100%' }}
                notMerge={true}
                className={styles.chartComponent}
              />
            )}
          </div>
          <div className={styles.chartCard}>
            <div className={styles.cardDecoration}></div>
            <h3 className={styles.cardTitle}>经典著作关键词</h3>
            {loading ? (
              <div className={styles.chartPlaceholder}>
                <span className={styles.placeholderText}>加载中...</span>
              </div>
            ) : (
              <ReactECharts
                option={getWordCloudOption()}
                style={{ height: '95%', width: '100%' }}
                notMerge={true}
                className={styles.chartComponent}
              />
            )}
          </div>
        </div>

        {/* 历史上下文窗口 */}
        {showHistoricalContext && selectedDynasty !== '全部' && (
          <div className={styles.historicalContext}>
            <div className={styles.contextHeader}>
              <h3>{selectedDynasty}朝代代表性著作</h3>
              <button className={styles.closeBtn} onClick={toggleHistoricalContext}>×</button>
            </div>
            <div className={styles.contextContent}>
              {dynastyWorks[selectedDynasty]?.map((work, index) => (
                <div key={index} className={styles.workItem}>
                  <h4>{work.name} ({work.year < 0 ? Math.abs(work.year) + '前' : work.year}年)</h4>
                  <p><strong>作者:</strong> {work.author}</p>
                  <p><strong>类别:</strong> {work.category}</p>
                  <p><strong>意义:</strong> {work.significance}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 历史上下文按钮 */}
        {selectedDynasty !== '全部' && (
          <button
            className={styles.contextBtn}
            onClick={toggleHistoricalContext}
          >
            {showHistoricalContext ? '隐藏历史上下文' : '显示历史上下文'}
          </button>
        )}

        {/* 版本信息 */}
        <div className={styles.versionInfo}>
          数据版本: V{dataVersion}.0 | 最后更新: {new Date().toLocaleDateString('zh-CN')}
          {selectedDynasty !== '全部' && ` | 当前朝代: ${selectedDynasty}`}
        </div>
      </div>
    </div>
  );
};

export default Visualization;