// MFI Market Analysis Report - Charts
(function() {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var bg2 = style.getPropertyValue('--bg2').trim();

  // Common text style
  var textStyle = {
    color: ink,
    fontFamily: '"Noto Sans CJK SC", "PingFang SC", "Microsoft YaHei", sans-serif',
    fontSize: 12
  };

  // --- Chart: GDP Trend (Section 2) ---
  var gdpChart = echarts.init(document.getElementById('chart-gdp-trend'), null, { renderer: 'svg' });
  gdpChart.setOption({
    animation: false,
    tooltip: { trigger: 'axis', appendToBody: true },
    legend: {
      data: ['GDP增速', '制造业增速', '制造业GDP占比(%)'],
      textStyle: textStyle,
      top: 0
    },
    grid: { left: '3%', right: '4%', bottom: '3%', top: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      data: ['2022', '2023', '2024', '2025'],
      axisLine: { lineStyle: { color: rule } },
      axisLabel: { color: muted }
    },
    yAxis: [
      {
        type: 'value',
        name: '增速(%)',
        position: 'left',
        axisLine: { lineStyle: { color: rule } },
        axisLabel: { color: muted },
        splitLine: { lineStyle: { color: rule, type: 'dashed' } },
        min: 4,
        max: 6
      },
      {
        type: 'value',
        name: '占比(%)',
        position: 'right',
        axisLine: { lineStyle: { color: rule } },
        axisLabel: { color: muted },
        splitLine: { show: false },
        min: 18,
        max: 19.5
      }
    ],
    series: [
      {
        name: 'GDP增速',
        type: 'bar',
        data: [5.31, 5.05, 5.03, 5.11],
        itemStyle: { color: accent },
        barWidth: '18%',
        label: { show: true, position: 'top', color: ink, fontSize: 10, formatter: '{c}%' }
      },
      {
        name: '制造业增速',
        type: 'bar',
        data: [null, 4.64, null, 5.4],
        itemStyle: { color: accent2 },
        barWidth: '18%',
        label: { show: true, position: 'top', color: ink, fontSize: 10, formatter: '{c}%' }
      },
      {
        name: '制造业GDP占比(%)',
        type: 'line',
        yAxisIndex: 1,
        data: [18.34, 18.67, null, 19.07],
        itemStyle: { color: ink },
        lineStyle: { width: 2, type: 'dashed' },
        symbol: 'circle',
        symbolSize: 8,
        connectNulls: true,
        label: { show: true, position: 'top', color: ink, fontSize: 11, fontWeight: 'bold', formatter: '{c}%' }
      }
    ],
    graphic: [
      {
        type: 'text',
        left: 'center',
        bottom: 8,
        style: {
          text: '数据来源：印尼中央统计局（BPS）2026年2月发布',
          fill: muted,
          fontSize: 11,
          textAlign: 'center'
        }
      }
    ]
  });
  window.addEventListener('resize', function() { gdpChart.resize(); });

  // --- Chart: FDI Source Countries (Section 2) ---
  var fdiChart = echarts.init(document.getElementById('chart-fdi-sector'), null, { renderer: 'svg' });
  fdiChart.setOption({
    animation: false,
    tooltip: { trigger: 'item', appendToBody: true, formatter: '{b}: {c}亿美元 ({d}%)' },
    legend: {
      orient: 'vertical',
      right: '5%',
      top: 'center',
      textStyle: textStyle
    },
    series: [
      {
        name: 'FDI来源国分布',
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 4,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: { show: false, position: 'center' },
        emphasis: {
          label: { show: true, fontSize: 14, fontWeight: 'bold' }
        },
        labelLine: { show: false },
        data: [
          { value: 174, name: '新加坡', itemStyle: { color: accent } },
          { value: 106, name: '中国香港', itemStyle: { color: accent2 } },
          { value: 75, name: '中国内地', itemStyle: { color: '#e53935' } },
          { value: 55, name: '日本', itemStyle: { color: accent + '88' } },
          { value: 45, name: '美国', itemStyle: { color: accent2 + '88' } },
          { value: 80, name: '其他国家/地区', itemStyle: { color: muted + '66' } }
        ]
      }
    ],
    graphic: [
      {
        type: 'text',
        left: 'center',
        bottom: 8,
        style: {
          text: '数据来源：印尼投资部(BKPM)、香港印尼商会白皮书 2026',
          fill: muted,
          fontSize: 11,
          textAlign: 'center'
        }
      }
    ]
  });
  window.addEventListener('resize', function() { fdiChart.resize(); });

  // --- Chart: Promotion Index (Section 4.9) ---
  var promoChartEl = document.getElementById('chart-promo-index');
  if (promoChartEl) {
    var promoChart = echarts.init(promoChartEl, null, { renderer: 'svg' });
    promoChart.setOption({
      animation: false,
      tooltip: { trigger: 'axis', appendToBody: true, axisPointer: { type: 'shadow' } },
      legend: {
        data: ['内容数量', '覆盖广度(百分制)', '互动强度(百分制)'],
        textStyle: textStyle,
        top: 0
      },
      grid: { left: '3%', right: '4%', bottom: '12%', top: '15%', containLabel: true },
      xAxis: {
        type: 'category',
        data: ['微信公众号', '微信视频号', '抖音', '小红书', '行业垂直媒体', '商业资讯平台'],
        axisLine: { lineStyle: { color: rule } },
        axisLabel: { color: muted, fontSize: 11, interval: 0 }
      },
      yAxis: {
        type: 'value',
        name: '指数值',
        axisLine: { lineStyle: { color: rule } },
        axisLabel: { color: muted },
        splitLine: { lineStyle: { color: rule, type: 'dashed' } },
        max: 100
      },
      series: [
        {
          name: '内容数量',
          type: 'bar',
          data: [40, 5, 35, 20, 50, 45],
          itemStyle: { color: accent },
          barWidth: '18%'
        },
        {
          name: '覆盖广度(百分制)',
          type: 'bar',
          data: [55, 10, 30, 15, 60, 50],
          itemStyle: { color: accent2 },
          barWidth: '18%'
        },
        {
          name: '互动强度(百分制)',
          type: 'bar',
          data: [35, 8, 25, 20, 20, 15],
          itemStyle: { color: '#e53935' },
          barWidth: '18%'
        }
      ],
      graphic: [
        {
          type: 'text',
          left: 'center',
          bottom: 8,
          style: {
            text: '注：内容数量为估算篇数（百分制换算），覆盖广度=触达人群规模评分，互动强度=点赞/评论/转发综合评分',
            fill: muted,
            fontSize: 10,
            textAlign: 'center'
          }
        }
      ]
    });
    window.addEventListener('resize', function() { promoChart.resize(); });
  }

  // --- China Map: Exhibitor Distribution (Section 5.3) ---
  var chinaMapEl = document.getElementById('china-map');
  if (chinaMapEl) {
    // Simplified China map with key cities marked
    var svgNS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 900 550');
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '500px');
    svg.style.fontFamily = '"Noto Sans CJK SC", "PingFang SC", "Microsoft YaHei", sans-serif';

    // Background
    var bg = document.createElementNS(svgNS, 'rect');
    bg.setAttribute('width', '900');
    bg.setAttribute('height', '550');
    bg.setAttribute('fill', 'transparent');
    svg.appendChild(bg);

    // China outline (simplified path)
    var chinaPath = document.createElementNS(svgNS, 'path');
    chinaPath.setAttribute('d', 'M 120,120 L 180,90 L 250,75 L 320,70 L 400,65 L 480,70 L 560,80 L 620,95 L 680,110 L 720,130 L 740,160 L 755,195 L 760,230 L 750,270 L 730,300 L 700,320 L 670,335 L 650,360 L 660,395 L 680,420 L 670,445 L 640,460 L 600,455 L 570,440 L 540,450 L 510,470 L 480,485 L 445,480 L 410,465 L 380,450 L 350,455 L 320,470 L 290,480 L 260,470 L 235,450 L 210,430 L 190,405 L 175,375 L 160,345 L 145,315 L 130,280 L 120,245 L 115,210 L 118,175 L 120,120 Z');
    chinaPath.setAttribute('fill', 'rgba(26, 115, 232, 0.08)');
    chinaPath.setAttribute('stroke', 'rgba(26, 115, 232, 0.5)');
    chinaPath.setAttribute('stroke-width', '1.5');
    svg.appendChild(chinaPath);

    // Region highlight areas
    // Yangtze River Delta (长三角)
    var yrd = document.createElementNS(svgNS, 'ellipse');
    yrd.setAttribute('cx', '620');
    yrd.setAttribute('cy', '330');
    yrd.setAttribute('rx', '70');
    yrd.setAttribute('ry', '45');
    yrd.setAttribute('fill', 'rgba(26, 115, 232, 0.15)');
    yrd.setAttribute('stroke', 'rgba(26, 115, 232, 0.6)');
    yrd.setAttribute('stroke-width', '1.5');
    yrd.setAttribute('stroke-dasharray', '4,3');
    svg.appendChild(yrd);
    var yrdLabel = document.createElementNS(svgNS, 'text');
    yrdLabel.setAttribute('x', '620');
    yrdLabel.setAttribute('y', '275');
    yrdLabel.setAttribute('text-anchor', 'middle');
    yrdLabel.setAttribute('fill', '#1a73e8');
    yrdLabel.setAttribute('font-size', '13');
    yrdLabel.setAttribute('font-weight', 'bold');
    yrdLabel.textContent = '长三角集群 40-45%';
    svg.appendChild(yrdLabel);

    // Pearl River Delta (珠三角)
    var prd = document.createElementNS(svgNS, 'ellipse');
    prd.setAttribute('cx', '580');
    prd.setAttribute('cy', '455');
    prd.setAttribute('rx', '55');
    prd.setAttribute('ry', '35');
    prd.setAttribute('fill', 'rgba(52, 168, 83, 0.15)');
    prd.setAttribute('stroke', 'rgba(52, 168, 83, 0.6)');
    prd.setAttribute('stroke-width', '1.5');
    prd.setAttribute('stroke-dasharray', '4,3');
    svg.appendChild(prd);
    var prdLabel = document.createElementNS(svgNS, 'text');
    prdLabel.setAttribute('x', '580');
    prdLabel.setAttribute('y', '410');
    prdLabel.setAttribute('text-anchor', 'middle');
    prdLabel.setAttribute('fill', '#34a853');
    prdLabel.setAttribute('font-size', '13');
    prdLabel.setAttribute('font-weight', 'bold');
    prdLabel.textContent = '珠三角集群 20-25%';
    svg.appendChild(prdLabel);

    // Bohai Rim (环渤海)
    var br = document.createElementNS(svgNS, 'ellipse');
    br.setAttribute('cx', '640');
    br.setAttribute('cy', '180');
    br.setAttribute('rx', '65');
    br.setAttribute('ry', '40');
    br.setAttribute('fill', 'rgba(251, 188, 4, 0.15)');
    br.setAttribute('stroke', 'rgba(251, 188, 4, 0.6)');
    br.setAttribute('stroke-width', '1.5');
    br.setAttribute('stroke-dasharray', '4,3');
    svg.appendChild(br);
    var brLabel = document.createElementNS(svgNS, 'text');
    brLabel.setAttribute('x', '640');
    brLabel.setAttribute('y', '130');
    brLabel.setAttribute('text-anchor', 'middle');
    brLabel.setAttribute('fill', '#fbbc04');
    brLabel.setAttribute('font-size', '13');
    brLabel.setAttribute('font-weight', 'bold');
    brLabel.textContent = '环渤海集群 15-20%';
    svg.appendChild(brLabel);

    // City markers function
    function addCity(cx, cy, name, type, size) {
      var color = type === 'primary' ? '#e53935' : '#1a73e8';
      var r = size || 5;

      // Outer pulse ring
      var pulse = document.createElementNS(svgNS, 'circle');
      pulse.setAttribute('cx', cx);
      pulse.setAttribute('cy', cy);
      pulse.setAttribute('r', r * 1.8);
      pulse.setAttribute('fill', color);
      pulse.setAttribute('opacity', '0.2');
      svg.appendChild(pulse);

      // Dot
      var dot = document.createElementNS(svgNS, 'circle');
      dot.setAttribute('cx', cx);
      dot.setAttribute('cy', cy);
      dot.setAttribute('r', r);
      dot.setAttribute('fill', color);
      dot.setAttribute('stroke', '#fff');
      dot.setAttribute('stroke-width', '1.5');
      svg.appendChild(dot);

      // Label
      var label = document.createElementNS(svgNS, 'text');
      label.setAttribute('x', cx + r + 4);
      label.setAttribute('y', cy + 4);
      label.setAttribute('fill', '#202124');
      label.setAttribute('font-size', type === 'primary' ? '12' : '11');
      label.setAttribute('font-weight', type === 'primary' ? 'bold' : 'normal');
      label.textContent = name;
      svg.appendChild(label);
    }

    // Primary cities (核心产业基地 - 红点)
    addCity(635, 340, '上海', 'primary', 7);
    addCity(600, 350, '宁波', 'primary', 6);
    addCity(575, 360, '温州', 'primary', 6);
    addCity(645, 350, '苏州', 'primary', 6);
    addCity(570, 450, '深圳', 'primary', 7);
    addCity(555, 445, '东莞', 'primary', 6);
    addCity(650, 200, '北京', 'primary', 7);
    addCity(625, 180, '天津', 'primary', 6);

    // Secondary cities (一般产业基地 - 蓝点)
    addCity(660, 355, '无锡', 'secondary', 4);
    addCity(670, 360, '常州', 'secondary', 4);
    addCity(590, 365, '台州', 'secondary', 4);
    addCity(620, 370, '杭州', 'secondary', 4);
    addCity(665, 390, '马鞍山', 'secondary', 4);
    addCity(540, 440, '佛山', 'secondary', 4);
    addCity(520, 445, '中山', 'secondary', 4);
    addCity(565, 465, '广州', 'secondary', 4);
    addCity(605, 175, '济南', 'secondary', 4);
    addCity(590, 165, '烟台', 'secondary', 4);
    addCity(610, 155, '青岛', 'secondary', 4);
    addCity(575, 190, '沧州', 'secondary', 4);
    addCity(500, 420, '厦门', 'secondary', 4);
    addCity(380, 380, '成都', 'secondary', 4);
    addCity(530, 320, '武汉', 'secondary', 4);
    addCity(555, 370, '长沙', 'secondary', 4);

    // Legend
    var legendY = 30;
    var legendX = 30;

    var legendTitle = document.createElementNS(svgNS, 'text');
    legendTitle.setAttribute('x', legendX);
    legendTitle.setAttribute('y', legendY);
    legendTitle.setAttribute('fill', '#202124');
    legendTitle.setAttribute('font-size', '13');
    legendTitle.setAttribute('font-weight', 'bold');
    legendTitle.textContent = '图例说明';
    svg.appendChild(legendTitle);

    // Red dot
    var legendDot1 = document.createElementNS(svgNS, 'circle');
    legendDot1.setAttribute('cx', legendX + 8);
    legendDot1.setAttribute('cy', legendY + 22);
    legendDot1.setAttribute('r', '6');
    legendDot1.setAttribute('fill', '#e53935');
    legendDot1.setAttribute('stroke', '#fff');
    legendDot1.setAttribute('stroke-width', '1.5');
    svg.appendChild(legendDot1);
    var legendText1 = document.createElementNS(svgNS, 'text');
    legendText1.setAttribute('x', legendX + 22);
    legendText1.setAttribute('y', legendY + 26);
    legendText1.setAttribute('fill', '#5f6368');
    legendText1.setAttribute('font-size', '12');
    legendText1.textContent = '核心产业基地（重点招募城市）';
    svg.appendChild(legendText1);

    // Blue dot
    var legendDot2 = document.createElementNS(svgNS, 'circle');
    legendDot2.setAttribute('cx', legendX + 8);
    legendDot2.setAttribute('cy', legendY + 45);
    legendDot2.setAttribute('r', '5');
    legendDot2.setAttribute('fill', '#1a73e8');
    legendDot2.setAttribute('stroke', '#fff');
    legendDot2.setAttribute('stroke-width', '1.5');
    svg.appendChild(legendDot2);
    var legendText2 = document.createElementNS(svgNS, 'text');
    legendText2.setAttribute('x', legendX + 22);
    legendText2.setAttribute('y', legendY + 49);
    legendText2.setAttribute('fill', '#5f6368');
    legendText2.setAttribute('font-size', '12');
    legendText2.textContent = '重要产业城市（一般招募城市）';
    svg.appendChild(legendText2);

    // Data source
    var srcText = document.createElementNS(svgNS, 'text');
    srcText.setAttribute('x', '450');
    srcText.setAttribute('y', '530');
    srcText.setAttribute('text-anchor', 'middle');
    srcText.setAttribute('fill', '#9aa0a6');
    srcText.setAttribute('font-size', '11');
    srcText.textContent = '数据来源：MFI 2025中国展商名录分析、中国制造业产业集群分布';
    svg.appendChild(srcText);

    chinaMapEl.appendChild(svg);
  }

  // --- Chart: China Export Products (Section 3) ---
  var exportChart = echarts.init(document.getElementById('chart-china-export'), null, { renderer: 'svg' });
  exportChart.setOption({
    animation: false,
    tooltip: { trigger: 'axis', appendToBody: true, axisPointer: { type: 'shadow' } },
    grid: { left: '3%', right: '4%', bottom: '3%', top: '5%', containLabel: true },
    xAxis: {
      type: 'value',
      name: '亿美元',
      axisLine: { lineStyle: { color: rule } },
      axisLabel: { color: muted },
      splitLine: { lineStyle: { color: rule, type: 'dashed' } }
    },
    yAxis: {
      type: 'category',
      data: [
        '锂离子电池',
        '电动汽车',
        '柴油货车',
        '集成电路',
        '智能手机',
        '挖掘机',
        '便携数据处理设备',
        '智能手机零件',
        '浮动式钻探平台'
      ],
      axisLine: { lineStyle: { color: rule } },
      axisLabel: { color: ink, fontSize: 11 }
    },
    series: [
      {
        name: '出口额',
        type: 'bar',
        data: [4.41, 6.6, 6.4, 8.16, 6.2, 8.8, 10.0, 11.3, 12.95],
        itemStyle: {
          color: function(params) {
            var idx = params.dataIndex;
            if (idx >= 6) return accent;
            if (idx >= 3) return accent2;
            return muted + '99';
          },
          borderRadius: [0, 4, 4, 0]
        },
        barWidth: '55%',
        label: {
          show: true,
          position: 'right',
          color: ink,
          fontSize: 11,
          formatter: '{c}'
        }
      }
    ]
  });
  window.addEventListener('resize', function() { exportChart.resize(); });

  // --- Chart: MFI Scale (Section 4) ---
  var mfiChart = echarts.init(document.getElementById('chart-mfi-scale'), null, { renderer: 'svg' });
  mfiChart.setOption({
    animation: false,
    tooltip: { trigger: 'axis', appendToBody: true, axisPointer: { type: 'cross' } },
    legend: {
      data: ['展商数量(家)', '专业观众(人)', '展览面积(万㎡)'],
      textStyle: textStyle,
      top: 0
    },
    grid: { left: '3%', right: '10%', bottom: '12%', top: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      data: ['2022', '2023', '2024', '2025'],
      axisLine: { lineStyle: { color: rule } },
      axisLabel: { color: muted }
    },
    yAxis: [
      {
        type: 'value',
        name: '展商(家) / 观众(人)',
        position: 'left',
        axisLine: { lineStyle: { color: rule } },
        axisLabel: { color: muted },
        splitLine: { lineStyle: { color: rule, type: 'dashed' } }
      },
      {
        type: 'value',
        name: '展览面积(万㎡)',
        position: 'right',
        axisLine: { lineStyle: { color: rule } },
        axisLabel: { color: muted },
        splitLine: { show: false },
        min: 2.5,
        max: 4.5
      }
    ],
    series: [
      {
        name: '展商数量(家)',
        type: 'bar',
        data: [1500, 1542, 1371, 1300],
        itemStyle: { color: accent },
        barWidth: '16%',
        label: {
          show: true,
          position: 'top',
          color: ink,
          fontSize: 10,
          formatter: '{c}'
        }
      },
      {
        name: '专业观众(人)',
        type: 'bar',
        data: [30000, 35485, 37520, 41000],
        itemStyle: { color: accent2 },
        barWidth: '16%',
        label: {
          show: true,
          position: 'top',
          color: ink,
          fontSize: 10,
          formatter: function(p) { return (p.value / 10000).toFixed(1) + '万'; }
        }
      },
      {
        name: '展览面积(万㎡)',
        type: 'line',
        yAxisIndex: 1,
        data: [3.64, 3.78, 3.46, 3.66],
        itemStyle: { color: ink },
        lineStyle: { width: 2, type: 'solid' },
        symbol: 'circle',
        symbolSize: 10,
        connectNulls: false,
        label: {
          show: true,
          position: 'top',
          color: ink,
          fontSize: 11,
          fontWeight: 'bold',
          formatter: '{c}'
        }
      }
    ],
    graphic: [
      {
        type: 'text',
        left: 'center',
        bottom: 8,
        style: {
          text: '数据来源：Manufacturing Indonesia 2025展后报告（Area Covered: 36,603 SQM）、各届展后报告',
          fill: muted,
          fontSize: 11,
          textAlign: 'center'
        }
      }
    ]
  });
  window.addEventListener('resize', function() { mfiChart.resize(); });

  // --- Chart: Exhibitor Category Distribution (Section 5) ---
  var catChart = echarts.init(document.getElementById('chart-exhibitor-category'), null, { renderer: 'svg' });
  catChart.setOption({
    animation: false,
    tooltip: { trigger: 'item', appendToBody: true, formatter: '{b}: {c}家 ({d}%)' },
    legend: {
      orient: 'vertical',
      right: '3%',
      top: 'center',
      textStyle: textStyle,
      itemWidth: 12,
      itemHeight: 12
    },
    series: [
      {
        name: '品类分布',
        type: 'pie',
        radius: ['35%', '65%'],
        center: ['32%', '50%'],
        itemStyle: {
          borderRadius: 3,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: { show: false },
        emphasis: {
          label: { show: true, fontSize: 12, fontWeight: 'bold' }
        },
        data: [
          { value: 45, name: '五金工具/磨料磨具', itemStyle: { color: accent } },
          { value: 35, name: '机床及加工设备', itemStyle: { color: accent2 } },
          { value: 25, name: '工业自动化/电气', itemStyle: { color: muted + 'cc' } },
          { value: 22, name: '焊接与切割设备', itemStyle: { color: accent + '99' } },
          { value: 18, name: '模具及配件', itemStyle: { color: accent2 + '99' } },
          { value: 15, name: '检测与量具', itemStyle: { color: muted + '88' } },
          { value: 14, name: '激光设备', itemStyle: { color: accent + '77' } },
          { value: 12, name: '通用机械/物流', itemStyle: { color: accent2 + '77' } },
          { value: 7, name: '其他', itemStyle: { color: muted + '55' } }
        ]
      }
    ]
  });
  window.addEventListener('resize', function() { catChart.resize(); });

  // --- Chart: Expo Comparison (Section 6) ---
  var expoChart = echarts.init(document.getElementById('chart-expo-compare'), null, { renderer: 'svg' });
  expoChart.setOption({
    animation: false,
    tooltip: { trigger: 'axis', appendToBody: true, axisPointer: { type: 'shadow' } },
    legend: {
      data: ['展览面积(万㎡)', '展商数量(百家)', '专业观众(万人)'],
      textStyle: textStyle,
      top: 0
    },
    grid: { left: '3%', right: '4%', bottom: '3%', top: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      data: ['泰国Manufacturing Expo', '马来西亚METALTECH', '印尼Manufacturing Indonesia', '越南MTA Vietnam'],
      axisLine: { lineStyle: { color: rule } },
      axisLabel: { color: ink, fontSize: 11, interval: 0, rotate: 15 }
    },
    yAxis: {
      type: 'value',
      axisLine: { lineStyle: { color: rule } },
      axisLabel: { color: muted },
      splitLine: { lineStyle: { color: rule, type: 'dashed' } }
    },
    series: [
      {
        name: '展览面积(万㎡)',
        type: 'bar',
        data: [6.0, 4.5, 3.5, 1.5],
        itemStyle: { color: accent, borderRadius: [4, 4, 0, 0] },
        barWidth: '18%'
      },
      {
        name: '展商数量(百家)',
        type: 'bar',
        data: [21, 6.5, 14, 4],
        itemStyle: { color: accent2, borderRadius: [4, 4, 0, 0] },
        barWidth: '18%'
      },
      {
        name: '专业观众(万人)',
        type: 'bar',
        data: [5.56, 4.5, 3.8, 1.25],
        itemStyle: { color: muted + '99', borderRadius: [4, 4, 0, 0] },
        barWidth: '18%'
      }
    ]
  });
  window.addEventListener('resize', function() { expoChart.resize(); });

  // --- Chart: Growth Target (Section 8) ---
  var growthChart = echarts.init(document.getElementById('chart-growth-target'), null, { renderer: 'svg' });
  growthChart.setOption({
    animation: false,
    tooltip: { trigger: 'axis', appendToBody: true },
    grid: { left: '3%', right: '4%', bottom: '3%', top: '10%', containLabel: true },
    xAxis: {
      type: 'category',
      data: ['2025(基准)', '第1年目标', '第2年目标', '第3年目标'],
      axisLine: { lineStyle: { color: rule } },
      axisLabel: { color: muted }
    },
    yAxis: {
      type: 'value',
      name: '展商数量(家)',
      axisLine: { lineStyle: { color: rule } },
      axisLabel: { color: muted },
      splitLine: { lineStyle: { color: rule, type: 'dashed' } },
      min: 0,
      max: 500
    },
    series: [
      {
        name: '中国展商数量',
        type: 'bar',
        data: [
          { value: 193, itemStyle: { color: muted + '99', borderRadius: [4, 4, 0, 0] } },
          { value: 250, itemStyle: { color: accent2 + 'bb', borderRadius: [4, 4, 0, 0] } },
          { value: 350, itemStyle: { color: accent2, borderRadius: [4, 4, 0, 0] } },
          { value: 450, itemStyle: { color: accent, borderRadius: [4, 4, 0, 0] } }
        ],
        barWidth: '40%',
        label: {
          show: true,
          position: 'top',
          color: ink,
          fontWeight: 'bold',
          fontSize: 13,
          formatter: '{c}家'
        },
        markLine: {
          silent: true,
          lineStyle: { color: ink, type: 'dashed' },
          data: [{ yAxis: 450, label: { show: false } }]
        }
      }
    ]
  });
  window.addEventListener('resize', function() { growthChart.resize(); });

})();
