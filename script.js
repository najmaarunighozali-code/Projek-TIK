const chartConfig = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: true,
            labels: {
                font: { size: 12, weight: '600' },
                padding: 15,
                usePointStyle: true
            }
        },
        tooltip: {
            backgroundColor: 'rgba(93, 64, 51, 0.9)',
            titleFont: { size: 12, weight: '600' },
            bodyFont: { size: 11 },
            padding: 12,
            cornerRadius: 8,
            borderColor: '#D4A574',
            borderWidth: 2
        }
    }
};

let charts = {};

// ==================== INIT CHARTS ====================
document.addEventListener('DOMContentLoaded', function() {
    initAllCharts();
    setupEventListeners();
    animateOnLoad();
});

function initAllCharts() {
    initChart1();
    initChart2();
    initChart3();
    initComparisonChart();
}

function initChart1() {
    const ctx = document.getElementById('canvas1').getContext('2d');
    charts.chart1 = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Skor 4', 'Skor 5', 'Skor 6', 'Skor 7', 'Skor 8', 'Skor 9', 'Skor 10'],
            datasets: [{
                label: 'Jumlah Tekstur Sempurna',
                data: [16, 11, 11, 21, 16, 13, 11],
                borderColor: '#8B6F47',
                backgroundColor: 'rgba(139, 111, 71, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.5,
                pointRadius: 7,
                pointBackgroundColor: '#D4A574',
                pointBorderColor: '#8B6F47',
                pointBorderWidth: 2,
                pointHoverRadius: 10,
                segment: {
                    borderColor: ctx => ctx.p1DataIndex === 3 ? '#4A7C2E' : '#4A7C2E'
                }
            }]
        },
        options: {
            ...chartConfig,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 25,
                    ticks: { stepSize: 5 },
                    grid: { color: 'rgba(212, 165, 116, 0.1)' }
                },
                x: { grid: { display: false } }
            }
        }
    });
}

function initChart2() {
    const ctx = document.getElementById('canvas2').getContext('2d');
    charts.chart2 = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Suhu < 40', 'Suhu = 40', 'Suhu > 40'],
            datasets: [
                {
                    label: 'Konsentrasi Pati 0',
                    data: [60, 50, 55],
                    backgroundColor: '#4A7C2E',
                    borderRadius: 8
                },
                {
                    label: 'Konsentrasi Pati 1',
                    data: [55, 65, 48],
                    backgroundColor: '#6B9E3B',
                    borderRadius: 8
                },
                {
                    label: 'Konsentrasi Pati 2',
                    data: [65, 45, 70],
                    backgroundColor: '#D4A574',
                    borderRadius: 8
                }
            ]
        },
        options: {
            ...chartConfig,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) { return value + '%'; }
                    },
                    grid: { color: 'rgba(212, 165, 116, 0.1)' }
                },
                x: { grid: { display: false } }
            }
        }
    });
}

function initChart3() {
    const ctx = document.getElementById('canvas3').getContext('2d');
    charts.chart3 = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Ambang Rendah\n(<25000)', 'Ambang Tinggi\n(>25000)'],
            datasets: [
                {
                    label: 'LOLOS QC',
                    data: [0, 25],
                    backgroundColor: '#4A7C2E'
                },
                {
                    label: 'TIDAK LOLOS',
                    data: [63,12 ],
                    backgroundColor: '#8a3f01ff'
                }
            ]
        },
        options: {
            ...chartConfig,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 80,
                    grid: { color: 'rgba(212, 165, 116, 0.1)' }
                },
                x: { grid: { display: false } }
            }
        }
    });
}

// ==================== TAB SWITCHING ====================
function switchTab(tabId) {
    // Hide all charts
    document.querySelectorAll('.chart-box').forEach(box => {
        box.classList.remove('active');
    });

    // Show selected chart
    document.getElementById(tabId).classList.add('active');

    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Update chart height
    setTimeout(() => {
        if (charts.chart1) charts.chart1.resize();
        if (charts.chart2) charts.chart2.resize();
        if (charts.chart3) charts.chart3.resize();
    }, 100);
}

// ==================== MODAL FUNCTIONS ====================
function showDetailModal(type) {
    const modal = document.getElementById('detailModal');
    const details = {
        viskositas: {
            title: '💧 Detail Viskositas',
            content: `
                <h3>Analisis Parameter Viskositas</h3>
                <p><strong>Nilai Saat Ini:</strong> 28.04 Ribu Unit</p>
                <p><strong>Status:</strong> ✓ Optimal</p>
                <p><strong>Persentase Lolos:</strong> 75%</p>
                <hr>
                <p><strong>Insight:</strong> Viskositas tinggi menunjukkan korelasi positif dengan tekstur sempurna. Sampel dengan viskositas tinggi mencapai 63 unit lolos QC.</p>
                <p><strong>Rekomendasi:</strong> Pertahankan parameter viskositas pada kisaran 25000-30000 untuk hasil optimal.</p>
            `
        },
        pati: {
            title: '🌾 Detail Konsentrasi Pati',
            content: `
                <h3>Analisis Konsentrasi Pati</h3>
                <p><strong>Nilai Saat Ini:</strong> 1.08%</p>
                <p><strong>Status:</strong> ⚠️ Perlu Monitoring</p>
                <p><strong>Persentase Lolos:</strong> 45%</p>
                <hr>
                <p><strong>Insight:</strong> Konsentrasi pati yang rendah mempengaruhi konsistensi tekstur. Peningkatan konsentrasi dapat meningkatkan tingkat kelulusan QC.</p>
                <p><strong>Rekomendasi:</strong> Tingkatkan konsentrasi pati ke 1.5-2.0% untuk performa maksimal.</p>
            `
        },
        ph: {
            title: '🧪 Detail Nilai pH',
            content: `
                <h3>Analisis Parameter pH</h3>
                <p><strong>Nilai Saat Ini:</strong> 4.26 Unit pH</p>
                <p><strong>Status:</strong> ✓ Baik</p>
                <p><strong>Persentase Lolos:</strong> 60%</p>
                <hr>
                <p><strong>Insight:</strong> pH dalam rentang optimal 4.0-4.5 menghasilkan kualitas tekstur yang baik. Nilai ini stabil dan konsisten.</p>
                <p><strong>Rekomendasi:</strong> Jaga pH tetap dalam rentang 4.0-4.5 untuk menjaga kualitas produk.</p>
            `
        },
        suhu: {
            title: '❄️ Detail Suhu Penyimpanan',
            content: `
                <h3>Analisis Suhu Penyimpanan</h3>
                <p><strong>Nilai Saat Ini:</strong> 39.98°C</p>
                <p><strong>Status:</strong> ✓ Optimal</p>
                <p><strong>Persentase Lolos:</strong> 55%</p>
                <hr>
                <p><strong>Insight:</strong> Suhu penyimpanan sekitar 40°C ideal untuk mempertahankan konsistensi produk singkong. Fluktuasi suhu dapat mempengaruhi tekstur.</p>
                <p><strong>Rekomendasi:</strong> Pertahankan suhu pada 38-40°C dengan sistem AC yang stabil.</p>
            `
        }
    };

    const detail = details[type];
    document.getElementById('modalBody').innerHTML = `<h2>${detail.title}</h2>${detail.content}`;
    modal.style.display = 'block';
}

function closeModal() {
    document.getElementById('detailModal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('detailModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// ==================== TABLE FUNCTIONS ====================
function filterTable() {
    const input = document.getElementById('searchInput').value.toUpperCase();
    const table = document.getElementById('dataTable');
    const rows = table.getElementsByClassName('table-row');

    for (let i = 0; i < rows.length; i++) {
        const text = rows[i].textContent || rows[i].innerText;
        rows[i].style.display = text.toUpperCase().indexOf(input) > -1 ? '' : 'none';
    }
}

function sortTable(order) {
    const table = document.getElementById('dataTable');
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));

    rows.sort((a, b) => {
        const aValue = parseInt(a.querySelector('td').textContent);
        const bValue = parseInt(b.querySelector('td').textContent);
        return order === 'asc' ? aValue - bValue : bValue - aValue;
    });

    rows.forEach(row => tbody.appendChild(row));
}

function highlightRow(row) {
    document.querySelectorAll('.table-row').forEach(r => r.classList.remove('highlight'));
    row.classList.add('highlight');
}

function viewDetails(rowId) {
    alert('📊 Detail untuk ' + rowId + ' akan ditampilkan');
}


// ==================== EXPORT & DOWNLOAD FUNCTIONS ====================
function downloadChart(chartId) {
    const chart = charts[chartId.replace('canvas', 'chart')] || charts.chart1;
    const link = document.createElement('a');
    link.href = chart.canvas.toDataURL();
    link.download = chartId + '.png';
    link.click();
    showNotification('Chart berhasil diunduh!', 'success');
}

function zoomChart(chartId) {
    alert('🔍 Fitur zoom untuk ' + chartId + ' sedang diaktifkan');
}

function downloadAllData() {
    const data = {
        viskositas: 28.04,
        pati: 1.08,
        ph: 4.26,
        suhu: 39.98,
        timestamp: new Date().toISOString()
    };

    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'singkong-qc-data.json';
    link.click();
    showNotification('Semua data berhasil diunduh!', 'success');
}

function exportTableToCSV() {
    const table = document.getElementById('dataTable');
    let csv = [];
    const rows = table.querySelectorAll('tr');

    rows.forEach(row => {
        const cols = row.querySelectorAll('td, th');
        let csvRow = [];
        cols.forEach(col => csvRow.push(col.innerText));
        csv.push(csvRow.join(','));
    });

    const csvFile = new Blob([csv.join('\n')], { type: 'text/csv' });
    const downloadLink = document.createElement('a');
    downloadLink.href = URL.createObjectURL(csvFile);
    downloadLink.download = 'data-singkong.csv';
    downloadLink.click();
    showNotification('Tabel berhasil diexport sebagai CSV!', 'success');
}

function printReport() {
    window.print();
    showNotification('Print report dimulai...', 'info');
}


// ==================== FAB MENU ====================
function toggleFabMenu() {
    document.getElementById('fabMenu').classList.toggle('active');
}

function toggleSettings() {
    alert('⚙️ Menu pengaturan akan segera dibuka');
}

// ==================== NAVIGATION ====================
function scrollToSection(selector) {
    const element = document.querySelector(selector);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Update active nav link on scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 60) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ==================== ANIMATION ON LOAD ====================
function animateOnLoad() {
    const elements = document.querySelectorAll('.stat-card, .insight-card, .chart-box');
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        setTimeout(() => {
            el.style.transition = 'all 0.6s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// ==================== NOTIFICATION SYSTEM ====================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#E8717A' : '#8B6F47'};
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideInLeft 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ==================== INTERACTIVE STAT CARDS ====================
document.querySelectorAll('.stat-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05) rotate(1deg)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
    });

    card.addEventListener('click', function() {
        console.log('Card clicked!');
    });
});

// ==================== REAL-TIME SIMULATION ====================
setInterval(() => {
    const randomMultiplier = (Math.random() * 0.1 + 0.95);

    document.getElementById('visk-value').textContent = (28.04 * randomMultiplier).toFixed(2);
    document.getElementById('pati-value').textContent = (1.08 * randomMultiplier).toFixed(2);
    document.getElementById('ph-value').textContent = (4.26 * randomMultiplier).toFixed(2);
    document.getElementById('suhu-value').textContent = (39.98 * randomMultiplier).toFixed(2);

    document.querySelectorAll('.bar-fill').forEach(bar => {
        const newWidth = Math.random() * 30 + 50;
        bar.style.width = newWidth + '%';
    });
}, 5000);

// ==================== ANIMATION ON LOAD ====================
function animateOnLoad() {
    // Pastikan .team-member-card sudah dimasukkan di sini
    const elements = document.querySelectorAll('.stat-card, .insight-card, .chart-box, .team-member-card'); 
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        setTimeout(() => {
            el.style.transition = 'all 0.6s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// ==================== EVENT LISTENERS ====================
function setupEventListeners() {
    // Navbar links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            scrollToSection(href);
        });
    });

    // Close modal on background click
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('detailModal');
        if (event.target === modal) {
            closeModal();
        }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
}