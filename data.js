// 数据文件 - 包含所有图表需要的数据
const chartData = {
    // 温度数据
    temperature: {
        days: Array.from({length: 15}, (_, i) => i + 4),
        maxTemp: [32, 33, 34, 34, 33, 31, 30, 29, 30, 29, 26, 23, 21, 25, 31],
        minTemp: [19, 19, 20, 22, 22, 21, 22, 16, 18, 18, 17, 14, 15, 16, 16]
    },

    // 阿里巴巴GMV数据
    alibaba: {
        years: ["FY2013", "FY2014", "FY2015", "FY2016", "FY2017", "FY2018", "FY2019"],
        gmv: [10770, 16780, 24440, 30920, 37670, 48200, 57270]
    },

    // 网购替代率数据
    substitution: {
        categories: [
            "家政、家教、保姆等生活服务",
            "飞机票、火车票",
            "家具",
            "手机、手机配件",
            "计算机及其配套产品",
            "汽车用品",
            "通信充值、游戏充值",
            "个人护理用品",
            "书报杂志及音像制品",
            "餐饮、旅游、住宿",
            "家用电器",
            "食品、饮料、烟酒、保健品",
            "家庭日杂用品",
            "保险、演出票务",
            "服装、鞋帽、家用纺织品",
            "数码产品",
            "其他商品和服务",
            "工艺品、收藏品"
        ],
        rates: [0.959, 0.951, 0.935, 0.924, 0.893, 0.892, 0.865, 0.863, 0.860, 0.856, 0.854, 0.835, 0.826, 0.816, 0.798, 0.765, 0.763, 0.67]
    },

    // 物流费用数据
    logistics: {
        months: Array.from({length: 12}, (_, i) => i + 1),
        companyA: [198, 215, 245, 222, 200, 236, 201, 253, 236, 200, 266, 290],
        companyB: [203, 236, 200, 236, 269, 216, 298, 333, 301, 349, 360, 368],
        companyC: [185, 205, 226, 199, 238, 200, 250, 209, 246, 219, 253, 288]
    },

    // 支付宝账单数据
    alipay: {
        categories: ['购物', '人情往来', '餐饮美食', '通信物流', '生活日用', '交通出行', '休闲娱乐', '其他'],
        amounts: [800, 100, 1000, 200, 300, 200, 200, 200],
        colors: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dda0dd', '#98d8c8', '#f7dc6f']
    },

    // 汽车速度与制动距离数据
    speed: {
        speeds: Array.from({length: 20}, (_, i) => (i + 1) * 10),
        distances: [0.5, 2.0, 4.4, 7.9, 12.3, 17.7, 24.1, 31.5, 39.9, 49.2, 59.5, 70.8, 83.1, 96.4, 110.7, 126.0, 142.2, 159.4, 177.6, 196.8]
    },

    // 美国城市数据（示例数据）
    cities: [
        {name: "New York", pop: 8287238, lat: 40.7306, lon: -73.9866},
        {name: "Los Angeles", pop: 3826423, lat: 34.0537, lon: -118.2427},
        {name: "Chicago", pop: 2705627, lat: 41.8756, lon: -87.6244},
        {name: "Houston", pop: 2129784, lat: 29.7589, lon: -95.3677},
        {name: "Philadelphia", pop: 1539313, lat: 39.9523, lon: -75.1638},
        {name: "Phoenix", pop: 1465114, lat: 33.4468, lon: -112.0757},
        {name: "San Antonio", pop: 1359174, lat: 29.4246, lon: -98.4951},
        {name: "San Diego", pop: 1321016, lat: 32.7174, lon: -117.1628},
        {name: "Dallas", pop: 1219399, lat: 32.7762, lon: -96.7969},
        {name: "San Jose", pop: 945942, lat: 37.3382, lon: -121.8863}
    ],

    // 直方图数据（随机生成）
    histogram: {
        generateData: (count = 1000) => {
            const data = [];
            for (let i = 0; i < count; i++) {
                // 生成正态分布数据
                const u1 = Math.random();
                const u2 = Math.random();
                const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
                data.push(z0 * 15 + 50); // 均值50，标准差15
            }
            return data;
        }
    },

    // 雷达图数据（霍兰德职业兴趣测试）
    radar: {
        labels: ['研究型(I)', '艺术型(A)', '社会型(S)', '企业型(E)', '传统型(C)', '现实型(R)'],
        datasets: [
            [0.40, 0.32, 0.35, 0.30, 0.30, 0.88],
            [0.85, 0.35, 0.30, 0.40, 0.40, 0.30],
            [0.43, 0.89, 0.30, 0.28, 0.22, 0.30],
            [0.30, 0.25, 0.48, 0.85, 0.45, 0.40],
            [0.20, 0.38, 0.87, 0.45, 0.32, 0.28],
            [0.34, 0.31, 0.38, 0.40, 0.92, 0.28]
        ]
    },

    // 箱形图数据（发电量统计）
    boxplot: {
        data2018: [5200, 5254.5, 5283.4, 5107.8, 5443.3, 5550.6, 6400.2, 6404.9, 5483.1, 5330.2, 5543, 6199.9],
        data2017: [4605.2, 4710.3, 5168.9, 4767.2, 4947, 5203, 6047.4, 5945.5, 5219.6, 5038.1, 5196.3, 5698.6]
    },

    // 误差棒数据（树种生物量）
    errorbar: {
        seasons: ["春季", "夏季", "秋季"],
        species: [
            {name: "树种1", values: [2.04, 1.57, 1.63], errors: [0.16, 0.08, 0.10]},
            {name: "树种2", values: [1.69, 1.61, 1.64], errors: [0.27, 0.14, 0.14]},
            {name: "树种3", values: [4.65, 4.99, 4.94], errors: [0.34, 0.32, 0.29]},
            {name: "树种4", values: [3.39, 2.33, 4.10], errors: [0.23, 0.23, 0.39]}
        ]
    }
};

// 颜色配置
const colorSchemes = {
    primary: ['#667eea', '#764ba2', '#f093fb', '#4ecdc4', '#ffe66d', '#ff6b6b'],
    temperature: ['#ff6b6b', '#4ecdc4'],
    logistics: ['#ff6b6b', '#4ecdc4', '#45b7d1'],
    categorical: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF'],
    gradient: {
        red: 'rgba(255, 107, 107, 0.8)',
        blue: 'rgba(78, 205, 196, 0.8)',
        purple: 'rgba(118, 75, 162, 0.8)',
        green: 'rgba(75, 192, 192, 0.8)',
        yellow: 'rgba(255, 206, 86, 0.8)',
        orange: 'rgba(255, 159, 64, 0.8)'
    }
};

// 图表配置
const chartConfig = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: true,
            position: 'top',
            labels: {
                usePointStyle: true,
                padding: 20,
                font: {
                    size: 12,
                    family: "'Segoe UI', sans-serif"
                }
            }
        },
        tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleColor: 'white',
            bodyColor: 'white',
            borderColor: 'rgba(255, 255, 255, 0.2)',
            borderWidth: 1,
            cornerRadius: 8,
            displayColors: true,
            intersect: false,
            mode: 'index'
        }
    },
    animation: {
        duration: 1000,
        easing: 'easeInOutQuart'
    },
    interaction: {
        intersect: false,
        mode: 'index'
    }
};

// 工具函数
const utils = {
    // 生成随机颜色
    randomColor: () => {
        return `hsl(${Math.floor(Math.random() * 360)}, 70%, 50%)`;
    },

    // 格式化数字
    formatNumber: (num) => {
        return new Intl.NumberFormat('zh-CN').format(num);
    },

    // 计算统计数据
    calculateStats: (data) => {
        const sorted = [...data].sort((a, b) => a - b);
        const n = data.length;
        return {
            min: Math.min(...data),
            max: Math.max(...data),
            mean: data.reduce((a, b) => a + b, 0) / n,
            median: n % 2 === 0 ? (sorted[n/2 - 1] + sorted[n/2]) / 2 : sorted[Math.floor(n/2)],
            q1: sorted[Math.floor(n * 0.25)],
            q3: sorted[Math.floor(n * 0.75)]
        };
    },

    // 防抖函数
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
};