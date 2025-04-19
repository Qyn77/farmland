import React, { useState, useEffect, useRef, memo } from 'react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import * as echarts from 'echarts';
import styles from '../index.module.less';
import Statistics from './Statistics';

// 自定义图标组件，替代Ant Design图标
const BookIcon = () => (
  <svg viewBox="0 0 1024 1024" width="1em" height="1em" fill="currentColor">
    <path d="M832 64H192c-17.7 0-32 14.3-32 32v832c0 17.7 14.3 32 32 32h640c17.7 0 32-14.3 32-32V96c0-17.7-14.3-32-32-32zm-260 72h96v209.9L621.5 312 572 347.4V136zm220 752H232V136h280v296.9c0 3.3 1 6.6 3 9.3a15.9 15.9 0 0 0 22.3 3.7l83.8-59.9 81.4 59.4c2.7 2 6 3.1 9.4 3.1 8.8 0 16-7.2 16-16V136h64v752z" />
  </svg>
);

const HistoryIcon = () => (
  <svg viewBox="0 0 1024 1024" width="1em" height="1em" fill="currentColor">
    <path d="M536.1 273H488c-4.4 0-8 3.6-8 8v275.3c0 2.6 1.2 5 3.3 6.5l165.3 120.7c3.6 2.6 8.6 1.9 11.2-1.7l28.6-39c2.7-3.7 1.9-8.7-1.7-11.2L544.1 528.5V281c0-4.4-3.6-8-8-8zm219.8 75.2l156.8 38.3c5 1.2 9.9-2.6 9.9-7.7l.8-161.5c0-6.7-7.7-10.5-12.9-6.3L752.9 334.1a8 8 0 0 0 3 14.1zm-301.5-42.7l-156.8 38.3c-5 1.2-9.9-2.6-9.9-7.7l-.8-161.5c0-6.7 7.7-10.5 12.9-6.3l157.5 112.3c4.4 3.2 5.1 9.5 1.1 13a8.1 8.1 0 0 1-4 2.9zM512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z" />
  </svg>
);

const GlobalIcon = () => (
  <svg viewBox="0 0 1024 1024" width="1em" height="1em" fill="currentColor">
    <path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372zm5.6-532.7c53 0 89 33.8 93 83.4 0 2.8-2.4 5.3-5.6 5.3h-63.3c-3.1 0-5.6-2.4-5.6-5.3-2.2-23.6-19.3-41.5-41.1-41.5-32.8 0-57.7 25.4-57.7 57 0 31.5 24.9 57 57.7 57 17.9 0 33.8-7.9 45-20.7 1.3-1.6 4-2 5.8-.6l39.2 30.8c2.2 1.6 2.2 4.7 0 6.6-22.3 25.7-54.8 40.4-90 40.4-68.5 0-124-53.4-124-121.2S443.1 351.3 517.6 351.3zM408 660a60 60 0 1 1 0-120 60 60 0 0 1 0 120zm0-84c-13.8 0-24 10.2-24 24s10.2 24 24 24 24-10.2 24-24-10.2-24-24-24zm156 84a60 60 0 1 1 0-120 60 60 0 0 1 0 120zm0-84c-13.8 0-24 10.2-24 24s10.2 24 24 24 24-10.2 24-24-10.2-24-24-24zm156 84a60 60 0 1 1 0-120 60 60 0 0 1 0 120zm0-84c-13.8 0-24 10.2-24 24s10.2 24 24 24 24-10.2 24-24-10.2-24-24-24z" />
  </svg>
);

const ExperimentIcon = () => (
  <svg viewBox="0 0 1024 1024" width="1em" height="1em" fill="currentColor">
    <path d="M224 448c-52.9 0-96 43.1-96 96s43.1 96 96 96 96-43.1 96-96c0-2.1-.1-4.3-.2-6.4a96.01 96.01 0 0 0-47.3-82.2c-14.1-8.3-30.7-13.4-48.5-13.4zm320 0a96 96 0 1 0 0 192 96 96 0 0 0 0-192zm320 0a96 96 0 1 0 0 192 96 96 0 0 0 0-192zM661.5 758.9l39.6 39.6c3.1 3.1 8.2 3.1 11.3 0l39.6-39.6c3.1-3.1 3.1-8.2 0-11.3l-39.6-39.6a8.03 8.03 0 0 0-11.3 0l-39.6 39.6c-3.1 3.1-3.1 8.2 0 11.3zM610.8 827l26.4 47.2c2.1 3.7 6.7 5 10.4 2.9l48-27c3.7-2.1 5-6.8 2.8-10.4l-25.4-45.4c-2.1-3.7-6.8-5-10.5-2.9l-48.8 27.4c-3.7 2.1-5 6.7-2.9 10.4zM490.7 854c3.7 2.1 8.4.8 10.5-2.9l25.4-45.4c2.1-3.7.8-8.3-2.8-10.4l-48-27c-3.7-2.1-8.3-.8-10.4 2.9L439 818.5c-2.1 3.7-.8 8.3 2.9 10.4l48.8 25.1zm-82.2-26.4l39.6 39.6c3.1 3.1 8.2 3.1 11.3 0l39.6-39.6c3.1-3.1 3.1-8.2 0-11.3l-39.6-39.6a8.03 8.03 0 0 0-11.3 0l-39.6 39.6c-3.1 3.1-3.1 8.2 0 11.3zm-202.2-150l48.8-27.4c3.7-2.1 5-6.7 2.9-10.4l-26.4-47.2a7.97 7.97 0 0 0-10.4-2.9l-48 27c-3.7 2.1-5 6.8-2.8 10.4l25.4 45.4c2.1 3.8 6.7 5 10.5 3.1zm113-42.7l-39.6 39.6c-3.1 3.1-3.1 8.2 0 11.3l39.6 39.6c3.1 3.1 8.2 3.1 11.3 0l39.6-39.6c3.1-3.1 3.1-8.2 0-11.3l-39.6-39.6a8.03 8.03 0 0 0-11.3 0zm254.6 137.8c3.1-3.1 3.1-8.2 0-11.3l-39.6-39.6a8.03 8.03 0 0 0-11.3 0l-39.6 39.6c-3.1 3.1-3.1 8.2 0 11.3l39.6 39.6c3.1 3.1 8.2 3.1 11.3 0l39.6-39.6z" />
  </svg>
);

const Overview = memo(props => {
  // 学科分类数据
  const subjectData = [
    { name: '天文历法', count: 287, color: '#4BACC6' },
    { name: '数学', count: 236, color: '#8064A2' },
    { name: '医药', count: 421, color: '#9BBB59' },
    { name: '农学', count: 178, color: '#F79646' },
    { name: '工艺技术', count: 329, color: '#C0504D' },
    { name: '其他', count: 142, color: '#D99694' }
  ];

  // 朝代数据
  const dynastyData = [
    { name: '夏商', count: 32 },
    { name: '西周', count: 45 },
    { name: '春秋', count: 63 },
    { name: '战国', count: 78 },
    { name: '秦', count: 25 },
    { name: '西汉', count: 87 },
    { name: '东汉', count: 92 },
    { name: '三国', count: 48 },
    { name: '西晋', count: 37 },
    { name: '东晋', count: 53 },
    { name: '南北朝', count: 74 },
    { name: '隋', count: 39 },
    { name: '唐', count: 142 },
    { name: '五代', count: 28 },
    { name: '北宋', count: 187 },
    { name: '南宋', count: 163 },
    { name: '元', count: 95 },
    { name: '明', count: 201 },
    { name: '清', count: 234 }
  ];

  // 区域分布数据
  const regionData = [
    { name: '华北', count: 356, color: '#8064A2' },
    { name: '华东', count: 423, color: '#4BACC6' },
    { name: '华中', count: 271, color: '#9BBB59' },
    { name: '华南', count: 218, color: '#F79646' },
    { name: '西南', count: 124, color: '#C0504D' },
    { name: '西北', count: 159, color: '#D99694' }
  ];

  // 热点图数据 - 历代科技成就影响力
  const heatmapData = [
    { dynasty: '先秦', astronomy: 25, math: 30, medicine: 35, agriculture: 40, technology: 20 },
    { dynasty: '秦汉', astronomy: 45, math: 35, medicine: 55, agriculture: 50, technology: 40 },
    { dynasty: '魏晋南北朝', astronomy: 40, math: 30, medicine: 60, agriculture: 45, technology: 35 },
    { dynasty: '隋唐', astronomy: 60, math: 55, medicine: 70, agriculture: 50, technology: 65 },
    { dynasty: '宋元', astronomy: 75, math: 85, medicine: 80, agriculture: 70, technology: 90 },
    { dynasty: '明清', astronomy: 70, math: 65, medicine: 85, agriculture: 75, technology: 85 }
  ];


  // 计算总数
  const totalWorks = subjectData.reduce((sum, item) => sum + item.count, 0);
  const totalRegionWorks = regionData.reduce((sum, item) => sum + item.count, 0);

  // 计算百分比
  const getPercent = (count, total) => {
    return ((count / total) * 100).toFixed(1) + '%';
  };

  // 最大的朝代数量，用于计算柱状图宽度百分比
  const maxDynastyCount = Math.max(...dynastyData.map(d => d.count));

  // 动画控制
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1
  });

  // 饼图动画控制
  const pieControls = useAnimation();
  const barControls = useAnimation();
  const regionControls = useAnimation();
  const heatmapControls = useAnimation();

  // 创建图表的ref对象
  const pieChartRef = useRef(null);
  const regionPieChartRef = useRef(null);
  const barChartRef = useRef(null);
  const heatmapChartRef = useRef(null);

  useEffect(() => {
    if (inView) {
      // 启动各种动画控制
      pieControls.start(i => ({
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5, delay: i * 0.1 }
      }));
      barControls.start(i => ({
        width: `${(dynastyData[i].count / maxDynastyCount) * 100}%`,
        transition: { duration: 0.8, delay: i * 0.1 }
      }));
      regionControls.start(i => ({
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5, delay: i * 0.1 }
      }));
      heatmapControls.start(i => ({
        opacity: 1,
        scale: 1,
        transition: { duration: 0.3, delay: i * 0.03 }
      }));

      // 初始化echarts图表
      initCharts();
    }
  }, [inView, pieControls, barControls, regionControls, heatmapControls, maxDynastyCount, dynastyData]);

  // 添加水印
  const addWatermark = (option) => {
    if (!option.graphic) {
      option.graphic = { elements: [] };
    }

    option.graphic.elements.push({
      type: 'group',
      rotation: Math.PI / 6,
      bounding: 'raw',
      right: '10%',
      bottom: '10%',
      z: -1,
      children: [{
        type: 'text',
        style: {
          text: '古代科学著作',
          fontSize: 20,
          fontFamily: 'KaiTi, STKaiti, SimSun, serif',
          fill: 'rgba(122, 78, 44, 0.06)',
          lineHeight: 24
        }
      }]
    });

    return option;
  };

  // 初始化所有图表
  const initCharts = () => {
    // 学科分布图表
    if (pieChartRef.current) {
      const pieChart = echarts.init(pieChartRef.current, null, { renderer: 'canvas' });

      // 柔和的配色方案，与截图类似
      const customColors = [
        '#4BACC6', // 天文历法 - 蓝色
        '#8064A2', // 数学 - 紫色
        '#9BBB59', // 医药 - 绿色
        '#F79646', // 农学 - 橙色
        '#C0504D', // 工艺技术 - 红色
        '#D99694'  // 其他 - 粉色
      ];

      let pieOption = {
        tooltip: {
          trigger: 'item',
          formatter: '<div style="font-family: KaiTi, STKaiti, SimSun, serif;">{b}：{c} 部<br/>占比：{d}%</div>',
          backgroundColor: 'rgba(255, 250, 240, 0.9)',
          borderColor: 'rgba(122, 78, 44, 0.2)',
          borderWidth: 1,
          padding: [10, 15],
          textStyle: {
            color: '#5c3f23',
            fontSize: 14
          },
          extraCssText: 'box-shadow: 0 3px 12px rgba(0, 0, 0, 0.1); border-radius: 6px;'
        },
        legend: {
          show: false
        },
        color: customColors,
        series: [
          {
            name: '学科分布',
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '50%'],
            avoidLabelOverlap: false,
            itemStyle: {
              borderRadius: 4,
              borderColor: '#fff',
              borderWidth: 2
            },
            label: {
              show: false
            },
            emphasis: {
              scale: false,
              itemStyle: {
                shadowBlur: 10,
                shadowColor: 'rgba(0, 0, 0, 0.2)'
              }
            },
            data: subjectData.map((item, index) => ({
              value: item.count,
              name: item.name,
              itemStyle: {
                color: customColors[index % customColors.length]
              }
            }))
          }
        ],
        graphic: {
          elements: [
            {
              type: 'text',
              left: 'center',
              top: '42%',
              style: {
                text: totalWorks.toString(),
                fontSize: 38,
                fontWeight: 'bold',
                textAlign: 'center',
                fontFamily: 'KaiTi, STKaiti, SimSun, serif',
                fill: '#5c3f23'
              },
              z: 10
            },
            {
              type: 'text',
              left: 'center',
              top: '58%',
              style: {
                text: '总著作数',
                fontSize: 14,
                textAlign: 'center',
                fontFamily: 'KaiTi, STKaiti, SimSun, serif',
                fill: '#8c7b6b',
              },
              z: 10
            }
          ]
        }
      };

      pieChart.setOption(pieOption);

      // 窗口大小变化时重新调整图表
      window.addEventListener('resize', () => {
        pieChart.resize();
      });
    }

    // 朝代统计柱状图
    if (barChartRef.current) {
      const barChart = echarts.init(barChartRef.current, null, { renderer: 'canvas' });
      let barOption = {
        title: {
          text: '朝代著作统计',
          subtext: '按年代变化',
          left: 'center',
          top: '5%',
          textStyle: {
            color: '#5c3f23',
            fontSize: 16,
            fontWeight: 'normal',
            fontFamily: 'KaiTi, STKaiti, SimSun, serif'
          },
          subtextStyle: {
            color: '#8c7b6b',
            fontSize: 12
          }
        },
        tooltip: {
          trigger: 'axis',
          formatter: '<div style="font-family: KaiTi, STKaiti, SimSun, serif;">{b}朝代<br/>著作数量：{c} 部</div>',
          backgroundColor: 'rgba(255, 250, 240, 0.9)',
          borderColor: 'rgba(122, 78, 44, 0.2)',
          borderWidth: 1,
          padding: [10, 15],
          textStyle: {
            color: '#5c3f23',
            fontSize: 14
          }
        },
        grid: {
          left: '5%',
          right: '5%',
          bottom: '8%',
          top: '15%',
          containLabel: true
        },
        xAxis: {
          type: 'category',
          data: dynastyData.map(item => item.name),
          axisLine: {
            lineStyle: {
              color: '#8c7b6b'
            }
          },
          axisLabel: {
            color: '#5c4d3b',
            interval: 0,
            rotate: 45
          },
          axisTick: {
            alignWithLabel: true
          }
        },
        yAxis: {
          type: 'value',
          name: '著作数量',
          nameTextStyle: {
            color: '#7a4e2c',
            fontSize: 12,
            padding: [0, 0, 0, 30]
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: '#8c7b6b'
            }
          },
          axisTick: {
            show: true
          },
          axisLabel: {
            color: '#5c4d3b'
          },
          splitLine: {
            lineStyle: {
              color: 'rgba(120, 96, 72, 0.1)'
            }
          }
        },
        series: [
          {
            name: '著作数量',
            type: 'line',
            smooth: true,
            symbol: 'circle',
            symbolSize: 8,
            data: dynastyData.map(item => item.count),
            lineStyle: {
              width: 3,
              color: '#8064A2'
            },
            itemStyle: {
              color: function (params) {
                // 根据朝代所属大致时期设置不同颜色
                if (params.dataIndex < 5) {
                  return '#9BBB59'; // 先秦时期
                } else if (params.dataIndex < 7) {
                  return '#4BACC6'; // 汉朝
                } else if (params.dataIndex < 11) {
                  return '#8064A2'; // 魏晋南北朝
                } else if (params.dataIndex < 14) {
                  return '#F79646'; // 隋唐五代
                } else if (params.dataIndex < 17) {
                  return '#C0504D'; // 宋元
                } else {
                  return '#D99694'; // 明清
                }
              },
              borderWidth: 2,
              borderColor: '#fff'
            },
            areaStyle: {
              opacity: 0.2,
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: 'rgba(155, 187, 89, 0.5)' },
                { offset: 1, color: 'rgba(155, 187, 89, 0.1)' }
              ])
            },
            markPoint: {
              symbolSize: 45,
              data: [
                { type: 'max', name: '最高值' },
                { type: 'min', name: '最低值' }
              ],
              label: {
                color: '#fff'
              }
            },
            markLine: {
              data: [
                { type: 'average', name: '平均值' }
              ],
              label: {
                color: '#5c3f23',
                formatter: '平均: {c} 部'
              }
            },
            emphasis: {
              itemStyle: {
                borderColor: '#fff',
                borderWidth: 2,
                shadowColor: 'rgba(0, 0, 0, 0.5)',
                shadowBlur: 10
              }
            }
          }
        ]
      };

      barOption = addWatermark(barOption);
      barChart.setOption(barOption);

      // 添加点击事件
      barChart.on('click', function (params) {
        // 高亮显示被点击的点
        const newData = dynastyData.map((item, index) => {
          const isSelected = index === params.dataIndex;
          return {
            value: item.count,
            itemStyle: {
              color: isSelected ?
                (function () {
                  // 根据朝代所属大致时期设置不同颜色
                  if (index < 5) {
                    return '#9BBB59'; // 先秦时期
                  } else if (index < 7) {
                    return '#4BACC6'; // 汉朝
                  } else if (index < 11) {
                    return '#8064A2'; // 魏晋南北朝
                  } else if (index < 14) {
                    return '#F79646'; // 隋唐五代
                  } else if (index < 17) {
                    return '#C0504D'; // 宋元
                  } else {
                    return '#D99694'; // 明清
                  }
                })() : 'rgba(100, 100, 100, 0.4)',
              borderColor: '#fff',
              borderWidth: isSelected ? 3 : 2,
              shadowColor: 'rgba(0, 0, 0, 0.5)',
              shadowBlur: isSelected ? 10 : 0
            },
            symbolSize: isSelected ? 14 : 8,
            label: {
              show: isSelected,
              position: 'top',
              formatter: '{c} 部',
              fontSize: 14,
              fontWeight: 'bold',
              color: '#5c3f23'
            }
          };
        });

        barChart.setOption({
          series: [{
            data: newData
          }]
        });

        // 3秒后恢复
        setTimeout(() => {
          barChart.setOption({
            series: [{
              data: dynastyData.map((item, index) => ({
                value: item.count,
                symbolSize: 8,
                label: {
                  show: false
                }
              }))
            }]
          });
        }, 3000);
      });

      // 窗口大小变化时重新调整图表
      window.addEventListener('resize', () => {
        barChart.resize();
      });
    }

    // 区域分布饼图
    if (regionPieChartRef.current) {
      const regionPieChart = echarts.init(regionPieChartRef.current, null, { renderer: 'canvas' });
      let regionPieOption = {
        title: {
          show: false,  // 隐藏标题，避免重复显示
        },
        tooltip: {
          trigger: 'item',
          formatter: function (params) {
            return `${params.name}: ${params.value} 部`;
          },
          backgroundColor: 'rgba(255, 250, 240, 0.9)',
          borderColor: 'rgba(122, 78, 44, 0.2)',
          borderWidth: 1,
          padding: [10, 15],
          textStyle: {
            color: '#5c3f23',
            fontSize: 14
          }
        },
        legend: {
          show: false
        },
        radar: {
          indicator: regionData.map(item => ({ name: item.name, max: 500 })),
          shape: 'polygon',
          splitNumber: 5,
          center: ['50%', '45%'],
          radius: '75%',  // 增加半径比例
          name: {
            textStyle: {
              color: '#5c3f23',
              fontSize: 14,
              backgroundColor: 'rgba(251, 246, 237, 0.8)',
              borderRadius: 3,
              padding: [3, 5],
              fontFamily: 'KaiTi, STKaiti, SimSun, serif',
              fontWeight: 'bold'
            }
          },
          axisLine: {
            lineStyle: {
              color: 'rgba(120, 96, 72, 0.3)',
              width: 1.5
            }
          },
          splitLine: {
            lineStyle: {
              color: 'rgba(120, 96, 72, 0.3)',
              width: 1.5
            }
          },
          splitArea: {
            areaStyle: {
              color: ['rgba(255, 255, 255, 0.15)', 'rgba(255, 250, 240, 0.25)'],
              shadowColor: 'rgba(0, 0, 0, 0.1)',
              shadowBlur: 10
            }
          }
        },
        series: [
          {
            name: '区域分布',
            type: 'radar',
            symbolSize: 8,
            data: [
              {
                value: regionData.map(item => item.count),
                name: '著作数量',
                symbol: 'circle',
                symbolSize: 8,
                lineStyle: {
                  width: 3,
                  color: 'rgba(155, 187, 89, 0.9)'
                },
                itemStyle: {
                  color: '#9BBB59',
                  borderColor: '#fff',
                  borderWidth: 2
                },
                areaStyle: {
                  color: new echarts.graphic.RadialGradient(0.5, 0.5, 1, [
                    {
                      offset: 0,
                      color: 'rgba(155, 187, 89, 0.6)'
                    },
                    {
                      offset: 1,
                      color: 'rgba(155, 187, 89, 0.1)'
                    }
                  ]),
                  shadowColor: 'rgba(0, 0, 0, 0.2)',
                  shadowBlur: 10
                },
                label: {
                  show: true,
                  formatter: function (params) {
                    return params.value;
                  },
                  fontSize: 14,
                  fontWeight: 'bold',
                  color: '#5c3f23',
                  position: 'outside',
                  distance: 5
                }
              }
            ]
          }
        ]
      };

      regionPieOption = addWatermark(regionPieOption);
      regionPieChart.setOption(regionPieOption);

      // 添加鼠标悬停高亮效果
      regionPieChart.on('mouseover', { seriesIndex: 0 }, function (params) {
        regionPieChart.dispatchAction({
          type: 'highlight',
          seriesIndex: params.seriesIndex,
          dataIndex: params.dataIndex
        });
      });

      regionPieChart.on('mouseout', { seriesIndex: 0 }, function (params) {
        regionPieChart.dispatchAction({
          type: 'downplay',
          seriesIndex: params.seriesIndex,
          dataIndex: params.dataIndex
        });
      });

      // 窗口大小变化时重新调整图表
      window.addEventListener('resize', () => {
        regionPieChart.resize();
      });
    }

    // 热力图
    if (heatmapChartRef.current) {
      const heatmapChart = echarts.init(heatmapChartRef.current, null, { renderer: 'canvas' });
      let heatmapOption = {
        title: {
          text: '历代科技成就热力图',
          subtext: '按朝代与领域统计影响力',
          left: 'center',
          top: '0',
          textStyle: {
            color: '#8B0000',
            fontSize: 18,
            fontWeight: 'bold',
            fontFamily: 'KaiTi, STKaiti, SimSun, serif',
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
          },
          subtextStyle: {
            color: '#C23B22',
            fontSize: 14
          }
        },
        tooltip: {
          position: 'top',
          formatter: function (params) {
            return `<div style="text-align:center;font-weight:bold;margin-bottom:6px;color:#8B0000;">${params.name} - ${params.seriesName}</div>
                    <div style="text-align:center;font-size:16px;font-weight:bold;">影响力指数: ${params.value[2]}</div>`;
          },
          backgroundColor: 'rgba(255, 245, 240, 0.95)',
          borderColor: 'rgba(200, 0, 0, 0.4)',
          borderWidth: 2,
          padding: [10, 15],
          textStyle: {
            color: '#5c3f23',
            fontSize: 14
          },
          extraCssText: 'box-shadow: 0 3px 12px rgba(200, 0, 0, 0.15); border-radius: 8px;'
        },
        grid: {
          left: '3%',
          right: '15%',
          bottom: '5%',
          top: '15%',
          containLabel: true
        },
        xAxis: {
          type: 'category',
          data: ['天文历法', '数学', '医药', '农学', '工艺技术'],
          splitArea: {
            show: true,
            areaStyle: {
              color: ['rgba(255, 250, 245, 0.5)', 'rgba(255, 240, 235, 0.5)']
            }
          },
          axisLabel: {
            color: '#8B0000',
            fontWeight: 600,
            fontSize: 14,
            margin: 12
          },
          axisLine: {
            lineStyle: {
              color: 'rgba(200, 0, 0, 0.3)',
              width: 2
            }
          }
        },
        yAxis: {
          type: 'category',
          data: ['先秦', '秦汉', '魏晋南北朝', '隋唐', '宋元', '明清'],
          splitArea: {
            show: true,
            areaStyle: {
              color: ['rgba(255, 250, 245, 0.5)', 'rgba(255, 240, 235, 0.5)']
            }
          },
          axisLabel: {
            color: '#8B0000',
            fontWeight: 500,
            fontSize: 14,
            margin: 12
          },
          axisLine: {
            lineStyle: {
              color: 'rgba(200, 0, 0, 0.3)',
              width: 2
            }
          }
        },
        visualMap: {
          min: 0,
          max: 100,
          calculable: true,
          orient: 'vertical',
          left: 'right',
          right: '5%',
          top: 'center',
          itemWidth: 15,
          itemHeight: 120,
          text: ['高', '低'],
          textStyle: {
            color: '#5c4d3b',
            fontWeight: 'bold',
            fontSize: 14
          },
          inRange: {
            color: [
              'rgba(255, 245, 240, 0.7)',
              'rgba(252, 187, 161, 0.8)',
              'rgba(234, 112, 112, 0.9)',
              'rgba(194, 59, 34, 1)',
              'rgba(150, 12, 12, 1)'
            ]
          }
        },
        series: [{
          name: '影响力指数',
          type: 'heatmap',
          data: heatmapData.reduce((result, row, rowIndex) => {
            const fields = ['astronomy', 'math', 'medicine', 'agriculture', 'technology'];
            fields.forEach((field, colIndex) => {
              result.push([colIndex, rowIndex, row[field]]);
            });
            return result;
          }, []),
          label: {
            show: true,
            color: '#fff',
            fontWeight: 'bold',
            fontSize: 14,
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)'
          },
          emphasis: {
            itemStyle: {
              shadowBlur: 15,
              shadowColor: 'rgba(200, 0, 0, 0.6)',
              borderColor: 'rgba(255, 255, 255, 0.8)',
              borderWidth: 2
            }
          }
        }]
      };

      heatmapOption = addWatermark(heatmapOption);
      heatmapChart.setOption(heatmapOption);

      // 添加点击事件
      heatmapChart.on('click', function (params) {
        // 获取点击位置的数据
        const clickedData = params.data;
        const clickedX = clickedData[0]; // 领域索引
        const clickedY = clickedData[1]; // 朝代索引

        // 弹出提示框显示详细信息
        heatmapChart.dispatchAction({
          type: 'showTip',
          seriesIndex: 0,
          dataIndex: params.dataIndex
        });

        // 高亮显示被点击的单元格
        const newVisualMap = {
          ...heatmapOption.visualMap,
          inRange: {
            color: [
              'rgba(255, 230, 230, 0.4)',
              'rgba(255, 153, 153, 0.6)',
              'rgba(255, 102, 102, 0.8)',
              'rgba(204, 0, 0, 1)'
            ]
          }
        };

        heatmapChart.setOption({
          visualMap: newVisualMap,
          series: [{
            data: heatmapData.reduce((result, row, rowIndex) => {
              const fields = ['astronomy', 'math', 'medicine', 'agriculture', 'technology'];
              fields.forEach((field, colIndex) => {
                const isClicked = rowIndex === clickedY && colIndex === clickedX;
                if (isClicked) {
                  result.push({
                    value: [colIndex, rowIndex, row[field]],
                    itemStyle: {
                      shadowBlur: 20,
                      shadowColor: 'rgba(0, 0, 0, 0.5)'
                    },
                    label: {
                      show: true,
                      color: '#fff',
                      fontWeight: 'bold',
                      fontSize: 16
                    }
                  });
                } else {
                  result.push([colIndex, rowIndex, row[field]]);
                }
              });
              return result;
            }, [])
          }]
        });

        // 3秒后恢复原状
        setTimeout(() => {
          heatmapChart.setOption(heatmapOption);
          heatmapChart.dispatchAction({
            type: 'hideTip'
          });
        }, 3000);
      });

      // 窗口大小变化时重新调整图表
      window.addEventListener('resize', () => {
        heatmapChart.resize();
      });
    }
  };

  // 组件卸载时清理ECharts实例
  useEffect(() => {
    return () => {
      if (pieChartRef.current) {
        echarts.dispose(pieChartRef.current);
      }
      if (regionPieChartRef.current) {
        echarts.dispose(regionPieChartRef.current);
      }
      if (barChartRef.current) {
        echarts.dispose(barChartRef.current);
      }
      if (heatmapChartRef.current) {
        echarts.dispose(heatmapChartRef.current);
      }
    };
  }, []);

  return (
    <motion.div
      className={`${styles.worksItem} ${styles.w}`}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      whileHover={{
        y: -8,
        transition: {
          type: "spring",
          stiffness: 300,
          damping: 10
        }
      }}
    >
      <div className={`${styles.worksItemText} ${styles.overview}`}>
        <div className={styles.overviewContainer}>
          <div className={styles.overviewHeader}>
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className={styles.overviewTitle}
            >
              中国古代科学著作概览
            </motion.h1>
            <motion.div
              className={styles.overviewDivider}
              initial={{ width: 0 }}
              animate={{ width: '120px' }}
              transition={{ duration: 0.8, delay: 0.3 }}
            ></motion.div>
          </div>

          <div className={styles.overviewQuotes}>
            <p className={styles.motto}>
              "中国古代科技是人类文明史上的瑰宝，承载着数千年的智慧结晶。"
            </p>
          </div>

          <div className={styles.overviewIntro}>
            <p>中国古代科学著作是中华民族智慧的结晶，涵盖天文、数学、医药、农学和工艺技术等多个领域。它们不仅反映了古代中国人民对自然规律的认识和实践经验的总结，还展示了中国古代科学技术的发展水平和创新能力。</p>
            <p>这些著作以其系统性、实用性和创新性，为中国乃至世界科学技术的发展做出了重要贡献。通过研究这些古代科技著作，我们可以更好地理解中国古代科学技术的发展脉络，领略中华文明的辉煌成就。</p>
          </div>

          <div className={styles.featuresWrapper}>
            <motion.div
              className={styles.featureCard}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ scale: 1.03 }}
            >
              <div className={styles.featureIcon}><BookIcon /></div>
              <h3>体系完整</h3>
              <p>古代科技著作体系完备，形成了以"四大发明"为代表的完整知识体系</p>
            </motion.div>

            <motion.div
              className={styles.featureCard}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{ scale: 1.03 }}
            >
              <div className={styles.featureIcon}><HistoryIcon /></div>
              <h3>历史悠久</h3>
              <p>从甲骨文时期开始，中国科技著作已有三千多年历史，传承不断</p>
            </motion.div>

            <motion.div
              className={styles.featureCard}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              whileHover={{ scale: 1.03 }}
            >
              <div className={styles.featureIcon}><GlobalIcon /></div>
              <h3>影响广泛</h3>
              <p>《本草纲目》《天工开物》等著作被译为多国语言，影响全球科技发展</p>
            </motion.div>

            <motion.div
              className={styles.featureCard}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              whileHover={{ scale: 1.03 }}
            >
              <div className={styles.featureIcon}><ExperimentIcon /></div>
              <h3>实用价值</h3>
              <p>许多古代科技著作中的理论和方法至今仍具有实用价值和研究意义</p>
            </motion.div>
          </div>

          <Statistics />


          <div className={styles.visualizationContainer}>
            <div ref={ref} className={styles.dataVisualization}>
              <div className={styles.categoryChartContainer} style={{
                background: 'rgba(251, 248, 241, 0.9)',
                borderRadius: '12px',
                padding: '15px 20px',
                boxShadow: '0 4px 12px rgba(122, 78, 44, 0.06)',
                border: '1px solid rgba(122, 78, 44, 0.1)',
                marginBottom: '30px'
              }}>
                <h2 className={styles.sectionTitle} style={{
                  textAlign: 'center',
                  position: 'relative',
                  paddingBottom: '10px',
                  marginBottom: '5px',
                  color: '#5c3f23',
                  fontFamily: 'KaiTi, STKaiti, SimSun, serif'
                }}>
                  学科分类
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '80px',
                    height: '3px',
                    background: 'linear-gradient(to right, rgba(122, 78, 44, 0.2), rgba(122, 78, 44, 0.8), rgba(122, 78, 44, 0.2))',
                    borderRadius: '3px'
                  }}></div>
                </h2>
                <div className={styles.chartContentWrapper} style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <div
                    ref={pieChartRef}
                    style={{
                      width: '65%',
                      height: '380px'
                    }}
                  ></div>

                  <div className={styles.categoryLegend} style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '5px',
                    width: '32%'
                  }}>
                    {subjectData.map((item, index) => (
                      <div key={item.name} className={styles.legendItem} style={{
                        display: 'flex',
                        alignItems: 'center',
                        padding: '6px 12px',
                        borderRadius: '4px',
                        background: 'rgba(255, 255, 255, 0.7)',
                        border: '1px solid rgba(122, 78, 44, 0.05)'
                      }}>
                        <div style={{
                          width: '12px',
                          height: '12px',
                          borderRadius: '2px',
                          backgroundColor: index === 0 ? '#4BACC6' :
                            index === 1 ? '#8064A2' :
                              index === 2 ? '#9BBB59' :
                                index === 3 ? '#F79646' :
                                  index === 4 ? '#C0504D' : '#D99694',
                          marginRight: '8px'
                        }}></div>
                        <div style={{ flex: 1 }}>
                          <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                          }}>
                            <span style={{
                              color: '#5c3f23',
                              fontWeight: '500',
                              fontSize: '14px'
                            }}>{item.name}</span>
                            <span style={{
                              color: '#7a4e2c',
                              fontWeight: 'bold',
                              fontSize: '14px'
                            }}>{item.count} 部</span>
                          </div>
                          <div style={{
                            color: '#8c7b6b',
                            fontSize: '12px',
                            marginTop: '2px'
                          }}>{getPercent(item.count, totalWorks)}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.dynastyStats}>
              <motion.h2
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                style={{
                  textAlign: 'center',
                  position: 'relative',
                  paddingBottom: '15px',
                  marginBottom: '25px',
                  color: '#5c3f23',
                  fontFamily: 'KaiTi, STKaiti, SimSun, serif'
                }}
              >
                朝代统计
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '80px',
                  height: '3px',
                  background: 'linear-gradient(to right, rgba(122, 78, 44, 0.2), rgba(122, 78, 44, 0.8), rgba(122, 78, 44, 0.2))',
                  borderRadius: '3px'
                }}></div>
              </motion.h2>
              <motion.div
                ref={barChartRef}
                style={{
                  width: '100%',
                  height: '400px',
                  background: 'rgba(251, 246, 237, 0.8)',
                  borderRadius: '10px',
                  boxShadow: '0 6px 16px rgba(62, 40, 0, 0.1)',
                  padding: '20px 10px',
                  border: '1px solid rgba(120, 96, 72, 0.2)'
                }}
                whileHover={{
                  scale: 1.01,
                  boxShadow: '0 12px 28px rgba(62, 40, 0, 0.18)'
                }}
                transition={{ duration: 0.3 }}
              ></motion.div>
            </div>

            <div className={styles.dataVisualization}>
              <motion.h2
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                style={{
                  textAlign: 'center',
                  position: 'relative',
                  paddingBottom: '15px',
                  marginBottom: '25px',
                  color: '#5c3f23',
                  fontFamily: 'KaiTi, STKaiti, SimSun, serif'
                }}
              >
                区域分布
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '80px',
                  height: '3px',
                  background: 'linear-gradient(to right, rgba(122, 78, 44, 0.2), rgba(122, 78, 44, 0.8), rgba(122, 78, 44, 0.2))',
                  borderRadius: '3px'
                }}></div>
              </motion.h2>

              {/* 完全重构区域分布部分的布局 */}
              <div style={{
                display: 'flex',
                flexDirection: 'row',
                flexWrap: 'wrap',
                gap: '30px',
                justifyContent: 'center',
                marginBottom: '30px'
              }}>
                {/* 雷达图部分 */}
                <div style={{
                  width: '100%',
                  maxWidth: '650px',
                  background: 'rgba(251, 248, 241, 0.9)',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(122, 78, 44, 0.06)',
                  padding: '20px',
                  border: '1px solid rgba(122, 78, 44, 0.1)',
                }}>
                  <h3 style={{
                    textAlign: 'center',
                    marginTop: '5px',
                    marginBottom: '15px',
                    color: '#5c3f23',
                    fontFamily: 'KaiTi, STKaiti, SimSun, serif',
                    fontSize: '18px'
                  }}>区域分布雷达图</h3>
                  <div
                    ref={regionPieChartRef}
                    style={{
                      width: '100%',
                      height: '450px',  // 增加雷达图高度
                    }}
                  ></div>
                </div>

                {/* 图例部分 - 减小尺寸 */}
                <div style={{
                  width: '100%',
                  maxWidth: '300px',
                  background: 'rgba(251, 248, 241, 0.9)',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(122, 78, 44, 0.06)',
                  padding: '15px',
                  border: '1px solid rgba(122, 78, 44, 0.1)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center'
                }}>
                  <h3 style={{
                    textAlign: 'center',
                    marginBottom: '15px',
                    color: '#5c3f23',
                    fontFamily: 'KaiTi, STKaiti, SimSun, serif',
                    fontSize: '16px'
                  }}>地区分布数据</h3>

                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px'
                  }}>
                    {regionData.map((item, index) => (
                      <div key={item.name} style={{
                        display: 'flex',
                        alignItems: 'center',
                        padding: '8px 12px',
                        borderRadius: '6px',
                        background: 'rgba(255, 255, 255, 0.5)',
                        border: '1px solid rgba(122, 78, 44, 0.05)',
                        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.03)'
                      }}>
                        <div style={{
                          width: '12px',
                          height: '12px',
                          borderRadius: '3px',
                          backgroundColor: item.color,
                          marginRight: '10px'
                        }}></div>
                        <div style={{ flex: 1 }}>
                          <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                          }}>
                            <span style={{
                              color: '#5c3f23',
                              fontWeight: '600',
                              fontSize: '15px'
                            }}>{item.name}</span>
                            <span style={{
                              color: '#7a4e2c',
                              fontWeight: 'bold',
                              fontSize: '15px'
                            }}>{item.count} 部</span>
                          </div>
                          <div style={{
                            color: '#8c7b6b',
                            fontSize: '12px',
                            marginTop: '3px'
                          }}>{getPercent(item.count, totalRegionWorks)}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.heatmapVisualization}>
              <motion.h2
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                style={{
                  textAlign: 'center',
                  position: 'relative',
                  paddingBottom: '15px',
                  marginBottom: '25px',
                  color: '#8B0000',
                  fontFamily: 'KaiTi, STKaiti, SimSun, serif',
                  fontWeight: 'bold'
                }}
              >
                {/* 标题装饰 - 左侧 */}
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  style={{
                    display: 'inline-block',
                    marginRight: '15px',
                    fontSize: '20px',
                    color: 'rgba(200, 0, 0, 0.7)',
                    transform: 'translateY(-2px)'
                  }}
                >❖</motion.span>

                历代科技成就热力图

                {/* 标题装饰 - 右侧 */}
                <motion.span
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  style={{
                    display: 'inline-block',
                    marginLeft: '15px',
                    fontSize: '20px',
                    color: 'rgba(200, 0, 0, 0.7)',
                    transform: 'translateY(-2px)'
                  }}
                >❖</motion.span>

                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '120px',
                  height: '3px',
                  background: 'linear-gradient(to right, rgba(255, 150, 150, 0.3), rgba(200, 0, 0, 0.8), rgba(255, 150, 150, 0.3))',
                  borderRadius: '3px'
                }}></div>
              </motion.h2>

              <div className={styles.heatmapWrapper} style={{
                position: 'relative',
                marginBottom: '30px'
              }}>
                {/* 交互提示标识 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1 }}
                  style={{
                    position: 'absolute',
                    right: '15px',
                    top: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '6px 12px',
                    borderRadius: '16px',
                    background: 'rgba(255, 245, 240, 0.95)',
                    border: '1px solid rgba(234, 112, 112, 0.4)',
                    boxShadow: '0 3px 10px rgba(150, 12, 12, 0.15)',
                    fontSize: '13px',
                    color: '#8B0000',
                    fontWeight: 'bold',
                    zIndex: 30
                  }}
                >
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      rotate: [0, 5, 0, -5, 0]
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      repeatDelay: 2
                    }}
                    style={{
                      marginRight: '8px',
                      width: '18px',
                      height: '18px',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center'
                    }}
                  >
                    👆
                  </motion.div>
                  <span>点击热力图可查看详情</span>
                </motion.div>

                {/* 装饰元素 - 左上角 */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7, delay: 0.3 }}
                  style={{
                    position: 'absolute',
                    left: '-10px',
                    top: '-10px',
                    width: '60px',
                    height: '60px',
                    backgroundImage: 'radial-gradient(circle, rgba(255,0,0,0.15) 0%, rgba(255,0,0,0) 70%)',
                    borderTop: '2px solid rgba(255,0,0,0.2)',
                    borderLeft: '2px solid rgba(255,0,0,0.2)',
                    borderTopLeftRadius: '10px',
                    zIndex: 5
                  }}
                ></motion.div>

                {/* 装饰元素 - 右下角 */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7, delay: 0.5 }}
                  style={{
                    position: 'absolute',
                    right: '-10px',
                    bottom: '-10px',
                    width: '60px',
                    height: '60px',
                    backgroundImage: 'radial-gradient(circle, rgba(255,0,0,0.15) 0%, rgba(255,0,0,0) 70%)',
                    borderBottom: '2px solid rgba(255,0,0,0.2)',
                    borderRight: '2px solid rgba(255,0,0,0.2)',
                    borderBottomRightRadius: '10px',
                    zIndex: 5
                  }}
                ></motion.div>

                {/* 新增装饰 - 右上角 */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7, delay: 0.4 }}
                  style={{
                    position: 'absolute',
                    right: '-10px',
                    top: '-10px',
                    width: '60px',
                    height: '60px',
                    backgroundImage: 'radial-gradient(circle, rgba(255,0,0,0.15) 0%, rgba(255,0,0,0) 70%)',
                    borderTop: '2px solid rgba(255,0,0,0.2)',
                    borderRight: '2px solid rgba(255,0,0,0.2)',
                    borderTopRightRadius: '10px',
                    zIndex: 5
                  }}
                ></motion.div>

                {/* 新增装饰 - 左下角 */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7, delay: 0.6 }}
                  style={{
                    position: 'absolute',
                    left: '-10px',
                    bottom: '-10px',
                    width: '60px',
                    height: '60px',
                    backgroundImage: 'radial-gradient(circle, rgba(255,0,0,0.15) 0%, rgba(255,0,0,0) 70%)',
                    borderBottom: '2px solid rgba(255,0,0,0.2)',
                    borderLeft: '2px solid rgba(255,0,0,0.2)',
                    borderBottomLeftRadius: '10px',
                    zIndex: 5
                  }}
                ></motion.div>

                {/* 古风印章装饰 */}
                <motion.div
                  initial={{ opacity: 0, rotate: -10 }}
                  animate={{ opacity: 0.7, rotate: 0 }}
                  transition={{ duration: 0.8, delay: 1 }}
                  style={{
                    position: 'absolute',
                    right: '10px',
                    bottom: '20px',
                    width: '60px',
                    height: '60px',
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 100\'%3E%3Crect fill=\'%23c00\' fill-opacity=\'0.2\' x=\'0\' y=\'0\' width=\'100\' height=\'100\'/%3E%3Cpath fill=\'%23c00\' fill-opacity=\'0.6\' d=\'M20,20 L80,20 L80,80 L20,80 Z\'/%3E%3Ctext x=\'50\' y=\'55\' font-family=\'sans-serif\' font-size=\'16\' text-anchor=\'middle\' fill=\'%23fff\'%3E古法%3C/text%3E%3Ctext x=\'50\' y=\'75\' font-family=\'sans-serif\' font-size=\'16\' text-anchor=\'middle\' fill=\'%23fff\'%3E印鉴%3C/text%3E%3C/svg%3E")',
                    backgroundSize: 'contain',
                    zIndex: 20,
                    transform: 'rotate(-15deg)',
                    pointerEvents: 'none'
                  }}
                ></motion.div>

                <motion.div
                  ref={heatmapChartRef}
                  style={{
                    width: '100%',
                    height: '450px',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(150, 12, 12, 0.15)',
                    padding: '25px 15px',
                    border: '1px solid rgba(234, 112, 112, 0.3)',
                    background: 'linear-gradient(to bottom right, rgba(255, 250, 245, 0.95), rgba(255, 235, 230, 0.85))',
                    position: 'relative',
                    zIndex: 10,
                    overflow: 'hidden'
                  }}
                  whileHover={{
                    scale: 1.01,
                    boxShadow: '0 15px 30px rgba(150, 12, 12, 0.25)'
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {/* 背景花纹 */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'80\' height=\'80\' viewBox=\'0 0 80 80\'%3E%3Cpath fill=\'%23c00\' fill-opacity=\'0.03\' d=\'M0,0 L80,0 L80,80 L0,80 Z M40,10 A30,30 0 1,0 40,70 A30,30 0 1,0 40,10 Z M40,20 A20,20 0 1,1 40,60 A20,20 0 1,1 40,20 Z\'/%3E%3C/svg%3E")',
                    backgroundSize: '80px 80px',
                    opacity: 0.25,
                    zIndex: 0
                  }}></div>

                  {/* 动态光效 */}
                  <motion.div
                    className={styles.glowEffect}
                    animate={{
                      background: [
                        'radial-gradient(circle at 30% 30%, rgba(255,100,100,0.08) 0%, rgba(255,255,255,0) 70%)',
                        'radial-gradient(circle at 70% 70%, rgba(255,100,100,0.08) 0%, rgba(255,255,255,0) 70%)',
                        'radial-gradient(circle at 30% 70%, rgba(255,100,100,0.08) 0%, rgba(255,255,255,0) 70%)',
                        'radial-gradient(circle at 70% 30%, rgba(255,100,100,0.08) 0%, rgba(255,255,255,0) 70%)',
                        'radial-gradient(circle at 30% 30%, rgba(255,100,100,0.08) 0%, rgba(255,255,255,0) 70%)'
                      ]
                    }}
                    transition={{
                      duration: 15,
                      repeat: Infinity,
                      repeatType: 'reverse'
                    }}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      zIndex: 1,
                      pointerEvents: 'none'
                    }}
                  />
                </motion.div>

                {/* 图表说明文本 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  style={{
                    padding: '18px 25px',
                    margin: '20px auto 0',
                    maxWidth: '90%',
                    position: 'relative',
                    textAlign: 'center',
                    fontSize: '15px',
                    color: '#6d2a2a',
                    lineHeight: '1.7',
                    background: 'rgba(255, 248, 245, 0.8)',
                    borderRadius: '8px',
                    border: '1px solid rgba(234, 112, 112, 0.2)',
                    boxShadow: '0 4px 12px rgba(150, 12, 12, 0.08)'
                  }}
                >
                  {/* 左侧装饰 */}
                  <div style={{
                    position: 'absolute',
                    left: '8px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '3px',
                    height: '70%',
                    background: 'linear-gradient(to bottom, rgba(200,0,0,0), rgba(200,0,0,0.3), rgba(200,0,0,0))',
                  }}></div>

                  {/* 右侧装饰 */}
                  <div style={{
                    position: 'absolute',
                    right: '8px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '3px',
                    height: '70%',
                    background: 'linear-gradient(to bottom, rgba(200,0,0,0), rgba(200,0,0,0.3), rgba(200,0,0,0))',
                  }}></div>

                  <p style={{
                    margin: '0',
                    fontFamily: 'KaiTi, STKaiti, SimSun, serif',
                    textShadow: '0 1px 1px rgba(255,255,255,0.8)'
                  }}>
                    该热力图展现了不同朝代在各科技领域的影响力指数，颜色越深表示影响力越大。
                    <br />
                    宋元时期在数学、医药和工艺技术领域达到高峰，明清时期则在医药领域保持领先。
                    <br />
                    <span style={{ fontSize: '13px', color: '#8c4a4a', marginTop: '5px', display: 'block', fontStyle: 'italic' }}>
                      — 可点击热力图上的单元格查看详细信息 —
                    </span>
                  </p>
                </motion.div>
              </div>
            </div>
          </div>

          <div className={styles.conclusion}>
            <p>中国古代科技著作不仅记录了丰富的科学知识和实践经验，更展示了中华民族的智慧和创造力。通过这些著作，我们可以看到中国古代科学家在天文、数学、医药、农学和工艺技术等领域的卓越成就，以及他们对世界科技发展的重要贡献。这些宝贵的科技遗产值得我们深入研究和传承。</p>

            <motion.div
              className={styles.callToAction}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3>古籍文化传承</h3>
              <p>国家图书馆、中国科学院等机构正积极开展古代科技著作的整理、研究和数字化工作，推动中华优秀传统文化在新时代的传承与发展。截至2023年，已有超过2,500部古代科技著作完成数字化，使这些珍贵的科学遗产得以更好地保存和传播。</p>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
});

export default Overview;