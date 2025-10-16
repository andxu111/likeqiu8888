// 优化版主要JavaScript文件
let chartInstances = {};
let isLoading = false;

// 简化的配置对象
const chartConfig = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            position: 'top',
            labels: {
                usePointStyle: true,
                padding: 20,
                font: {
                    size: 12,
                    weight: '500'
                }
            }
        },
        tooltip: {
            backgroundColor: 'rgba(0,0,0,0.8)',
            titleColor: '#fff',
            bodyColor: '#fff',
            borderColor: '#667eea',
            borderWidth: 1,
            cornerRadius: 8,
            displayColors: true,
            intersect: false,
            mode: 'index'
        }
    },
    interaction: {
        intersect: false,
        mode: 'index'
    },
    animation: {
        duration: 800,
        easing: 'easeOutQuart'
    }
};

// 颜色方案
const colorSchemes = {
    primary: ['#667eea', '#764ba2', '#f093fb', '#4ecdc4'],
    temperature: ['#ff6b6b', '#4ecdc4'],
    categorical: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dda0dd'],
    logistics: ['#667eea', '#764ba2', '#f093fb']
};

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    try {
        initializeApp();
    } catch (error) {
        console.error('初始化错误:', error);
        hideLoading();
    }
});

// 初始化应用 - 分步加载
function initializeApp() {
    showLoading();
    
    // 第一步：初始化基础功能
    setTimeout(() => {
        initializeNavigation();
        initializeCounters();
    }, 100);
    
    // 第二步：初始化图表（延迟加载）
    setTimeout(() => {
        initializeCharts();
        hideLoading();
    }, 300);
    
    // 第三步：初始化其他效果
    setTimeout(() => {
        initializeScrollEffects();
    }, 500);
}

// 显示/隐藏加载指示器
function showLoading() {
    const indicator = document.getElementById('loadingIndicator');
    if (indicator) {
        indicator.style.display = 'flex';
        isLoading = true;
    }
}

function hideLoading() {
    const indicator = document.getElementById('loadingIndicator');
    if (indicator) {
        indicator.style.display = 'none';
        isLoading = false;
    }
}

// 初始化导航功能
function initializeNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
    
    // 平滑滚动
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    if (navMenu) navMenu.classList.remove('active');
                }
            }
        });
    });
}

// 初始化计数器动画
function initializeCounters() {
    const counters = document.querySelectorAll('.stat-number');
    if (counters.length === 0) return;
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target')) || 0;
        const duration = 1500;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current);
        }, 16);
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    });
    
    counters.forEach(counter => observer.observe(counter));
}

// 初始化滚动效果
function initializeScrollEffects() {
    const cards = document.querySelectorAll('.chart-card');
    if (cards.length === 0) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// 初始化所有图表 - 逐个加载
function initializeCharts() {
    const charts = [
        { id: 'temperatureChart', init: initializeTemperatureChart },
        { id: 'alibabaChart', init: initializeAlibabaChart },
        { id: 'substitutionChart', init: initializeSubstitutionChart },
        { id: 'logisticsChart', init: initializeLogisticsChart },
        { id: 'alipayChart', init: initializeAlipayChart },
        { id: 'speedChart', init: initializeSpeedChart },
        { id: 'citiesChart', init: initializeCitiesChart },
        { id: 'histogramChart', init: initializeHistogramChart },
        { id: 'radarChart', init: initializeRadarChart }
    ];
    
    charts.forEach((chart, index) => {
        setTimeout(() => {
            const element = document.getElementById(chart.id);
            if (element) {
                try {
                    chart.init();
                } catch (error) {
                    console.error(`初始化图表 ${chart.id} 失败:`, error);
                }
            }
        }, index * 100); // 每个图表间隔100ms加载
    });
    
    // D3图表单独处理
    setTimeout(() => {
        const boxplotElement = document.getElementById('boxplotChart');
        if (boxplotElement && typeof d3 !== 'undefined') {
            try {
                initializeBoxplotChart();
            } catch (error) {
                console.error('初始化箱形图失败:', error);
            }
        }
    }, 1000);
}

// 温度折线图
function initializeTemperatureChart() {
    const ctx = document.getElementById('temperatureChart');
    if (!ctx) return;
    
    const tempData = {
        days: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        maxTemp: [25, 27, 24, 26, 28, 30, 29, 31, 28, 26, 24, 27, 29, 30, 32],
        minTemp: [15, 17, 14, 16, 18, 20, 19, 21, 18, 16, 14, 17, 19, 20, 22]
    };
    
    chartInstances.temperature = new Chart(ctx, {
        type: 'line',
        data: {
            labels: tempData.days.map(d => `${d}日`),
            datasets: [{
                label: '最高气温',
                data: tempData.maxTemp,
                borderColor: colorSchemes.temperature[0],
                backgroundColor: colorSchemes.temperature[0] + '20',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }, {
                label: '最低气温',
                data: tempData.minTemp,
                borderColor: colorSchemes.temperature[1],
                backgroundColor: colorSchemes.temperature[1] + '20',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            ...chartConfig,
            scales: {
                y: {
                    beginAtZero: false,
                    title: { display: true, text: '温度 (°C)' }
                },
                x: {
                    title: { display: true, text: '日期' }
                }
            }
        }
    });
}

// 阿里巴巴GMV柱形图
function initializeAlibabaChart() {
    const ctx = document.getElementById('alibabaChart');
    if (!ctx) return;
    
    const alibabaData = {
        years: ['2013', '2014', '2015', '2016', '2017', '2018', '2019'],
        gmv: [1500, 2400, 3000, 3700, 4820, 5500, 6200]
    };
    
    chartInstances.alibaba = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: alibabaData.years,
            datasets: [{
                label: 'GMV (亿元)',
                data: alibabaData.gmv,
                backgroundColor: colorSchemes.primary.map(color => color + '80'),
                borderColor: colorSchemes.primary,
                borderWidth: 2,
                borderRadius: 8
            }]
        },
        options: {
            ...chartConfig,
            scales: {
                y: {
                    beginAtZero: true,
                    title: { display: true, text: 'GMV (亿元)' }
                },
                x: {
                    title: { display: true, text: '财年' }
                }
            }
        }
    });
}

// 网购替代率条形图
function initializeSubstitutionChart() {
    const ctx = document.getElementById('substitutionChart');
    if (!ctx) return;
    
    const substitutionData = {
        categories: ['服装鞋帽', '家用电器', '手机数码', '图书音像', '母婴用品', '食品饮料'],
        rates: [0.85, 0.72, 0.68, 0.91, 0.76, 0.45]
    };
    
    chartInstances.substitution = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: substitutionData.categories,
            datasets: [{
                label: '替代率',
                data: substitutionData.rates,
                backgroundColor: colorSchemes.categorical.map(color => color + '80'),
                borderColor: colorSchemes.categorical,
                borderWidth: 2,
                borderRadius: 6
            }]
        },
        options: {
            ...chartConfig,
            indexAxis: 'y',
            scales: {
                x: {
                    beginAtZero: true,
                    max: 1,
                    title: { display: true, text: '替代率' },
                    ticks: {
                        callback: function(value) {
                            return (value * 100).toFixed(0) + '%';
                        }
                    }
                }
            },
            plugins: {
                ...chartConfig.plugins,
                legend: { display: false }
            }
        }
    });
}

// 物流费用堆积面积图
function initializeLogisticsChart() {
    const ctx = document.getElementById('logisticsChart');
    if (!ctx) return;
    
    const logisticsData = {
        months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        companyA: [120, 135, 140, 155, 160, 175, 180, 165, 155, 145, 140, 150],
        companyB: [100, 110, 125, 130, 140, 150, 145, 140, 135, 125, 120, 130],
        companyC: [80, 85, 95, 100, 110, 120, 115, 110, 105, 95, 90, 100]
    };
    
    chartInstances.logistics = new Chart(ctx, {
        type: 'line',
        data: {
            labels: logisticsData.months.map(m => `${m}月`),
            datasets: [{
                label: '公司A',
                data: logisticsData.companyA,
                backgroundColor: colorSchemes.logistics[0] + '60',
                borderColor: colorSchemes.logistics[0],
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }, {
                label: '公司B',
                data: logisticsData.companyB,
                backgroundColor: colorSchemes.logistics[1] + '60',
                borderColor: colorSchemes.logistics[1],
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }, {
                label: '公司C',
                data: logisticsData.companyC,
                backgroundColor: colorSchemes.logistics[2] + '60',
                borderColor: colorSchemes.logistics[2],
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            ...chartConfig,
            scales: {
                x: {
                    title: { display: true, text: '月份' }
                },
                y: {
                    beginAtZero: true,
                    title: { display: true, text: '费用 (万元)' }
                }
            }
        }
    });
}

// 支付宝账单饼图
function initializeAlipayChart() {
    const ctx = document.getElementById('alipayChart');
    if (!ctx) return;
    
    const alipayData = {
        categories: ['餐饮美食', '交通出行', '购物消费', '生活缴费', '医疗健康', '教育培训'],
        amounts: [1200, 800, 2500, 400, 600, 300],
        colors: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dda0dd']
    };
    
    chartInstances.alipay = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: alipayData.categories,
            datasets: [{
                data: alipayData.amounts,
                backgroundColor: alipayData.colors,
                borderColor: '#ffffff',
                borderWidth: 3
            }]
        },
        options: {
            ...chartConfig,
            cutout: '50%',
            plugins: {
                ...chartConfig.plugins,
                tooltip: {
                    ...chartConfig.plugins.tooltip,
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return `${context.label}: ${context.parsed}元 (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

// 汽车速度散点图
function initializeSpeedChart() {
    const ctx = document.getElementById('speedChart');
    if (!ctx) return;
    
    const speedData = {
        speeds: [50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200],
        distances: [15, 18, 22, 26, 31, 36, 42, 48, 55, 62, 70, 78, 87, 96, 106, 116]
    };
    
    chartInstances.speed = new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: '制动距离',
                data: speedData.speeds.map((speed, index) => ({
                    x: speed,
                    y: speedData.distances[index]
                })),
                backgroundColor: colorSchemes.primary[0] + '80',
                borderColor: colorSchemes.primary[0],
                borderWidth: 2,
                pointRadius: 6
            }]
        },
        options: {
            ...chartConfig,
            scales: {
                x: {
                    title: { display: true, text: '速度 (km/h)' },
                    min: 0,
                    max: 220
                },
                y: {
                    title: { display: true, text: '制动距离 (m)' },
                    min: 0
                }
            }
        }
    });
}

// 美国城市散点图
function initializeCitiesChart() {
    const ctx = document.getElementById('citiesChart');
    if (!ctx) return;
    
    const citiesData = [
        {name: '纽约', lon: -74.0, lat: 40.7, pop: 8400000},
        {name: '洛杉矶', lon: -118.2, lat: 34.1, pop: 3900000},
        {name: '芝加哥', lon: -87.6, lat: 41.9, pop: 2700000},
        {name: '休斯敦', lon: -95.4, lat: 29.8, pop: 2300000},
        {name: '费城', lon: -75.2, lat: 39.9, pop: 1600000},
        {name: '凤凰城', lon: -112.1, lat: 33.4, pop: 1600000}
    ];
    
    chartInstances.cities = new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: '城市人口',
                data: citiesData.map(city => ({
                    x: city.lon,
                    y: city.lat,
                    population: city.pop,
                    name: city.name
                })),
                backgroundColor: colorSchemes.primary[1] + '80',
                borderColor: colorSchemes.primary[1],
                borderWidth: 2,
                pointRadius: function(context) {
                    return Math.sqrt(context.raw.population) / 500;
                }
            }]
        },
        options: {
            ...chartConfig,
            scales: {
                x: { title: { display: true, text: '经度' } },
                y: { title: { display: true, text: '纬度' } }
            },
            plugins: {
                ...chartConfig.plugins,
                tooltip: {
                    ...chartConfig.plugins.tooltip,
                    callbacks: {
                        title: function(context) {
                            return context[0].raw.name;
                        },
                        label: function(context) {
                            return `人口: ${(context.raw.population / 10000).toFixed(1)}万`;
                        }
                    }
                }
            }
        }
    });
}

// 直方图
function initializeHistogramChart() {
    const ctx = document.getElementById('histogramChart');
    if (!ctx) return;
    
    // 生成正态分布数据
    const data = [];
    for (let i = 0; i < 1000; i++) {
        data.push(Math.random() * 100 + Math.random() * 100);
    }
    
    // 计算直方图
    const bins = 20;
    const min = Math.min(...data);
    const max = Math.max(...data);
    const binWidth = (max - min) / bins;
    const histogram = new Array(bins).fill(0);
    const labels = [];
    
    for (let i = 0; i < bins; i++) {
        labels.push(`${(min + i * binWidth).toFixed(1)}`);
    }
    
    data.forEach(value => {
        const binIndex = Math.min(Math.floor((value - min) / binWidth), bins - 1);
        histogram[binIndex]++;
    });
    
    chartInstances.histogram = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: '频次',
                data: histogram,
                backgroundColor: colorSchemes.primary[2] + '80',
                borderColor: colorSchemes.primary[2],
                borderWidth: 1
            }]
        },
        options: {
            ...chartConfig,
            scales: {
                x: { title: { display: true, text: '数值区间' } },
                y: { title: { display: true, text: '频次' }, beginAtZero: true }
            },
            plugins: {
                ...chartConfig.plugins,
                legend: { display: false }
            }
        }
    });
}

// 雷达图
function initializeRadarChart() {
    const ctx = document.getElementById('radarChart');
    if (!ctx) return;
    
    const radarData = {
        labels: ['现实型R', '研究型I', '艺术型A', '社会型S', '企业型E', '常规型C'],
        datasets: [
            [0.8, 0.6, 0.4, 0.7, 0.9, 0.5],
            [0.5, 0.9, 0.7, 0.6, 0.4, 0.8],
            [0.6, 0.5, 0.9, 0.8, 0.3, 0.7],
            [0.7, 0.4, 0.6, 0.9, 0.8, 0.6]
        ]
    };
    
    chartInstances.radar = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: radarData.labels,
            datasets: [{
                label: '测试者1',
                data: radarData.datasets[0],
                backgroundColor: colorSchemes.primary[0] + '40',
                borderColor: colorSchemes.primary[0],
                borderWidth: 3,
                pointBackgroundColor: colorSchemes.primary[0],
                pointRadius: 6
            }]
        },
        options: {
            ...chartConfig,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 1,
                    ticks: {
                        stepSize: 0.2,
                        callback: function(value) {
                            return (value * 100).toFixed(0) + '%';
                        }
                    }
                }
            }
        }
    });
}

// 箱形图（简化版D3.js实现）
function initializeBoxplotChart() {
    if (typeof d3 === 'undefined') {
        console.warn('D3.js未加载，跳过箱形图');
        return;
    }
    
    const container = d3.select('#boxplotChart');
    container.selectAll('*').remove(); // 清空容器
    
    const margin = {top: 20, right: 30, bottom: 40, left: 60};
    const width = 400 - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;
    
    const svg = container.append('svg')
        .attr('width', width + margin.left + margin.right)
        .attr('height', height + margin.top + margin.bottom);
    
    const g = svg.append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);
    
    const data2018 = [45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95];
    const data2017 = [40, 48, 52, 58, 62, 68, 72, 78, 82, 88, 92];
    
    // 简化的统计计算
    const calculateStats = (data) => {
        const sorted = data.sort((a, b) => a - b);
        const q1 = sorted[Math.floor(sorted.length * 0.25)];
        const median = sorted[Math.floor(sorted.length * 0.5)];
        const q3 = sorted[Math.floor(sorted.length * 0.75)];
        return {
            min: sorted[0],
            q1: q1,
            median: median,
            q3: q3,
            max: sorted[sorted.length - 1]
        };
    };
    
    const stats2018 = calculateStats(data2018);
    const stats2017 = calculateStats(data2017);
    
    const yScale = d3.scaleLinear()
        .domain([30, 100])
        .range([height, 0]);
    
    const xScale = d3.scaleBand()
        .domain(['2017年', '2018年'])
        .range([0, width])
        .padding(0.4);
    
    // 绘制坐标轴
    g.append('g')
        .attr('transform', `translate(0,${height})`)
        .call(d3.axisBottom(xScale));
    
    g.append('g')
        .call(d3.axisLeft(yScale));
    
    // 绘制箱形图
    const drawBox = (stats, x, color) => {
        const boxWidth = xScale.bandwidth() * 0.6;
        const boxX = x + (xScale.bandwidth() - boxWidth) / 2;
        
        // 箱体
        g.append('rect')
            .attr('x', boxX)
            .attr('y', yScale(stats.q3))
            .attr('width', boxWidth)
            .attr('height', yScale(stats.q1) - yScale(stats.q3))
            .attr('fill', color + '40')
            .attr('stroke', color)
            .attr('stroke-width', 2);
        
        // 中位数线
        g.append('line')
            .attr('x1', boxX)
            .attr('x2', boxX + boxWidth)
            .attr('y1', yScale(stats.median))
            .attr('y2', yScale(stats.median))
            .attr('stroke', color)
            .attr('stroke-width', 3);
    };
    
    drawBox(stats2017, xScale('2017年'), colorSchemes.primary[0]);
    drawBox(stats2018, xScale('2018年'), colorSchemes.primary[1]);
}