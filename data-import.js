// 数据导入功能模块

class DataImporter {
    constructor() {
        this.supportedFormats = ['csv', 'json', 'txt'];
        this.maxFileSize = 5 * 1024 * 1024; // 5MB
        this.initializeImportPanel();
    }

    // 初始化导入面板
    initializeImportPanel() {
        this.createImportModal();
        this.bindEvents();
    }

    // 创建导入模态框
    createImportModal() {
        const modal = document.createElement('div');
        modal.id = 'dataImportModal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>📊 数据导入</h3>
                    <span class="close-btn" id="closeImportModal">&times;</span>
                </div>
                <div class="modal-body">
                    <div class="import-tabs">
                        <button class="tab-btn active" data-tab="file">文件上传</button>
                        <button class="tab-btn" data-tab="paste">粘贴数据</button>
                        <button class="tab-btn" data-tab="sample">示例数据</button>
                    </div>
                    
                    <!-- 文件上传 -->
                    <div class="tab-content active" id="file-tab">
                        <div class="upload-area" id="uploadArea">
                            <div class="upload-icon">📁</div>
                            <p>拖拽文件到此处或点击选择</p>
                            <span class="upload-hint">支持CSV、JSON、TXT格式，最大5MB</span>
                            <input type="file" id="fileInput" accept=".csv,.json,.txt" hidden>
                        </div>
                        <div class="file-info" id="fileInfo" style="display: none;">
                            <div class="file-details">
                                <span id="fileName"></span>
                                <span id="fileSize"></span>
                            </div>
                            <button class="btn-primary" id="processFile">处理文件</button>
                        </div>
                    </div>
                    
                    <!-- 粘贴数据 -->
                    <div class="tab-content" id="paste-tab">
                        <div class="paste-area">
                            <textarea id="pasteData" placeholder="粘贴CSV数据或JSON数据...
例如：
name,value,category
产品A,100,类别1
产品B,200,类别2
产品C,150,类别1"></textarea>
                            <div class="paste-controls">
                                <select id="dataFormat">
                                    <option value="csv">CSV格式</option>
                                    <option value="json">JSON格式</option>
                                </select>
                                <button class="btn-primary" id="processPaste">处理数据</button>
                            </div>
                        </div>
                    </div>
                    
                    <!-- 示例数据 -->
                    <div class="tab-content" id="sample-tab">
                        <div class="sample-data">
                            <h4>选择示例数据集：</h4>
                            <div class="sample-grid">
                                <div class="sample-item" data-sample="sales">
                                    <h5>📈 销售数据</h5>
                                    <p>月度销售额统计</p>
                                </div>
                                <div class="sample-item" data-sample="temperature">
                                    <h5>🌡️ 温度数据</h5>
                                    <p>城市温度记录</p>
                                </div>
                                <div class="sample-item" data-sample="population">
                                    <h5>👥 人口数据</h5>
                                    <p>地区人口统计</p>
                                </div>
                                <div class="sample-item" data-sample="stock">
                                    <h5>💹 股票数据</h5>
                                    <p>股价变化趋势</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="data-preview" id="dataPreview" style="display: none;">
                    <h4>数据预览：</h4>
                    <div class="preview-table-container">
                        <table id="previewTable"></table>
                    </div>
                    <div class="preview-controls">
                        <div class="chart-type-selector">
                            <label>选择图表类型：</label>
                            <select id="chartTypeSelect">
                                <option value="line">折线图</option>
                                <option value="bar">柱形图</option>
                                <option value="pie">饼图</option>
                                <option value="scatter">散点图</option>
                                <option value="area">面积图</option>
                            </select>
                        </div>
                        <div class="column-mapping">
                            <label>X轴数据：</label>
                            <select id="xAxisSelect"></select>
                            <label>Y轴数据：</label>
                            <select id="yAxisSelect"></select>
                        </div>
                        <button class="btn-success" id="createChart">创建图表</button>
                        <button class="btn-secondary" id="cancelImport">取消</button>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }

    // 绑定事件
    bindEvents() {
        // 模态框控制
        document.getElementById('closeImportModal').onclick = () => this.closeModal();
        document.getElementById('cancelImport').onclick = () => this.closeModal();
        
        // 标签页切换
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.onclick = () => this.switchTab(btn.dataset.tab);
        });

        // 文件上传
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('fileInput');
        
        uploadArea.onclick = () => fileInput.click();
        uploadArea.ondragover = (e) => {
            e.preventDefault();
            uploadArea.classList.add('drag-over');
        };
        uploadArea.ondragleave = () => uploadArea.classList.remove('drag-over');
        uploadArea.ondrop = (e) => this.handleFileDrop(e);
        fileInput.onchange = (e) => this.handleFileSelect(e);
        
        // 处理文件
        document.getElementById('processFile').onclick = () => this.processFile();
        
        // 处理粘贴数据
        document.getElementById('processPaste').onclick = () => this.processPasteData();
        
        // 示例数据
        document.querySelectorAll('.sample-item').forEach(item => {
            item.onclick = () => this.loadSampleData(item.dataset.sample);
        });
        
        // 创建图表
        document.getElementById('createChart').onclick = () => this.createCustomChart();
    }

    // 打开模态框
    openModal() {
        document.getElementById('dataImportModal').style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    // 关闭模态框
    closeModal() {
        document.getElementById('dataImportModal').style.display = 'none';
        document.body.style.overflow = 'auto';
        this.resetModal();
    }

    // 重置模态框
    resetModal() {
        document.getElementById('dataPreview').style.display = 'none';
        document.getElementById('fileInfo').style.display = 'none';
        document.getElementById('pasteData').value = '';
        this.switchTab('file');
    }

    // 切换标签页
    switchTab(tabName) {
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        document.getElementById(`${tabName}-tab`).classList.add('active');
    }

    // 处理文件拖拽
    handleFileDrop(e) {
        e.preventDefault();
        const uploadArea = document.getElementById('uploadArea');
        uploadArea.classList.remove('drag-over');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            this.handleFile(files[0]);
        }
    }

    // 处理文件选择
    handleFileSelect(e) {
        const file = e.target.files[0];
        if (file) {
            this.handleFile(file);
        }
    }

    // 处理文件
    handleFile(file) {
        // 验证文件
        if (!file) return;
        
        const fileExtension = file.name.split('.').pop().toLowerCase();
        if (!this.supportedFormats.includes(fileExtension)) {
            this.showError('不支持的文件格式！请选择CSV、JSON或TXT文件。');
            return;
        }
        
        if (file.size > this.maxFileSize) {
            this.showError('文件太大！请选择小于5MB的文件。');
            return;
        }
        
        // 显示文件信息
        document.getElementById('fileName').textContent = file.name;
        document.getElementById('fileSize').textContent = this.formatFileSize(file.size);
        document.getElementById('fileInfo').style.display = 'block';
        
        this.currentFile = file;
    }

    // 处理文件内容
    async processFile() {
        if (!this.currentFile) return;
        
        try {
            const content = await this.readFile(this.currentFile);
            const fileExtension = this.currentFile.name.split('.').pop().toLowerCase();
            
            let data;
            switch (fileExtension) {
                case 'csv':
                    data = this.parseCSV(content);
                    break;
                case 'json':
                    data = JSON.parse(content);
                    break;
                case 'txt':
                    data = this.parseCSV(content); // 尝试作为CSV解析
                    break;
            }
            
            this.showDataPreview(data);
        } catch (error) {
            this.showError('文件解析失败：' + error.message);
        }
    }

    // 处理粘贴数据
    processPasteData() {
        const content = document.getElementById('pasteData').value.trim();
        const format = document.getElementById('dataFormat').value;
        
        if (!content) {
            this.showError('请输入数据内容！');
            return;
        }
        
        try {
            let data;
            if (format === 'csv') {
                data = this.parseCSV(content);
            } else {
                data = JSON.parse(content);
            }
            
            this.showDataPreview(data);
        } catch (error) {
            this.showError('数据解析失败：' + error.message);
        }
    }

    // 加载示例数据
    loadSampleData(sampleType) {
        const sampleData = this.getSampleData(sampleType);
        this.showDataPreview(sampleData);
    }

    // 获取示例数据
    getSampleData(type) {
        const samples = {
            sales: {
                columns: ['月份', '销售额', '利润'],
                data: [
                    ['1月', 12000, 3000],
                    ['2月', 15000, 4500],
                    ['3月', 18000, 5400],
                    ['4月', 14000, 4200],
                    ['5月', 20000, 6000],
                    ['6月', 22000, 6600]
                ]
            },
            temperature: {
                columns: ['城市', '最高温', '最低温'],
                data: [
                    ['北京', 25, 15],
                    ['上海', 28, 18],
                    ['广州', 32, 22],
                    ['深圳', 31, 21],
                    ['杭州', 27, 16]
                ]
            },
            population: {
                columns: ['地区', '人口', '面积'],
                data: [
                    ['华北', 2500, 1200],
                    ['华东', 3200, 800],
                    ['华南', 1800, 600],
                    ['华中', 2100, 900],
                    ['西南', 1600, 1500]
                ]
            },
            stock: {
                columns: ['日期', '开盘价', '收盘价', '成交量'],
                data: [
                    ['2024-01', 100, 105, 1000],
                    ['2024-02', 105, 98, 1200],
                    ['2024-03', 98, 110, 1500],
                    ['2024-04', 110, 108, 1100],
                    ['2024-05', 108, 115, 1800]
                ]
            }
        };
        
        return samples[type] || samples.sales;
    }

    // 显示数据预览
    showDataPreview(data) {
        const previewDiv = document.getElementById('dataPreview');
        const table = document.getElementById('previewTable');
        const xAxisSelect = document.getElementById('xAxisSelect');
        const yAxisSelect = document.getElementById('yAxisSelect');
        
        // 清空之前的内容
        table.innerHTML = '';
        xAxisSelect.innerHTML = '';
        yAxisSelect.innerHTML = '';
        
        // 构建表格
        if (data.columns && data.data) {
            // 表头
            const thead = document.createElement('thead');
            const headerRow = document.createElement('tr');
            data.columns.forEach(col => {
                const th = document.createElement('th');
                th.textContent = col;
                headerRow.appendChild(th);
            });
            thead.appendChild(headerRow);
            table.appendChild(thead);
            
            // 表体（只显示前5行）
            const tbody = document.createElement('tbody');
            data.data.slice(0, 5).forEach(row => {
                const tr = document.createElement('tr');
                row.forEach(cell => {
                    const td = document.createElement('td');
                    td.textContent = cell;
                    tr.appendChild(td);
                });
                tbody.appendChild(tr);
            });
            table.appendChild(tbody);
            
            // 填充列选择器
            data.columns.forEach(col => {
                const optionX = document.createElement('option');
                optionX.value = col;
                optionX.textContent = col;
                xAxisSelect.appendChild(optionX);
                
                const optionY = document.createElement('option');
                optionY.value = col;
                optionY.textContent = col;
                yAxisSelect.appendChild(optionY);
            });
            
            // 默认选择
            if (data.columns.length > 1) {
                yAxisSelect.selectedIndex = 1;
            }
        }
        
        this.currentData = data;
        previewDiv.style.display = 'block';
    }

    // 创建自定义图表
    createCustomChart() {
        const chartType = document.getElementById('chartTypeSelect').value;
        const xColumn = document.getElementById('xAxisSelect').value;
        const yColumn = document.getElementById('yAxisSelect').value;
        
        if (!this.currentData || !xColumn || !yColumn) {
            this.showError('请选择有效的数据列！');
            return;
        }
        
        // 创建新的图表容器
        const chartId = 'customChart_' + Date.now();
        this.addCustomChartToPage(chartId, chartType, this.currentData, xColumn, yColumn);
        
        this.closeModal();
        this.showSuccess('自定义图表创建成功！');
    }

    // 添加自定义图表到页面
    addCustomChartToPage(chartId, chartType, data, xColumn, yColumn) {
        // 创建图表容器
        const chartSection = document.createElement('section');
        chartSection.className = 'chart-section';
        chartSection.innerHTML = `
            <div class="section-header">
                <h2>📊 自定义图表</h2>
                <p>基于导入数据创建的图表</p>
            </div>
            <div class="chart-grid">
                <div class="chart-card">
                    <div class="card-header">
                        <h3>自定义${this.getChartTypeName(chartType)}</h3>
                        <div class="chart-controls">
                            <button class="control-btn" onclick="removeCustomChart('${chartId}')">🗑️ 删除</button>
                            <button class="control-btn" onclick="exportChart('${chartId}')">📥 导出</button>
                        </div>
                    </div>
                    <div class="chart-container">
                        <canvas id="${chartId}"></canvas>
                    </div>
                </div>
            </div>
        `;
        
        // 插入到现有图表区域之前
        const mainContent = document.querySelector('.main-content');
        const firstSection = mainContent.querySelector('.chart-section');
        mainContent.insertBefore(chartSection, firstSection);
        
        // 创建图表
        this.createChart(chartId, chartType, data, xColumn, yColumn);
        
        // 滚动到新图表
        chartSection.scrollIntoView({ behavior: 'smooth' });
    }

    // 创建图表
    createChart(chartId, chartType, data, xColumn, yColumn) {
        const ctx = document.getElementById(chartId).getContext('2d');
        
        // 准备数据
        const xIndex = data.columns.indexOf(xColumn);
        const yIndex = data.columns.indexOf(yColumn);
        
        const labels = data.data.map(row => row[xIndex]);
        const values = data.data.map(row => row[yIndex]);
        
        const config = {
            type: chartType,
            data: {
                labels: labels,
                datasets: [{
                    label: yColumn,
                    data: values,
                    backgroundColor: this.generateColors(values.length),
                    borderColor: colorSchemes.primary[0],
                    borderWidth: 2,
                    tension: 0.4
                }]
            },
            options: {
                ...chartConfig,
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: xColumn
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: yColumn
                        }
                    }
                }
            }
        };
        
        chartInstances[chartId] = new Chart(ctx, config);
    }

    // 工具函数
    readFile(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = e => resolve(e.target.result);
            reader.onerror = reject;
            reader.readAsText(file);
        });
    }

    parseCSV(content) {
        const lines = content.trim().split('\n');
        const columns = lines[0].split(',').map(col => col.trim());
        const data = lines.slice(1).map(line => 
            line.split(',').map(cell => {
                const trimmed = cell.trim();
                return isNaN(trimmed) ? trimmed : Number(trimmed);
            })
        );
        
        return { columns, data };
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    getChartTypeName(type) {
        const names = {
            line: '折线图',
            bar: '柱形图',
            pie: '饼图',
            scatter: '散点图',
            area: '面积图'
        };
        return names[type] || '图表';
    }

    generateColors(count) {
        const colors = [];
        for (let i = 0; i < count; i++) {
            const hue = (i * 360 / count) % 360;
            colors.push(`hsla(${hue}, 70%, 60%, 0.8)`);
        }
        return colors;
    }

    showError(message) {
        this.showMessage(message, 'error');
    }

    showSuccess(message) {
        this.showMessage(message, 'success');
    }

    showMessage(message, type) {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
}

// 全局函数
function removeCustomChart(chartId) {
    if (chartInstances[chartId]) {
        chartInstances[chartId].destroy();
        delete chartInstances[chartId];
    }
    
    const chartElement = document.getElementById(chartId);
    if (chartElement) {
        chartElement.closest('.chart-section').remove();
    }
}

// 初始化数据导入器
let dataImporter;
document.addEventListener('DOMContentLoaded', function() {
    dataImporter = new DataImporter();
});