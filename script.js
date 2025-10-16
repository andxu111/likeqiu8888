// 主要JavaScript文件 - 实现所有交互功能
let chartInstances = {};
let isLoading = false;

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// 初始化应用
function initializeApp() {
    showLoading();
    
    // 初始化导航
    initializeNavigation();
    
    // 初始化统计数字动画
    initializeCounters();
    
    // 初始化所有图表
    setTimeout(() => {
        initializeCharts();
        hideLoading();
    }, 500);
    
    // 添加滚动效果
    initializeScrollEffects();
}

// 显示/隐藏加载指示器
function showLoading() {
    const indicator = document.getElementById('loadingIndicator');
    indicator.classList.add('show');
    isLoading = true;
}

function hideLoading() {
    const indicator = document.getElementById('loadingIndicator');
    indicator.classList.remove('show');
    isLoading = false;
}

// 初始化导航功能
function initializeNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    
    // 平滑滚动到锚点
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // 移动端关闭菜单
                navMenu.classList.remove('active');
            }
        });
    });
}

// 初始化计数器动画
function initializeCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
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
    
    // 使用Intersection Observer来触发动画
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
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    cards.forEach(card => observer.observe(card));
}

// 初始化所有图表
function initializeCharts() {
    initializeTemperatureChart();
    initializeAlibabaChart();
    initializeSubstitutionChart();
    initializeLogisticsChart();
    initializeAlipayChart();
    initializeSpeedChart();
    initializeCitiesChart();
    initializeHistogramChart();
    initializeRadarChart();
    initializeBoxplotChart();
}

// 温度折线图
function initializeTemperatureChart() {
    const ctx = document.getElementById('temperatureChart').getContext('2d');
    
    chartInstances.temperature = new Chart(ctx, {
        type: 'line',
        data: {
            labels: chartData.temperature.days.map(d => `${d}日`),
            datasets: [{
                label: '最高气温',
                data: chartData.temperature.maxTemp,
                borderColor: colorSchemes.temperature[0],
                backgroundColor: colorSchemes.temperature[0] + '20',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointRadius: 5,
                pointHoverRadius: 8
            }, {
                label: '最低气温',
                data: chartData.temperature.minTemp,
                borderColor: colorSchemes.temperature[1],
                backgroundColor: colorSchemes.temperature[1] + '20',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointRadius: 5,
                pointHoverRadius: 8
            }]
        },
        options: {
            ...chartConfig,
            scales: {
                y: {
                    beginAtZero: false,
                    title: {
                        display: true,
                        text: '温度 (°C)',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(0,0,0,0.1)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: '日期',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(0,0,0,0.1)'
                    }
                }
            },
            plugins: {
                ...chartConfig.plugins,
                tooltip: {
                    ...chartConfig.plugins.tooltip,
                    callbacks: {
                        title: function(context) {
                            return `第${context[0].label}`;
                        },
                        label: function(context) {
                            return `${context.dataset.label}: ${context.parsed.y}°C`;
                        }
                    }
                }
            }
        }
    });
}

// 阿里巴巴GMV柱形图
function initializeAlibabaChart() {
    const ctx = document.getElementById('alibabaChart').getContext('2d');
    
    chartInstances.alibaba = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: chartData.alibaba.years,
            datasets: [{
                label: 'GMV (亿元)',
                data: chartData.alibaba.gmv,
                backgroundColor: colorSchemes.primary.map(color => color + '80'),
                borderColor: colorSchemes.primary,
                borderWidth: 2,
                borderRadius: 8,
                borderSkipped: false
            }]
        },
        options: {
            ...chartConfig,
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'GMV (亿元)',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    ticks: {
                        callback: function(value) {
                            return utils.formatNumber(value);
                        }
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: '财年',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    }
                }
            },
            plugins: {
                ...chartConfig.plugins,
                tooltip: {
                    ...chartConfig.plugins.tooltip,
                    callbacks: {
                        label: function(context) {
                            return `GMV: ${utils.formatNumber(context.parsed.y)} 亿元`;
                        }
                    }
                }
            }
        }
    });
}

// 网购替代率条形图
function initializeSubstitutionChart() {
    const ctx = document.getElementById('substitutionChart').getContext('2d');
    
    chartInstances.substitution = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: chartData.substitution.categories,
            datasets: [{
                label: '替代率',
                data: chartData.substitution.rates,
                backgroundColor: colorSchemes.categorical.map(color => color + '80'),
                borderColor: colorSchemes.categorical,
                borderWidth: 2,
                borderRadius: 6,
                borderSkipped: false
            }]
        },
        options: {
            ...chartConfig,
            indexAxis: 'y',
            scales: {
                x: {
                    beginAtZero: true,
                    max: 1,
                    title: {
                        display: true,
                        text: '替代率',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    ticks: {
                        callback: function(value) {
                            return (value * 100).toFixed(1) + '%';
                        }
                    }
                },
                y: {
                    ticks: {
                        font: {
                            size: 10
                        }
                    }
                }
            },
            plugins: {
                ...chartConfig.plugins,
                legend: {
                    display: false
                },
                tooltip: {
                    ...chartConfig.plugins.tooltip,
                    callbacks: {
                        label: function(context) {
                            return `替代率: ${(context.parsed.x * 100).toFixed(1)}%`;
                        }
                    }
                }
            }
        }
    });
}

// 物流费用堆积面积图
function initializeLogisticsChart() {
    const ctx = document.getElementById('logisticsChart').getContext('2d');
    
    chartInstances.logistics = new Chart(ctx, {
        type: 'line',
        data: {
            labels: chartData.logistics.months.map(m => `${m}月`),
            datasets: [{
                label: '公司A',
                data: chartData.logistics.companyA,
                backgroundColor: colorSchemes.logistics[0] + '60',
                borderColor: colorSchemes.logistics[0],
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }, {
                label: '公司B',
                data: chartData.logistics.companyB,
                backgroundColor: colorSchemes.logistics[1] + '60',
                borderColor: colorSchemes.logistics[1],
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }, {
                label: '公司C',
                data: chartData.logistics.companyC,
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
                    stacked: true,
                    title: {
                        display: true,
                        text: '月份',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    }
                },
                y: {
                    stacked: true,
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: '费用 (万元)',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    }
                }
            }
        }
    });
}

// 支付宝账单饼图
function initializeAlipayChart() {
    const ctx = document.getElementById('alipayChart').getContext('2d');
    
    chartInstances.alipay = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: chartData.alipay.categories,
            datasets: [{
                data: chartData.alipay.amounts,
                backgroundColor: chartData.alipay.colors,
                borderColor: '#ffffff',
                borderWidth: 3,
                hoverBorderWidth: 5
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
    
    // 创建自定义图例
    createAlipayLegend();
}

// 创建支付宝图表图例
function createAlipayLegend() {
    const legendContainer = document.getElementById('alipayLegend');
    legendContainer.innerHTML = '';
    
    chartData.alipay.categories.forEach((category, index) => {
        const legendItem = document.createElement('div');
        legendItem.className = 'legend-item';
        legendItem.innerHTML = `
            <div class="legend-color" style="background-color: ${chartData.alipay.colors[index]}"></div>
            <span>${category}: ${utils.formatNumber(chartData.alipay.amounts[index])}元</span>
        `;
        legendContainer.appendChild(legendItem);
    });
}

// 汽车速度散点图
function initializeSpeedChart() {
    const ctx = document.getElementById('speedChart').getContext('2d');
    
    chartInstances.speed = new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: '制动距离',
                data: chartData.speed.speeds.map((speed, index) => ({
                    x: speed,
                    y: chartData.speed.distances[index]
                })),
                backgroundColor: colorSchemes.primary[0] + '80',
                borderColor: colorSchemes.primary[0],
                borderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 10
            }]
        },
        options: {
            ...chartConfig,
            scales: {
                x: {
                    title: {
                        display: true,
                        text: '速度 (km/h)',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    min: 0,
                    max: 220
                },
                y: {
                    title: {
                        display: true,
                        text: '制动距离 (m)',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    min: 0
                }
            },
            plugins: {
                ...chartConfig.plugins,
                tooltip: {
                    ...chartConfig.plugins.tooltip,
                    callbacks: {
                        label: function(context) {
                            return `速度: ${context.parsed.x}km/h, 制动距离: ${context.parsed.y}m`;
                        }
                    }
                }
            }
        }
    });
}

// 美国城市散点图
function initializeCitiesChart() {
    const ctx = document.getElementById('citiesChart').getContext('2d');
    
    chartInstances.cities = new Chart(ctx, {
        type: 'scatter',
        data: {
            datasets: [{
                label: '城市人口',
                data: chartData.cities.map(city => ({
                    x: city.lon,
                    y: city.lat,
                    population: city.pop,
                    name: city.name
                })),
                backgroundColor: colorSchemes.primary[1] + '80',
                borderColor: colorSchemes.primary[1],
                borderWidth: 2,
                pointRadius: function(context) {
                    return Math.sqrt(context.parsed.population) / 500;
                },
                pointHoverRadius: function(context) {
                    return Math.sqrt(context.parsed.population) / 400;
                }
            }]
        },
        options: {
            ...chartConfig,
            scales: {
                x: {
                    title: {
                        display: true,
                        text: '经度',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: '纬度',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    }
                }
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
                            return [
                                `坐标: (${context.parsed.x.toFixed(2)}, ${context.parsed.y.toFixed(2)})`,
                                `人口: ${utils.formatNumber(context.raw.population)}`
                            ];
                        }
                    }
                }
            }
        }
    });
}

// 直方图
function initializeHistogramChart() {
    const ctx = document.getElementById('histogramChart').getContext('2d');
    const data = chartData.histogram.generateData();
    
    // 计算直方图数据
    const bins = 25;
    const min = Math.min(...data);
    const max = Math.max(...data);
    const binWidth = (max - min) / bins;
    const histogram = new Array(bins).fill(0);
    const labels = [];
    
    // 生成标签和计算频次
    for (let i = 0; i < bins; i++) {
        labels.push(`${(min + i * binWidth).toFixed(1)}-${(min + (i + 1) * binWidth).toFixed(1)}`);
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
                x: {
                    title: {
                        display: true,
                        text: '数值区间',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    ticks: {
                        maxRotation: 45
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: '频次',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    beginAtZero: true
                }
            },
            plugins: {
                ...chartConfig.plugins,
                legend: {
                    display: false
                }
            }
        }
    });
}

// 雷达图
function initializeRadarChart() {
    const ctx = document.getElementById('radarChart').getContext('2d');
    
    chartInstances.radar = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: chartData.radar.labels,
            datasets: [{
                label: '测试者1',
                data: chartData.radar.datasets[0],
                backgroundColor: colorSchemes.primary[0] + '40',
                borderColor: colorSchemes.primary[0],
                borderWidth: 3,
                pointBackgroundColor: colorSchemes.primary[0],
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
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
                    },
                    grid: {
                        color: 'rgba(0,0,0,0.1)'
                    },
                    angleLines: {
                        color: 'rgba(0,0,0,0.1)'
                    }
                }
            },
            plugins: {
                ...chartConfig.plugins,
                tooltip: {
                    ...chartConfig.plugins.tooltip,
                    callbacks: {
                        label: function(context) {
                            return `${context.label}: ${(context.parsed.r * 100).toFixed(1)}%`;
                        }
                    }
                }
            }
        }
    });
}

// 箱形图（使用D3.js实现）
function initializeBoxplotChart() {
    const container = d3.select('#boxplotChart');
    const margin = {top: 20, right: 30, bottom: 40, left: 60};
    const width = 450 - margin.left - margin.right;
    const height = 350 - margin.top - margin.bottom;
    
    const svg = container.append('svg')
        .attr('width', width + margin.left + margin.right)
        .attr('height', height + margin.top + margin.bottom);
    
    const g = svg.append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);
    
    const data2018 = chartData.boxplot.data2018;
    const data2017 = chartData.boxplot.data2017;
    
    const stats2018 = utils.calculateStats(data2018);
    const stats2017 = utils.calculateStats(data2017);
    
    const allData = [...data2018, ...data2017];
    const yScale = d3.scaleLinear()
        .domain(d3.extent(allData))
        .nice()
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
    
    // 绘制2017年箱形图
    drawBoxplot(g, stats2017, xScale('2017年'), xScale.bandwidth(), yScale, colorSchemes.primary[0]);
    
    // 绘制2018年箱形图
    drawBoxplot(g, stats2018, xScale('2018年'), xScale.bandwidth(), yScale, colorSchemes.primary[1]);
    
    // 添加标题
    g.append('text')
        .attr('x', width / 2)
        .attr('y', -5)
        .attr('text-anchor', 'middle')
        .style('font-size', '14px')
        .style('font-weight', 'bold')
        .text('发电量统计箱形图');
}

// 绘制单个箱形图
function drawBoxplot(g, stats, x, width, yScale, color) {
    const boxWidth = width * 0.6;
    const boxX = x + (width - boxWidth) / 2;
    
    // 绘制箱体
    g.append('rect')
        .attr('x', boxX)
        .attr('y', yScale(stats.q3))
        .attr('width', boxWidth)
        .attr('height', yScale(stats.q1) - yScale(stats.q3))
        .attr('fill', color + '40')
        .attr('stroke', color)
        .attr('stroke-width', 2);
    
    // 绘制中位数线
    g.append('line')
        .attr('x1', boxX)
        .attr('x2', boxX + boxWidth)
        .attr('y1', yScale(stats.median))
        .attr('y2', yScale(stats.median))
        .attr('stroke', color)
        .attr('stroke-width', 3);
    
    // 绘制须线
    g.append('line')
        .attr('x1', x + width / 2)
        .attr('x2', x + width / 2)
        .attr('y1', yScale(stats.min))
        .attr('y2', yScale(stats.q1))
        .attr('stroke', color)
        .attr('stroke-width', 2);
    
    g.append('line')
        .attr('x1', x + width / 2)
        .attr('x2', x + width / 2)
        .attr('y1', yScale(stats.q3))
        .attr('y2', yScale(stats.max))
        .attr('stroke', color)
        .attr('stroke-width', 2);
    
    // 绘制端点
    g.append('line')
        .attr('x1', boxX + boxWidth * 0.2)
        .attr('x2', boxX + boxWidth * 0.8)
        .attr('y1', yScale(stats.min))
        .attr('y2', yScale(stats.min))
        .attr('stroke', color)
        .attr('stroke-width', 2);
    
    g.append('line')
        .attr('x1', boxX + boxWidth * 0.2)
        .attr('x2', boxX + boxWidth * 0.8)
        .attr('y1', yScale(stats.max))
        .attr('y2', yScale(stats.max))
        .attr('stroke', color)
        .attr('stroke-width', 2);
}