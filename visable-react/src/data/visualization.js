// 朝代数据
export const dynastyData = [
  { name: '史前至夏商周', count: 32, startYear: -5000, endYear: -221 },
  { name: '秦汉', count: 48, startYear: -221, endYear: 220 },
  { name: '魏晋南北朝', count: 35, startYear: 220, endYear: 589 },
  { name: '隋唐五代', count: 74, startYear: 589, endYear: 960 },
  { name: '宋辽金', count: 92, startYear: 960, endYear: 1279 },
  { name: '元', count: 26, startYear: 1271, endYear: 1368 },
  { name: '明', count: 68, startYear: 1368, endYear: 1644 },
  { name: '清', count: 105, startYear: 1644, endYear: 1912 },
  { name: '民国', count: 56, startYear: 1912, endYear: 1949 },
];

// 学科领域数据
export const fieldData = [
  { name: '农学', value: 125 },
  { name: '医学', value: 210 },
  { name: '天文学', value: 95 },
  { name: '数学', value: 143 },
  { name: '工学', value: 138 },
  { name: '其他', value: 310 }
];

// 关键词数据
export const keywordData = [
  { name: '九章算术', value: 85 },
  { name: '黄帝内经', value: 100 },
  { name: '齐民要术', value: 78 },
  { name: '天工开物', value: 92 },
  { name: '本草纲目', value: 98 },
  { name: '梦溪笔谈', value: 82 },
  { name: '农政全书', value: 76 },
  { name: '水经注', value: 79 },
  { name: '四库全书', value: 94 },
  { name: '几何原本', value: 75 },
  { name: '临证指南医案', value: 68 },
  { name: '伤寒杂病论', value: 87 },
  { name: '授时历', value: 72 },
  { name: '徐霞客游记', value: 78 },
  { name: '营造法式', value: 65 },
  { name: '墨子', value: 70 },
  { name: '马王堆医书', value: 60 },
  { name: '火药典籍', value: 58 },
  { name: '指南针技术', value: 64 },
  { name: '奇经八脉考', value: 56 },
  { name: '西学东渐', value: 73 },
  { name: '西医东传', value: 69 },
  { name: '农桑辑要', value: 62 },
  { name: '太平惠民和剂局方', value: 67 },
  { name: '永乐大典', value: 83 },
  { name: '中西汇通', value: 75 },
  { name: '考工记', value: 74 },
  { name: '测量学', value: 58 },
  { name: '物理小识', value: 63 },
  { name: '格致藳', value: 59 },
];

// 关系图谱数据
export const relationData = {
  nodes: [
    { id: '0', name: '张衡', symbolSize: 75, category: 0, dynasty: '东汉' },
    { id: '1', name: '浑天仪', symbolSize: 55, category: 1, dynasty: '东汉' },
    { id: '2', name: '地动仪', symbolSize: 55, category: 1, dynasty: '东汉' },
    { id: '3', name: '灵宪', symbolSize: 45, category: 1, dynasty: '东汉' },
    { id: '4', name: '祖冲之', symbolSize: 75, category: 0, dynasty: '南北朝' },
    { id: '5', name: '缀术', symbolSize: 50, category: 1, dynasty: '南北朝' },
    { id: '6', name: '李时珍', symbolSize: 80, category: 0, dynasty: '明' },
    { id: '7', name: '本草纲目', symbolSize: 65, category: 1, dynasty: '明' },
    { id: '8', name: '沈括', symbolSize: 75, category: 0, dynasty: '宋' },
    { id: '9', name: '梦溪笔谈', symbolSize: 60, category: 1, dynasty: '宋' },
    { id: '10', name: '贾思勰', symbolSize: 65, category: 0, dynasty: '北魏' },
    { id: '11', name: '齐民要术', symbolSize: 55, category: 1, dynasty: '北魏' },
    { id: '12', name: '宋应星', symbolSize: 70, category: 0, dynasty: '明' },
    { id: '13', name: '天工开物', symbolSize: 60, category: 1, dynasty: '明' },
    { id: '14', name: '徐光启', symbolSize: 75, category: 0, dynasty: '明' },
    { id: '15', name: '农政全书', symbolSize: 60, category: 1, dynasty: '明' },
    { id: '16', name: '九章算术', symbolSize: 65, category: 1, dynasty: '汉' },
    { id: '17', name: '刘徽', symbolSize: 70, category: 0, dynasty: '三国魏' },
    { id: '18', name: '海岛算经', symbolSize: 50, category: 1, dynasty: '三国魏' },
    { id: '19', name: '华佗', symbolSize: 70, category: 0, dynasty: '东汉' },
    { id: '20', name: '麻沸散', symbolSize: 50, category: 1, dynasty: '东汉' },
    { id: '21', name: '五禽戏', symbolSize: 50, category: 1, dynasty: '东汉' },
    { id: '22', name: '张仲景', symbolSize: 75, category: 0, dynasty: '东汉' },
    { id: '23', name: '伤寒杂病论', symbolSize: 60, category: 1, dynasty: '东汉' },
    { id: '24', name: '金匮要略', symbolSize: 55, category: 1, dynasty: '东汉' },
    { id: '25', name: '陶弘景', symbolSize: 65, category: 0, dynasty: '南朝梁' },
    { id: '26', name: '神农本草经集注', symbolSize: 55, category: 1, dynasty: '南朝梁' },
    { id: '27', name: '本草经集注', symbolSize: 50, category: 1, dynasty: '南朝梁' },
    { id: '28', name: '郦道元', symbolSize: 65, category: 0, dynasty: '北魏' },
    { id: '29', name: '水经注', symbolSize: 55, category: 1, dynasty: '北魏' },
    { id: '30', name: '孙思邈', symbolSize: 75, category: 0, dynasty: '唐' },
    { id: '31', name: '备急千金要方', symbolSize: 60, category: 1, dynasty: '唐' },
    { id: '32', name: '千金翼方', symbolSize: 55, category: 1, dynasty: '唐' },
    { id: '33', name: '王焘', symbolSize: 65, category: 0, dynasty: '唐' },
    { id: '34', name: '外台秘要', symbolSize: 55, category: 1, dynasty: '唐' },
    { id: '35', name: '苏颂', symbolSize: 70, category: 0, dynasty: '宋' },
    { id: '36', name: '本草图经', symbolSize: 55, category: 1, dynasty: '宋' },
    { id: '37', name: '新仪象法要', symbolSize: 50, category: 1, dynasty: '宋' },
    { id: '38', name: '郭守敬', symbolSize: 70, category: 0, dynasty: '元' },
    { id: '39', name: '授时历', symbolSize: 55, category: 1, dynasty: '元' },
    { id: '40', name: '测圆海镜', symbolSize: 50, category: 1, dynasty: '元' },
    { id: '41', name: '李冶', symbolSize: 65, category: 0, dynasty: '元' },
    { id: '42', name: '测圆海镜细草', symbolSize: 50, category: 1, dynasty: '元' },
    { id: '43', name: '益古演段', symbolSize: 50, category: 1, dynasty: '元' },
    { id: '44', name: '朱载堉', symbolSize: 65, category: 0, dynasty: '明' },
    { id: '45', name: '律学新说', symbolSize: 50, category: 1, dynasty: '明' },
    { id: '46', name: '徐霞客', symbolSize: 70, category: 0, dynasty: '明' },
    { id: '47', name: '徐霞客游记', symbolSize: 55, category: 1, dynasty: '明' },
    { id: '48', name: '李诫', symbolSize: 65, category: 0, dynasty: '宋' },
    { id: '49', name: '营造法式', symbolSize: 55, category: 1, dynasty: '宋' },
    { id: '50', name: '墨子', symbolSize: 70, category: 0, dynasty: '先秦' },
    { id: '51', name: '墨经', symbolSize: 60, category: 1, dynasty: '先秦' },
    { id: '52', name: '扁鹊', symbolSize: 65, category: 0, dynasty: '先秦' },
    { id: '53', name: '难经', symbolSize: 50, category: 1, dynasty: '先秦' },
    { id: '54', name: '许慎', symbolSize: 65, category: 0, dynasty: '东汉' },
    { id: '55', name: '说文解字', symbolSize: 55, category: 1, dynasty: '东汉' },
    { id: '56', name: '李淳风', symbolSize: 65, category: 0, dynasty: '唐' },
    { id: '57', name: '麟德历', symbolSize: 50, category: 1, dynasty: '唐' },
    { id: '58', name: '王夫之', symbolSize: 65, category: 0, dynasty: '清' },
    { id: '59', name: '船山全书', symbolSize: 55, category: 1, dynasty: '清' },
    { id: '60', name: '戴震', symbolSize: 65, category: 0, dynasty: '清' },
    { id: '61', name: '孟子字义疏证', symbolSize: 50, category: 1, dynasty: '清' },
    { id: '62', name: '梅文鼎', symbolSize: 70, category: 0, dynasty: '清' },
    { id: '63', name: '历学答问', symbolSize: 50, category: 1, dynasty: '清' },
    { id: '64', name: '勾股举要', symbolSize: 50, category: 1, dynasty: '清' },
    { id: '65', name: '李善兰', symbolSize: 70, category: 0, dynasty: '清' },
    { id: '66', name: '代数学', symbolSize: 55, category: 1, dynasty: '清' },
    { id: '67', name: '傅山', symbolSize: 65, category: 0, dynasty: '清' },
    { id: '68', name: '药言', symbolSize: 50, category: 1, dynasty: '清' },
    { id: '69', name: '汤若望', symbolSize: 70, category: 0, dynasty: '明' },
    { id: '70', name: '崇祯历书', symbolSize: 55, category: 1, dynasty: '明' },
    { id: '71', name: '钱塘', symbolSize: 65, category: 0, dynasty: '宋' },
    { id: '72', name: '海塘志', symbolSize: 50, category: 1, dynasty: '宋' },
    { id: '73', name: '毕升', symbolSize: 70, category: 0, dynasty: '宋' },
    { id: '74', name: '活字印刷术', symbolSize: 60, category: 1, dynasty: '宋' },
    { id: '75', name: '叶恭绰', symbolSize: 65, category: 0, dynasty: '民国' },
    { id: '76', name: '中国科学史论集', symbolSize: 55, category: 1, dynasty: '民国' },
    { id: '77', name: '李约瑟', symbolSize: 75, category: 0, dynasty: '民国' },
    { id: '78', name: '中国科学技术史', symbolSize: 65, category: 1, dynasty: '民国' },
  ],
  links: [
    { source: '0', target: '1' },
    { source: '0', target: '2' },
    { source: '0', target: '3' },
    { source: '4', target: '5' },
    { source: '6', target: '7' },
    { source: '8', target: '9' },
    { source: '10', target: '11' },
    { source: '12', target: '13' },
    { source: '14', target: '15' },
    { source: '17', target: '16' },
    { source: '17', target: '18' },
    { source: '19', target: '20' },
    { source: '19', target: '21' },
    { source: '22', target: '23' },
    { source: '22', target: '24' },
    { source: '25', target: '26' },
    { source: '25', target: '27' },
    { source: '28', target: '29' },
    { source: '30', target: '31' },
    { source: '30', target: '32' },
    { source: '33', target: '34' },
    { source: '35', target: '36' },
    { source: '35', target: '37' },
    { source: '38', target: '39' },
    { source: '38', target: '40' },
    { source: '41', target: '42' },
    { source: '41', target: '43' },
    { source: '44', target: '45' },
    { source: '46', target: '47' },
    { source: '48', target: '49' },
    { source: '50', target: '51' },
    { source: '52', target: '53' },
    { source: '54', target: '55' },
    { source: '56', target: '57' },
    { source: '58', target: '59' },
    { source: '60', target: '61' },
    { source: '62', target: '63' },
    { source: '62', target: '64' },
    { source: '65', target: '66' },
    { source: '67', target: '68' },
    { source: '69', target: '70' },
    { source: '71', target: '72' },
    { source: '73', target: '74' },
    { source: '75', target: '76' },
    { source: '77', target: '78' }
  ]
};

// 朝代特色著作
export const dynastyWorks = {
  '史前至夏商周': [
    { name: '周髀算经', author: '未知', year: -1046, category: '数学', significance: '中国最早的数学著作之一，详细记载了勾股定理等数学知识，展示了早期中国人天文与几何学的发展。' },
    { name: '考工记', author: '未知', year: -500, category: '工艺学', significance: '周代官修六艺之一，详细记录了各种手工业生产工艺与标准，是世界最早的手工业技术专著之一。' },
    { name: '墨经', author: '墨家', year: -400, category: '物理学', significance: '记载了古代墨家的科学成就，包含光学、力学等物理学知识，以及逻辑学思想。' }
  ],
  '秦汉': [
    { name: '黄帝内经', author: '未知', year: -100, category: '医学', significance: '中医理论体系的奠基之作，系统阐述了中医基本理论、生理病理、诊断与治疗方法，对后世影响深远。' },
    { name: '九章算术', author: '未知', year: 100, category: '数学', significance: '系统总结了先秦至汉代的数学成就，确立了中算的基本框架和术语体系，奠定了中国传统数学的基础。' },
    { name: '伤寒杂病论', author: '张仲景', year: 200, category: '医学', significance: '首创"辨证论治"诊疗方法，被誉为"方书之祖"，确立了中医临床基本原则。' },
    { name: '马王堆医书', author: '未知', year: -168, category: '医学', significance: '汉墓出土医书，包含《五十二病方》《导引图》等，是研究早期中医理论与实践的珍贵资料。' }
  ],
  '魏晋南北朝': [
    { name: '水经注', author: '郦道元', year: 520, category: '地理', significance: '详细记录了古代中国的江河水系与地理情况，附有地理、历史、物产等丰富资料，是中国古代地理学的代表作。' },
    { name: '神农本草经集注', author: '陶弘景', year: 500, category: '药学', significance: '整理并注释《神农本草经》，对药物进行系统分类和研究，是中国药物学发展的重要里程碑。' },
    { name: '齐民要术', author: '贾思勰', year: 544, category: '农学', significance: '北魏时期农学巨著，全面总结了中国古代农业生产技术，是世界农学史上的杰出贡献。' }
  ],
  '隋唐五代': [
    { name: '诸病源候论', author: '巢元方', year: 610, category: '医学', significance: '世界上第一部系统论述疾病病因病理的专著，开创了"病因病机"研究，对中医学发展具有划时代意义。' },
    { name: '唐本草', author: '苏敬等', year: 659, category: '药学', significance: '唐代官修本草书，收载药物850种，是中国第一部彩色药物插图本，对本草学影响深远。' },
    { name: '千金要方', author: '孙思邈', year: 652, category: '医学', significance: '集唐代前医学成就之大成，创立了系统的妇科、儿科理论，并首次提出医德"大医精诚"。' },
    { name: '麟德历', author: '李淳风', year: 665, category: '天文历法', significance: '唐代精确历法，修订岁差值，计算精度提高，反映了唐代天文学的高度发展。' }
  ],
  '宋辽金': [
    { name: '梦溪笔谈', author: '沈括', year: 1086, category: '综合', significance: '记录了天文、地质、数学、物理、化学等多学科科技成就，是中国科学史的百科全书，展现了宋代科学的高度。' },
    { name: '太平惠民和剂局方', author: '陈师文等', year: 1151, category: '医学', significance: '宋代官方药方集，系统整理了常用方剂，对后世方剂学影响巨大，促进了中药学的标准化。' },
    { name: '活字印刷术', author: '毕升', year: 1041, category: '工艺技术', significance: '发明了世界上第一种活字印刷技术，极大推动了文化的传播与科技的发展。' },
    { name: '营造法式', author: '李诫', year: 1103, category: '建筑学', significance: '系统总结了宋代建筑技术与标准，是研究中国古代建筑艺术与科学的重要文献。' }
  ],
  '元': [
    { name: '授时历', author: '郭守敬等', year: 1280, category: '天文', significance: '是当时世界上最精确的历法，将一年定为365.2425天，比西方格里历还早300多年，展示了元代天文学成就。' },
    { name: '农桑辑要', author: '司农司', year: 1273, category: '农学', significance: '元代官方农学著作，系统总结了农作物栽培技术与经验，对农业生产发展有重要指导意义。' },
    { name: '测圆海镜', author: '李冶', year: 1248, category: '数学', significance: '系统运用天元术解决高次方程问题，是中国代数学发展的重要成果。' }
  ],
  '明': [
    { name: '本草纲目', author: '李时珍', year: 1578, category: '药学', significance: '集明代以前本草学之大成，收载药物1892种，系统总结了中医药学理论与实践，被誉为"东方医学百科全书"。' },
    { name: '天工开物', author: '宋应星', year: 1637, category: '工艺', significance: '系统记录了中国古代农业和手工业生产技术，涵盖冶金、制盐、造纸等多个领域，被誉为"中国17世纪的工艺百科全书"。' },
    { name: '农政全书', author: '徐光启', year: 1639, category: '农学', significance: '明末农学巨著，总结历代农业技术，并融合西方先进农艺，实现了中西农学的首次交流与融合。' },
    { name: '崇祯历书', author: '徐光启、李天经、汤若望', year: 1634, category: '天文历法', significance: '中西合作编撰的历法，标志着西方近代天文学知识首次系统传入中国。' }
  ],
  '清': [
    { name: '医宗金鉴', author: '吴谦等', year: 1742, category: '医学', significance: '清代官修医学丛书，集中医各科之大成，成为清代中医教育与实践的权威指南。' },
    { name: '植物名实图考', author: '吴其浚', year: 1848, category: '植物学', significance: '记录植物1800余种，是中国古代植物学集大成之作，对植物分类学发展贡献显著。' },
    { name: '代数学', author: '李善兰（译）', year: 1859, category: '数学', significance: '首次将西方近代高等数学系统引入中国，开创了中国近代数学的新纪元。' },
    { name: '四库全书', author: '纪昀等', year: 1782, category: '综合', significance: '清代大型丛书，收录古代科技著作数千种，是研究中国古代科技史的重要文献库。' }
  ],
  '民国': [
    { name: '中国科学史论集', author: '叶恭绰', year: 1926, category: '科学史', significance: '较早系统研究中国古代科技的著作，为现代中国科技史研究奠定基础。' },
    { name: '中国科学技术史', author: '李约瑟', year: 1954, category: '科学史', significance: '外国学者研究中国科技史的代表作，全面系统地介绍了中国古代科技成就，引起国际学术界对中国科技史的广泛关注。' },
    { name: '中国天文学史', author: '陈遵妫', year: 1934, category: '天文史', significance: '系统总结中国古代天文学成就，对传统天文学进行现代科学解读，是中国天文学史研究的奠基之作。' }
  ]
};

// 统计数据
export const statsData = [
  { value: '12,800+', label: '已收录古代科技文献', progressValue: 85 },
  { value: '42%', label: '医药类著作占比', progressValue: 42 },
  { value: '65', label: '国家级珍贵科技古籍', progressValue: 65 }
];

// 更新的统计数据
export const updatedStatsData = [
  { value: '5,200+', label: '先秦至宋代科技著作', progressValue: 70 },
  { value: '6,800+', label: '明清至民国科技著作', progressValue: 80 },
  { value: '38%', label: '完整保存文献比例', progressValue: 38 }
]; 