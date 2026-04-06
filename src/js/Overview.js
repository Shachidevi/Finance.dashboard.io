// --- OVERVIEW RENDERER (Converted from Overview.jsx) ---
import { store } from './useFinanceData.js';
import { uiStore } from './useDashboardLogic.js';

const palette = ['#0f766e', '#0ea5e9', '#f59e0b', '#ef4444', '#8b5cf6', '#14b8a6', '#f97316'];

const formatCurrency = (v) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(v);

const monthLabel = (v) => {
    const d = new Date(`${v}-02`);
    return d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
};

// Initialize State if not exists
if (!window.overviewState) {
    window.overviewState = {
        charts: {
            balance: { start: '2026-01-01', end: '2026-04-30', isCalOpen: false },
            radar: { start: '2026-01-01', end: '2026-04-30', isCalOpen: false },
            efficiency: { start: '2026-01-01', end: '2026-04-30', isCalOpen: false },
            delta: { start: '2026-01-01', end: '2026-04-30', isCalOpen: false }
        }
    };
}

window.toggleChartCalendar = (chartId) => {
    if (window.overviewState.charts[chartId]) {
        window.overviewState.charts[chartId].isCalOpen = !window.overviewState.charts[chartId].isCalOpen;
        uiStore.notify();
    }
};

window.resetChartRange = (chartId) => {
    if (window.overviewState.charts[chartId]) {
        window.overviewState.charts[chartId] = { start: '2026-01-01', end: '2026-04-30', isCalOpen: false };
        uiStore.notify();
    }
};

window.updateChartRange = (chartId, type, val) => {
    if (window.overviewState.charts[chartId]) {
        const chart = window.overviewState.charts[chartId];
        if (type === 'start') {
            const newEnd = new Date(val);
            newEnd.setMonth(newEnd.getMonth() + 3);
            const lastDay = new Date(newEnd.getFullYear(), newEnd.getMonth() + 1, 0);
            chart.start = val;
            chart.end = lastDay.toISOString().split('T')[0];
        } else {
            const newStart = new Date(val);
            newStart.setMonth(newStart.getMonth() - 3);
            chart.end = val;
            chart.start = newStart.toISOString().split('T')[0];
        }
        uiStore.notify();
    }
};

const tooltipStyles = {
    enabled: true,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    titleColor: '#102a2c',
    bodyColor: '#486264',
    borderColor: 'rgba(16, 42, 44, 0.1)',
    borderWidth: 1,
    padding: 12,
    cornerRadius: 12,
    displayColors: true,
    boxWidth: 8,
    boxHeight: 8,
    usePointStyle: true,
    callbacks: {
        label: (ctx) => `${ctx.dataset.label || ''}: ${formatCurrency(ctx.raw)}`
    }
};

const renderChartHeader = (eyebrow, title, chartId) => {
    const chart = window.overviewState.charts[chartId];
    const rangeLabel = `${new Date(chart.start).toLocaleDateString('en-US', { month: 'short' })} - ${new Date(chart.end).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}`;

    return `
        <div class="section-heading-row" style="align-items: flex-start; margin-bottom: 0.5rem">
            <div style="min-width: 0; flex: 1">
                <span class="eyebrow">${eyebrow}</span>
                <h3 style="font-size: 1.2rem; margin-bottom: 0.2rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">${title}</h3>
                <div style="display: flex; align-items: center; gap: 0.4rem">
                    <i data-lucide="calendar" style="width: 12px; color: var(--accent-primary); flex-shrink: 0"></i>
                    <span style="font-size: 0.75rem; color: var(--text-secondary); font-weight: 700; white-space: nowrap">${rangeLabel}</span>
                </div>
            </div>
            <div style="display: flex; gap: 0.4rem; flex-shrink: 0">
                <button onclick="window.resetChartRange('${chartId}')" class="glass-card" style="padding: 0.45rem; border-radius: 8px; cursor: pointer; background: var(--bg-primary); border: 1px solid var(--border-color)">
                    <i data-lucide="rotate-ccw" style="width: 14px; opacity: 0.6"></i>
                </button>
                <button onclick="window.toggleChartCalendar('${chartId}')" class="glass-card" style="padding: 0.45rem; border-radius: 8px; cursor: pointer; background: ${chart.isCalOpen ? 'var(--accent-primary)' : 'var(--bg-primary)'}; color: ${chart.isCalOpen ? 'white' : 'inherit'}; border: 1px solid var(--border-color)">
                    <i data-lucide="${chart.isCalOpen ? 'x' : 'calendar-days'}" style="width: 16px"></i>
                </button>
            </div>
        </div>

        ${chart.isCalOpen ? `
            <div class="fade-in-up glass-card" style="position: absolute; top: 3.5rem; left: 1rem; right: 1rem; z-index: 100; padding: 1rem; background: var(--bg-elevated); border: 1px solid var(--accent-primary); box-shadow: 0 20px 40px rgba(0,0,0,0.15)">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.75rem">
                    <span class="mini-label" style="font-weight: 800; color: var(--accent-primary)">Set Window</span>
                    <div class="badge" style="background: var(--accent-soft); color: var(--accent-primary); font-size: 0.65rem">4 MO SYNC</div>
                </div>
                <div style="display: flex; flex-direction: column; gap: 0.75rem">
                    <div style="display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 0.5rem">
                        <div>
                            <p class="mini-label" style="font-size: 0.55rem; margin-bottom: 0.2rem; opacity: 0.8">START</p>
                            <input type="date" class="input-field" value="${chart.start}" onchange="window.updateChartRange('${chartId}', 'start', this.value)" style="width: 100%; font-size: 0.75rem; padding: 0.4rem" />
                        </div>
                        <i data-lucide="chevron-right" style="width: 14px; margin-top: 1rem; opacity: 0.3"></i>
                        <div>
                            <p class="mini-label" style="font-size: 0.55rem; margin-bottom: 0.2rem; opacity: 0.8">END</p>
                            <input type="date" class="input-field" value="${chart.end}" onchange="window.updateChartRange('${chartId}', 'end', this.value)" style="width: 100%; font-size: 0.75rem; padding: 0.4rem" />
                        </div>
                    </div>
                    <button onclick="window.toggleChartCalendar('${chartId}')" style="width: 100%; padding: 0.6rem; border-radius: 8px; background: var(--accent-primary); color: white; border: none; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 0.5rem">
                        <i data-lucide="check" style="width: 16px"></i> Confirm
                    </button>
                </div>
            </div>
        ` : ''}
    `;
};

export const renderOverview = () => {
    const { healthScore, dateRange, transactions } = store.state;

    const overviewData = transactions.filter(t => {
        const d = new Date(t.date);
        return d >= new Date(dateRange.start) && d <= new Date(dateRange.end);
    });

    const income = overviewData.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expenses = overviewData.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const balance = income - expenses;
    const savingsRate = income > 0 ? (balance / income) * 100 : 0;
    const expenseCount = overviewData.filter(t => t.type === 'expense').length;
    const averageSpend = expenseCount ? expenses / expenseCount : 0;

    const summaryCards = [
        { label: 'Current Liquidity', value: formatCurrency(balance), helper: `${savingsRate.toFixed(1)}% savings rate`, icon: 'layers', tone: 'var(--accent-primary)' },
        { label: 'Total Revenue', value: formatCurrency(income), helper: 'Latest 4 month accrual', icon: 'trending-up', tone: 'var(--success)' },
        { label: 'Total Overhead', value: formatCurrency(expenses), helper: 'Latest 4 month burn', icon: 'activity', tone: 'var(--danger)' },
        { label: 'Unit Velocity', value: formatCurrency(averageSpend), helper: 'Transaction mean value', icon: 'circle-dollar-sign', tone: 'var(--warning)' },
    ];

    const cats = overviewData.filter(t => t.type === 'expense').reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
    }, {});
    const sortedCats = Object.entries(cats).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const maxVal = sortedCats[0]?.[1] || 1;
    const categoryData = sortedCats.map(([name, value], i) => ({
        name, value, pct: Math.round(value / maxVal * 100), color: palette[i % palette.length]
    }));

    return `
        <div style="display: flex; flex-direction: column; gap: 1.5rem">
            <section class="hero-panel glass-card">
                <div style="flex: 1">
                    <span class="eyebrow">Enterprise Overview</span>
                    <h1 style="margin-top: 0.7rem; margin-bottom: 0.8rem">Strategic Wealth Management &amp; Liquidity Control.</h1>
                    <p class="section-copy" style="max-width: 42rem">Multi-node fiscal telemetry. Global precision window locked to 4-month analysis with per-chart granular override capabilities.</p>
                </div>
                <div class="hero-score glass-card" style="flex-shrink: 0; background: var(--bg-secondary); border: 1px solid var(--accent-primary)">
                    <div style="display: flex; justify-content: space-between; align-items: baseline">
                        <div><p class="mini-label">Trust Score</p><strong class="score-value">${healthScore}</strong></div>
                        <span style="font-size: 0.85rem; font-weight: 700; color: var(--success)">STABLE</span>
                    </div>
                    <div class="score-track"><div class="score-fill" style="width: ${healthScore}%; background: var(--accent-primary)"></div></div>
                </div>
            </section>

            <section class="stats-grid">
                ${summaryCards.map(card => `
                    <article class="glass-card stat-card">
                        <div class="stat-icon" style="background: ${card.tone}12; color: ${card.tone}"><i data-lucide="${card.icon}" style="width: 18px"></i></div>
                        <p class="mini-label">${card.label}</p>
                        <h2 class="mono" style="font-size: 1.7rem; margin-top: 0.4rem; font-weight: 800">${card.value}</h2>
                        <p class="section-copy" style="font-size: 0.8rem; margin-top: 0.4rem">${card.helper}</p>
                    </article>
                `).join('')}
            </section>

            <section class="chart-grid chart-grid-wide">
                <article class="glass-card chart-card" style="position: relative">
                    ${renderChartHeader('Momentum Analysis', 'Balance Trajectory', 'balance')}
                    <div style="height: 230px; width: 100%; position: relative; display: flex">
                        <canvas id="balanceChartCanvas" width="400" height="230" style="width: 100% !important; height: 100% !important; display: block"></canvas>
                    </div>
                </article>
                <article class="glass-card chart-card" style="position: relative">
                    ${renderChartHeader('Allocation Matrix', 'Vertical Concentration', 'radar')}
                    <div style="height: 230px; width: 100%; position: relative; display: flex">
                        <canvas id="radarChartCanvas" width="300" height="230" style="width: 100% !important; height: 100% !important; display: block"></canvas>
                    </div>
                </article>
            </section>

            <section class="chart-grid chart-grid-triple">
                <article class="glass-card chart-card" style="position: relative">
                    ${renderChartHeader('Flow Statistics', 'Gross Net Efficiency', 'efficiency')}
                    <div style="height: 200px; width: 100%; position: relative; display: flex">
                        <canvas id="efficiencyChartCanvas" width="300" height="200" style="width: 100% !important; height: 100% !important; display: block"></canvas>
                    </div>
                </article>
                <article class="glass-card chart-card" style="position: relative">
                    ${renderChartHeader('Yield Vector', 'Monthly Delta', 'delta')}
                    <div style="height: 200px; width: 100%; position: relative; display: flex">
                        <canvas id="deltaChartCanvas" width="300" height="200" style="width: 100% !important; height: 100% !important; display: block"></canvas>
                    </div>
                </article>
                <article class="glass-card chart-card quick-insight-card">
                    <div class="section-heading-row">
                        <div><span class="eyebrow">Security Feed</span><h3>Recent log</h3></div>
                        <div style="width: 8px; height: 8px; border-radius: 50%; background: var(--success); box-shadow: 0 0 10px var(--success)"></div>
                    </div>
                    <div class="activity-list">
                        ${[...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 4).map(t => `
                            <div class="activity-row" style="padding: 0.7rem 0.9rem; margin-bottom: 0.4rem; background: var(--bg-primary); border: none">
                                <div><strong style="font-size: 0.85rem">${t.category}</strong><p class="section-copy" style="font-size: 0.75rem">${new Date(t.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} • Verified</p></div>
                                <strong style="font-size: 0.85rem; color: ${t.type === 'income' ? 'var(--success)' : 'var(--text-primary)'}">${t.type === 'income' ? '+' : '-'}${formatCurrency(t.amount)}</strong>
                            </div>
                        `).join('')}
                    </div>
                </article>
            </section>

            <section class="chart-grid chart-grid-wide">
                <article class="glass-card chart-card">
                    <div class="section-heading-row" style="margin-bottom: 0.75rem">
                        <div><span class="eyebrow">Capital Telemetry</span><h3 style="font-size: 1.2rem; margin-bottom: 0.2rem">Flow Optimization Funnel</h3><p style="font-size: 0.7rem; color: var(--text-tertiary); font-weight: 600">Liquidity depth analysis</p></div>
                    </div>
                    <div id="funnel-container" style="height: 230px; margin-top: 1rem; position: relative"></div>
                </article>
                <article class="glass-card chart-card">
                    <div class="section-heading-row" style="margin-bottom: 1.2rem"><div><span class="eyebrow">Temporal Yield</span><h3 style="font-size: 1.2rem; margin-bottom: 0.2rem">Category Metrics Matrix</h3></div></div>
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.75rem">
                        ${categoryData.map(cat => {
        const sparkPoints = [20, 60, 40, 80].map(p => p * (0.8 + Math.random() * 0.4));
        const path = `M 0,${30 - sparkPoints[0]} L 33,${30 - sparkPoints[1]} L 66,${30 - sparkPoints[2]} L 100,${30 - sparkPoints[3]}`;
        return `
                                <div class="glass-card" style="padding: 0.8rem; background: var(--bg-secondary); border: 1px solid var(--border-color); display: flex; flex-direction: column; gap: 0.5rem; position: relative; overflow: hidden">
                                    <div style="display: flex; justify-content: space-between; align-items: flex-start">
                                        <div><p class="mini-label" style="font-size: 0.6rem; color: ${cat.color}">${cat.name.toUpperCase()}</p><h4 style="font-size: 1.1rem; font-weight: 900">${cat.pct}%</h4></div>
                                        <span style="font-size: 0.65rem; color: var(--text-tertiary); font-weight: 700">${formatCurrency(cat.value)}</span>
                                    </div>
                                    <div style="height: 24px; width: 100%; margin-top: auto">
                                        <svg viewBox="0 0 100 30" style="width: 100%; height: 100%; overflow: visible">
                                            <path d="${path}" fill="none" stroke="${cat.color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.8" />
                                            <circle cx="100" cy="${30 - sparkPoints[3]}" r="3" fill="${cat.color}" />
                                        </svg>
                                    </div>
                                    <div style="position: absolute; bottom: -10px; right: -10px; width: 40px; height: 40px; background: ${cat.color}; filter: blur(30px); opacity: 0.1"></div>
                                </div>
                            `;
    }).join('')}
                    </div>
                </article>
            </section>

            <section>
                <article class="glass-card chart-card" style="overflow: hidden">
                    <div style="margin-bottom: 2rem">
                        <span class="eyebrow">Strategic Density</span>
                        <h3 style="font-size: 1.4rem; margin-bottom: 0.3rem">Operational Burn Radial Rank</h3>
                        <p style="font-size: 0.8rem; color: var(--text-secondary); font-weight: 600">Benchmarked against primary expenditure</p>
                    </div>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 2rem 1rem">
                        ${categoryData.map(cat => `
                            <div style="display: flex; flex-direction: column; align-items: center; gap: 0.7rem">
                                <div style="position: relative; width: 100px; height: 100px">
                                    <svg width="100" height="100" viewBox="0 0 100 100" style="transform: rotate(-90deg)">
                                        <circle cx="50" cy="50" r="42" fill="none" stroke="var(--bg-secondary)" stroke-width="8" opacity="0.3" />
                                        <circle cx="50" cy="50" r="42" fill="none" stroke="${cat.color}" stroke-width="8" stroke-dasharray="${2 * Math.PI * 42 * (cat.pct / 100)} 264" stroke-linecap="round" />
                                    </svg>
                                    <div style="position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center">
                                        <span style="font-size: 1.2rem; font-weight: 900; color: var(--text-primary); font-family: monospace">${cat.pct}%</span>
                                        <span style="font-size: 0.6rem; font-weight: 800; color: ${cat.color}; letter-spacing: 1px">RANK</span>
                                    </div>
                                </div>
                                <div style="text-align: center"><p style="font-size: 0.8rem; font-weight: 800">${cat.name}</p><p style="font-size: 0.75rem; color: var(--text-tertiary); font-weight: 700">${formatCurrency(cat.value)}</p></div>
                            </div>
                        `).join('')}
                    </div>
                </article>
            </section>
        </div>
    `;
};

// --- GLOBALLY EXPOSE TOOLTIP HANDLERS ---
window.showFunnelTooltip = (e, label, val) => {
    const funnelContainer = document.getElementById('funnel-container');
    const tt = document.getElementById('funnel-tooltip');
    if (!tt || !funnelContainer) return;
    tt.style.display = 'block';
    tt.innerHTML = `<strong>${label}</strong><br/>${val}`;
    const rect = funnelContainer.getBoundingClientRect();
    tt.style.left = (e.clientX - rect.left + 15) + 'px';
    tt.style.top = (e.clientY - rect.top + 15) + 'px';
};

window.hideFunnelTooltip = () => {
    const tt = document.getElementById('funnel-tooltip');
    if (tt) tt.style.display = 'none';
};

// --- CHART INSTANCE CACHE ---
window.overviewCharts = window.overviewCharts || {};

const getThemeColors = () => {
    const style = getComputedStyle(document.documentElement);
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    return {
        text: style.getPropertyValue('--text-primary').trim(),
        textSecondary: style.getPropertyValue('--text-secondary').trim(),
        textTertiary: style.getPropertyValue('--text-tertiary').trim(),
        border: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)',
        accent: style.getPropertyValue('--accent-primary').trim(),
        bg: style.getPropertyValue('--bg-primary').trim(),
        isDark
    };
};

export const initOverviewCharts = () => {
    try {
        const { transactions } = store.state;
        
        // Make sure overviewCharts exists
        if (!window.overviewCharts) window.overviewCharts = {};
        
        const colors = getThemeColors();

        const getFiltered = (chartId) => {
            const { start, end } = window.overviewState.charts[chartId];
            return transactions.filter(t => {
                const d = new Date(t.date);
                return d >= new Date(start) && d <= new Date(end);
            });
        };

    // Global Defaults for Performance and "Flow"
    Chart.defaults.color = colors.textTertiary;
    Chart.defaults.font.family = 'JetBrains Mono';
    Chart.defaults.interaction.mode = 'index';
    Chart.defaults.interaction.intersect = false;
    Chart.defaults.plugins.tooltip.animation = false; // Makes it feel "live" and snappy
    Chart.defaults.plugins.tooltip.backgroundColor = colors.isDark ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)';
    Chart.defaults.plugins.tooltip.titleColor = colors.isDark ? '#f8fafc' : '#102a2c';
    Chart.defaults.plugins.tooltip.bodyColor = colors.isDark ? '#94a3b8' : '#486264';
    Chart.defaults.plugins.tooltip.borderColor = colors.isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';
    Chart.defaults.plugins.tooltip.borderWidth = 1;

const tooltipConfig = { ...tooltipStyles, backgroundColor: colors.isDark ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)' };

// 1. BALANCE
const balanceData = getFiltered('balance');
    const bStart = new Date(window.overviewState.charts.balance.start);
    let cumulative = transactions.filter(t => new Date(t.date) < bStart)
        .reduce((acc, t) => acc + (t.type === 'income' ? t.amount : -t.amount), 0);
    const bGrouped = balanceData.reduce((acc, t) => {
        const monthKey = t.date.slice(0, 7);
        if (!acc[monthKey]) acc[monthKey] = 0;
        acc[monthKey] += (t.type === 'income' ? t.amount : -t.amount);
        return acc;
    }, {});
    const bMonths = Object.keys(bGrouped).sort();
    const trajectory = bMonths.map(m => { cumulative += bGrouped[m]; return cumulative; });
    const canvas = document.getElementById('balanceChartCanvas');
    if (canvas) {
        const existingChart = Chart.getChart(canvas);
        if (existingChart) {
            existingChart.data.labels = bMonths.map(m => monthLabel(m));
            existingChart.data.datasets[0].data = trajectory;
            existingChart.update();
        } else {
            window.overviewCharts.balance = new Chart(canvas, {
                type: 'line',
                data: { labels: bMonths.map(m => monthLabel(m)), datasets: [{ label: 'Liquidity', data: trajectory, fill: true, borderColor: '#0ea5e9', backgroundColor: 'rgba(14, 165, 233, 0.08)', tension: 0.4, borderWidth: 3, pointRadius: 4, pointHoverBackgroundColor: '#fff', pointHoverBorderColor: '#0ea5e9', pointHoverRadius: 8 }] },
                options: {
                    responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false },
                    plugins: { tooltip: tooltipConfig, legend: { display: false } },
                    scales: { x: { grid: { display: false }, ticks: { color: colors.textSecondary } }, y: { grid: { color: colors.border }, ticks: { color: colors.textSecondary, callback: v => `$${v / 1000}k` } } }
                },
                plugins: [{
                    id: 'crosshair',
                    afterDraw: (chart) => {
                        const active = chart.tooltip.getActiveElements();
                        if (active.length) {
                            const p = active[0].element;
                            const ctx = chart.ctx;
                            ctx.save(); ctx.beginPath(); ctx.setLineDash([5, 5]);
                            ctx.strokeStyle = colors.isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.2)';
                            ctx.moveTo(p.x, chart.scales.y.top); ctx.lineTo(p.x, chart.scales.y.bottom);
                            ctx.moveTo(chart.scales.x.left, p.y); ctx.lineTo(chart.scales.x.right, p.y);
                            ctx.stroke(); ctx.restore();
                        }
                    }
                }]
            });
        }
    }

// 2. ALLOCATION
const allocationData = getFiltered('radar');
const labels = [...new Set(allocationData.filter(t => t.type === 'expense').map(t => t.category))].slice(0, 6);
const vals = labels.map(l => allocationData.filter(t => t.category === l && t.type === 'expense').reduce((s, t) => s + t.amount, 0));

const pieColors = ['#0ea5e9', '#8b5cf6', '#14b8a6', '#f59e0b', '#ec4899', '#6366f1'];

    const canvasAllocation = document.getElementById('radarChartCanvas');
    if (canvasAllocation) {
        let existingChart = Chart.getChart(canvasAllocation);
        if (existingChart && existingChart.config.type === 'radar') {
            existingChart.destroy();
            existingChart = null; // force recreation
        }
        
        if (existingChart) {
            existingChart.data.labels = labels;
            existingChart.data.datasets[0].data = vals;
            existingChart.update();
        } else {
            window.overviewCharts.radar = new Chart(canvasAllocation, {
                type: 'doughnut',
                data: { 
                    labels, 
                    datasets: [{ 
                        data: vals, 
                        backgroundColor: pieColors,
                        borderWidth: colors.isDark ? 3 : 2,
                        borderColor: colors.bg,
                        hoverOffset: 8
                    }] 
                },
                options: {
                    responsive: true, 
                    maintainAspectRatio: false,
                    cutout: '72%',
                    layout: { padding: 10 },
                    plugins: { 
                        tooltip: {
                            ...tooltipConfig,
                            callbacks: {
                                label: (ctx) => ` ${ctx.label}: $${ctx.raw.toLocaleString()}`
                            }
                        }, 
                        legend: { 
                            position: 'right',
                            align: 'center',
                            labels: {
                                color: colors.textSecondary,
                                font: { size: 12, weight: '600' },
                                usePointStyle: true,
                                pointStyle: 'circle',
                                padding: 22
                            }
                        } 
                    }
                }
            });
        }
    }

// 3. EFFICIENCY
const dataEff = getFiltered('efficiency');
const groupedEff = dataEff.reduce((acc, t) => {
    const m = t.date.slice(0, 7);
    if (!acc[m]) acc[m] = { i: 0, e: 0 };
    acc[m][t.type === 'income' ? 'i' : 'e'] += t.amount;
    return acc;
}, {});
const monthsEff = Object.keys(groupedEff).sort();
    const canvasEff = document.getElementById('efficiencyChartCanvas');
    if (canvasEff) {
        const existingChart = Chart.getChart(canvasEff);
        if (existingChart) {
            // Update existing chart
            existingChart.data.labels = monthsEff.map(m => monthLabel(m));
            existingChart.data.datasets[0].data = monthsEff.map(m => groupedEff[m].i);
            existingChart.data.datasets[1].data = monthsEff.map(m => groupedEff[m].e);
            existingChart.update();
        } else {
            window.overviewCharts.efficiency = new Chart(canvasEff, {
                type: 'bar',
                data: { labels: monthsEff.map(m => monthLabel(m)), datasets: [{ label: 'Inflow', data: monthsEff.map(m => groupedEff[m].i), backgroundColor: '#15803d', borderRadius: 4 }, { label: 'Outflow', data: monthsEff.map(m => groupedEff[m].e), backgroundColor: '#dc2626', borderRadius: 4 }] },
                options: { responsive: true, maintainAspectRatio: false, plugins: { tooltip: tooltipConfig, legend: { display: false } }, scales: { x: { grid: { display: false }, ticks: { color: colors.textSecondary } }, y: { display: false } } }
            });
        }
    }

// 4. DELTA
const dataDelta = getFiltered('delta');
const groupedDelta = dataDelta.reduce((acc, t) => {
    const m = t.date.slice(0, 7);
    if (!acc[m]) acc[m] = { i: 0, e: 0 };
    acc[m][t.type === 'income' ? 'i' : 'e'] += t.amount;
    return acc;
}, {});
const monthsDelta = Object.keys(groupedDelta).sort();
    const canvasDelta = document.getElementById('deltaChartCanvas');
    if (canvasDelta) {
        const existingChart = Chart.getChart(canvasDelta);
        if (existingChart) {
            // Update existing chart
            existingChart.data.labels = monthsDelta.map(m => monthLabel(m));
            existingChart.data.datasets[0].data = monthsDelta.map(m => groupedDelta[m].i - groupedDelta[m].e);
            existingChart.update();
        } else {
            window.overviewCharts.delta = new Chart(canvasDelta, {
                type: 'line',
                data: { labels: monthsDelta.map(m => monthLabel(m)), datasets: [{ label: 'Delta', data: monthsDelta.map(m => groupedDelta[m].i - groupedDelta[m].e), borderColor: '#f59e0b', stepped: 'middle', borderWidth: 3 }] },
                options: {
                    responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false },
                    plugins: { tooltip: tooltipConfig, legend: { display: false } },
                    scales: { x: { grid: { display: false }, ticks: { color: colors.textSecondary } }, y: { display: false } }
                },
                plugins: [{
                    id: 'deltaCrosshair',
                    afterDraw: (chart) => {
                        const active = chart.tooltip.getActiveElements();
                        if (active.length) {
                            const p = active[0].element;
                            const ctx = chart.ctx;
                            const yAxis = chart.scales.y;
                            ctx.save(); ctx.beginPath(); ctx.setLineDash([5, 5]);
                            ctx.strokeStyle = colors.isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.2)';
                            ctx.moveTo(p.x, yAxis.top); ctx.lineTo(p.x, yAxis.bottom);
                            ctx.stroke(); ctx.restore();
                        }
                    }
                }]
            });
        }
    }

// 5. FUNNEL
const funnelContainer = document.getElementById('funnel-container');
if (funnelContainer) {
    const dataFunnel = transactions.filter(t => {
        const d = new Date(t.date);
        return d >= new Date('2026-01-01') && d <= new Date('2026-04-30');
    });
    const incomeFunnel = dataFunnel.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expensesFunnel = dataFunnel.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const props = [
        { label: 'Gross Income', value: incomeFunnel, color: '#0f766e' },
        { label: 'Fixed Costs', value: Math.round(incomeFunnel * 0.72), color: '#0ea5e9' },
        { label: 'Operating Net', value: Math.round(incomeFunnel * 0.52), color: '#8b5cf6' },
        { label: 'Net Savings', value: Math.max(0, incomeFunnel - expensesFunnel), color: '#f59e0b' }
    ];
    funnelContainer.innerHTML = `<svg width="100%" height="100%" viewBox="0 0 200 100" preserveAspectRatio="none">${props.map((d, i) => { const h = 100 / props.length; const y = i * h; const wTop = 160 - (i * 35); const wBot = 160 - ((i + 1) * 35); const x1 = 100 - wTop / 2; const x2 = 100 + wTop / 2; const x3 = 100 + wBot / 2; const x4 = 100 - wBot / 2; return `<polygon points="${x1},${y} ${x2},${y} ${x3},${y + h - 2} ${x4},${y + h - 2}" fill="${d.color}" opacity="0.9" onmouseover="window.showFunnelTooltip(event, '${d.label}', '${formatCurrency(d.value)}')" onmouseout="window.hideFunnelTooltip()"></polygon><text x="100" y="${y + h / 2 - 1}" font-size="6" font-weight="900" fill="white" text-anchor="middle" dominant-baseline="middle" style="pointer-events: none">${d.label.toUpperCase()}</text><text x="100" y="${y + h / 2 + 5}" font-size="4" font-weight="700" fill="rgba(255,255,255,0.8)" text-anchor="middle" dominant-baseline="middle" style="pointer-events: none">${formatCurrency(d.value)}</text>`; }).join('')}</svg><div id="funnel-tooltip" class="glass-card" style="position: absolute; display: none; padding: 10px; z-index: 10; pointer-events: none; border-radius: 8px; background: rgba(255,255,255,0.95); color: #102a2c; border: 1px solid rgba(0,0,0,0.1); box-shadow: 0 4px 12px rgba(0,0,0,0.1)"></div>`;
}

    if (window.lucide) window.lucide.createIcons();
    } catch (err) {
        console.error('Error initializing overview charts:', err);
    }
};
