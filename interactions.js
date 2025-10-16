// 交互功能文件 - 实现各种用户交互

// 温度图表数据集切换
function toggleDataset(chartName, type) {
    const chart = chartInstances[chartName];
    if (!chart) return;
    
    // 更新按钮状态
    const buttons = document.querySelectorAll('.chart-controls .control-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    switch(type) {
        case 'max':
            chart.data.datasets[0].hidden = false;
            chart.data.datasets[1].hidden = true;
            break;
        case 'min':
            chart.data.datasets[0].hidden = true;
            chart.data.datasets[1].hidden = false;
            break;
        case 'both':
        default:
            chart.data.datasets[0].hidden = false;
            chart.data.datasets[1].hidden = false;
            break;
    }
    
    chart.update('active');
}

// 动画重播
function animateChart(chartName) {
    const chart = chartInstances[chartName];
    if (!chart) return;
    
    const button = event.target;
    const originalText = button.textContent;
    button.textContent = '播放中...';
    button.disabled = true;
    
    chart.stop();
    chart.data.datasets.forEach(dataset => {
        dataset.data = [...dataset.data];
    });
    
    chart.update('none').then(() => {
        chart.update('active');
        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
        }, 1000);
    });
}

// 导出图表
function exportChart(chartName) {
    const chart = chartInstances[chartName];
    if (!chart) return;
    
    const canvas = chart.canvas;
    const url = canvas.toDataURL('image/png');
    
    const link = document.createElement('a');
    link.download = `${chartName}_chart.png`;
    link.href = url;
    link.click();
    
    showTooltip(event.target, '图表已导出！');
}

// 排序图表数据
function sortChart(chartName, order) {
    const chart = chartInstances[chartName];
    if (!chart) return;
    
    const data = chart.data;
    const indices = Array.from({length: data.labels.length}, (_, i) => i);
    
    indices.sort((a, b) => {
        const valueA = data.datasets[0].data[a];
        const valueB = data.datasets[0].data[b];
        return order === 'asc' ? valueA - valueB : valueB - valueA;
    });
    
    const newLabels = indices.map(i => data.labels[i]);
    const newData = indices.map(i => data.datasets[0].data[i]);
    const newColors = indices.map(i => data.datasets[0].backgroundColor[i]);
    
    data.labels = newLabels;
    data.datasets[0].data = newData;
    data.datasets[0].backgroundColor = newColors;
    
    chart.update('active');
    
    const buttons = event.target.parentNode.querySelectorAll('.control-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

// 切换物流公司显示
function toggleCompany(chartName, company) {
    const chart = chartInstances[chartName];
    if (!chart) return;
    
    const companyIndex = {'A': 0, 'B': 1, 'C': 2}[company];
    const dataset = chart.data.datasets[companyIndex];
    
    dataset.hidden = !dataset.hidden;
    chart.update('active');
    
    event.target.classList.toggle('active');
}

// 切换图表类型
function toggleChartType(chartName, type) {
    const chart = chartInstances[chartName];
    if (!chart) return;
    
    chart.config.type = type;
    if (type === 'doughnut') {
        chart.config.options.cutout = '50%';
    } else {
        chart.config.options.cutout = 0;
    }
    
    chart.update('active');
    
    const buttons = event.target.parentNode.querySelectorAll('.control-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

// 添加趋势线
function addTrendLine(chartName) {
    const chart = chartInstances[chartName];
    if (!chart) return;
    
    const data = chart.data.datasets[0].data;
    const n = data.length;
    let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
    
    data.forEach((point, index) => {
        sumX += point.x;
        sumY += point.y;
        sumXY += point.x * point.y;
        sumXX += point.x * point.x;
    });
    
    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;
    
    const trendData = data.map(point => ({
        x: point.x,
        y: slope * point.x + intercept
    }));
    
    chart.data.datasets.push({
        label: '趋势线',
        data: trendData,
        type: 'line',
        borderColor: '#ff6b6b',
        backgroundColor: 'transparent',
        borderWidth: 3,
        pointRadius: 0,
        tension: 0
    });
    
    chart.update('active');
    event.target.disabled = true;
}

// 切换动画效果
function toggleAnimation(chartName) {
    const chart = chartInstances[chartName];
    if (!chart) return;
    
    const currentDuration = chart.config.options.animation.duration;
    chart.config.options.animation.duration = currentDuration === 0 ? 1000 : 0;
    
    event.target.textContent = currentDuration === 0 ? '✨ 关闭动画' : '✨ 开启动画';
    chart.update('active');
}

// 根据人口过滤城市
function filterByPopulation(minPopulation) {
    const chart = chartInstances.cities;
    if (!chart) return;
    
    const filteredData = chartData.cities.filter(city => city.pop >= minPopulation);
    
    chart.data.datasets[0].data = filteredData.map(city => ({
        x: city.lon,
        y: city.lat,
        population: city.pop,
        name: city.name
    }));
    
    chart.update('active');
    
    const valueSpan = document.getElementById('populationValue');
    if (minPopulation === 0) {
        valueSpan.textContent = '全部城市';
    } else {
        valueSpan.textContent = `人口 > ${utils.formatNumber(minPopulation)}`;
    }
}

// 改变直方图分组数
function changeBins(chartName, binCount) {
    const chart = chartInstances[chartName];
    if (!chart) return;
    
    const data = chartData.histogram.generateData();
    const min = Math.min(...data);
    const max = Math.max(...data);
    const binWidth = (max - min) / binCount;
    const histogram = new Array(binCount).fill(0);
    const labels = [];
    
    for (let i = 0; i < binCount; i++) {
        labels.push(`${(min + i * binWidth).toFixed(1)}`);
    }
    
    data.forEach(value => {
        const binIndex = Math.min(Math.floor((value - min) / binWidth), binCount - 1);
        histogram[binIndex]++;
    });
    
    chart.data.labels = labels;
    chart.data.datasets[0].data = histogram;
    chart.update('active');
    
    const buttons = event.target.parentNode.querySelectorAll('.control-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

// 改变雷达图数据
function changeRadarData(personIndex) {
    const chart = chartInstances.radar;
    if (!chart) return;
    
    chart.data.datasets[0].data = chartData.radar.datasets[personIndex];
    chart.data.datasets[0].label = `测试者${parseInt(personIndex) + 1}`;
    chart.update('active');
}

// 显示箱形图统计信息
function showStatistics(chartName) {
    const statsContainer = document.getElementById('boxplotStats');
    
    const stats2018 = utils.calculateStats(chartData.boxplot.data2018);
    const stats2017 = utils.calculateStats(chartData.boxplot.data2017);
    
    statsContainer.innerHTML = `
        <h4>统计信息</h4>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div>
                <strong>2018年:</strong><br>
                最小值: ${stats2018.min.toFixed(1)}<br>
                第一四分位数: ${stats2018.q1.toFixed(1)}<br>
                中位数: ${stats2018.median.toFixed(1)}<br>
                第三四分位数: ${stats2018.q3.toFixed(1)}<br>
                最大值: ${stats2018.max.toFixed(1)}<br>
                均值: ${stats2018.mean.toFixed(1)}
            </div>
            <div>
                <strong>2017年:</strong><br>
                最小值: ${stats2017.min.toFixed(1)}<br>
                第一四分位数: ${stats2017.q1.toFixed(1)}<br>
                中位数: ${stats2017.median.toFixed(1)}<br>
                第三四分位数: ${stats2017.q3.toFixed(1)}<br>
                最大值: ${stats2017.max.toFixed(1)}<br>
                均值: ${stats2017.mean.toFixed(1)}
            </div>
        </div>
    `;
}

// 显示提示框
function showTooltip(element, message) {
    const tooltip = document.getElementById('tooltip');
    tooltip.textContent = message;
    tooltip.classList.add('show');
    
    const rect = element.getBoundingClientRect();
    tooltip.style.left = rect.left + rect.width / 2 + 'px';
    tooltip.style.top = rect.top - 40 + 'px';
    
    setTimeout(() => {
        tooltip.classList.remove('show');
    }, 2000);
}