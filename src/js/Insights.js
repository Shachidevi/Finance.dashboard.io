// --- INSIGHTS RENDERER (CSS-Synchronized Duplicate Check) ---
import { store } from './useFinanceData.js';
import { uiStore } from './useDashboardLogic.js';

const formatCurrency = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

const monthlyLabel = (value) => new Date(`${value}-01`).toLocaleDateString('en-US', { month: 'short' });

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
    callbacks: { label: (ctx) => `${ctx.dataset.label || ''}: ${formatCurrency(ctx.raw)}` }
};

export const renderInsights = () => {
    const { transactions, filteredTransactions, budgets } = store.state;
    const currentDate = new Date('2026-04-02');
    const pastTransactions = transactions ? transactions.filter(t => new Date(t.date) <= currentDate) : [];

    const expenses = pastTransactions.filter(t => t.type === 'expense');
    const income = pastTransactions.filter(t => t.type === 'income');

    const totalIncome = income.reduce((sum, t) => sum + t.amount, 0);
    const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;

    const categoryTotals = expenses.reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
    }, {});

    const monthlyTotals = pastTransactions.reduce((acc, t) => {
        const monthKey = t.date.slice(0, 7);
        if (!acc[monthKey]) acc[monthKey] = { month: monthKey, income: 0, expenses: 0 };
        acc[monthKey][t.type] += t.amount;
        return acc;
    }, {});

    const monthSeries = Object.values(monthlyTotals)
        .sort((a, b) => a.month.localeCompare(b.month))
        .map(item => ({ ...item, label: monthlyLabel(item.month), net: item.income - item.expenses }));

    const currentMonth = monthSeries[monthSeries.length - 1];
    const previousMonth = monthSeries[monthSeries.length - 2];

    const topCategory = Object.entries(categoryTotals)
        .map(([name, amount]) => ({ name, amount }))
        .sort((a, b) => b.amount - a.amount)[0] || { name: 'None', amount: 0 };

    const monthlyExpenseDelta = previousMonth ? currentMonth.expenses - previousMonth.expenses : 0;
    const monthlyExpenseDeltaPct = previousMonth?.expenses ? (monthlyExpenseDelta / previousMonth.expenses) * 100 : 0;

    const budgetStatus = Object.entries(categoryTotals)
        .map(([name, amount]) => {
            const budget = budgets[name] || 700;
            return { name, amount, budget, utilization: Math.round((amount / budget) * 100) };
        })
        .sort((a, b) => b.utilization - a.utilization)
        .slice(0, 4);

    const cards = [
        { title: 'Highest spending category', value: topCategory.name, detail: `${formatCurrency(topCategory.amount)} spent in this category`, icon: 'alert-circle', tone: 'var(--danger)' },
        { title: 'Monthly comparison', value: previousMonth ? `${monthlyExpenseDelta >= 0 ? '+' : ''}${monthlyExpenseDeltaPct.toFixed(1)}%` : 'N/A', detail: previousMonth ? `${formatCurrency(Math.abs(monthlyExpenseDelta))} versus last month` : 'Need at least two months of data', icon: 'trending-down', tone: 'var(--warning)' },
        { title: 'Savings rate', value: `${savingsRate.toFixed(1)}%`, detail: `${formatCurrency(totalIncome - totalExpense)} retained from income`, icon: 'badge-dollar-sign', tone: 'var(--success)' },
    ];

    return `
        <div style="display: flex; flex-direction: column; gap: 1.5rem">
            <section class="hero-panel glass-card">
                <div>
                    <span class="eyebrow">Fiscal Intelligence</span>
                    <h1 style="margin-top: 0.7rem; margin-bottom: 0.8rem; font-size: 2.2rem; font-weight: 900">Plain-language observations from the transaction history.</h1>
                    <p class="section-copy" style="max-width: 44rem">These insights surface where spending is concentrated, how this month compares with the previous one, and which categories are closest to budget pressure.</p>
                </div>
                <div class="hero-score glass-card" style="background: var(--success-bg); border: 1px solid var(--success)">
                    <div style="display: flex; justify-content: space-between; align-items: baseline">
                        <div>
                            <p class="mini-label" style="color: var(--success)">Savings Efficiency</p>
                            <strong class="score-value" style="color: var(--success); font-size: 2rem">${savingsRate.toFixed(0)}%</strong>
                        </div>
                        <i data-lucide="lightbulb" style="width: 18px; color: var(--success)"></i>
                    </div>
                    <div class="score-track" style="background: rgba(74, 222, 128, 0.2); margin-top: 0.75rem"><div class="score-fill" style="width: ${Math.min(savingsRate, 100)}%; background: var(--success)"></div></div>
                    <p class="section-copy" style="font-size: 0.85rem; color: var(--success); opacity: 0.8; margin-top: 0.75rem; font-weight: 600">${savingsRate >= 20 ? 'Your current spending patterns indicate a highly optimal savings posture.' : 'Targeting a 20% savings rate would significantly accelerate portfolio growth.'}</p>
                </div>
            </section>

            <section class="stats-grid stats-grid-tight">
                ${cards.map(card => `
                    <article class="glass-card stat-card">
                        <div class="stat-icon" style="background: ${card.tone}18; color: ${card.tone}"><i data-lucide="${card.icon}" style="width: 18px"></i></div>
                        <p class="mini-label">${card.title}</p>
                        <h3 style="margin-top: 0.45rem; font-size: 1.55rem; font-weight: 800">${card.value}</h3>
                        <p class="section-copy" style="margin-top: 0.45rem">${card.detail}</p>
                    </article>
                `).join('')}
            </section>

            <section class="chart-grid chart-grid-wide">
                <article class="glass-card chart-card">
                    <div class="section-heading-row" style="margin-bottom: 2rem"><div><span class="eyebrow">Monthly Comparison</span><h3>Income, expenses, and net result</h3></div></div>
                    <div class="chart-shell tall-chart" style="height: 300px; width: 100%; position: relative; display: flex">
                        <canvas id="insightsBarChartCanvas" width="400" height="300" style="width: 100% !important; height: 100% !important; display: block"></canvas>
                    </div>
                </article>

                <article class="glass-card chart-card">
                    <div class="section-heading-row" style="margin-bottom: 2rem"><div><span class="eyebrow">Useful Observation</span><h3>Budget watch</h3></div></div>
                    <div class="budget-stack" style="display: flex; flex-direction: column; gap: 1.25rem">
                        ${budgetStatus.map(item => `
                            <div class="budget-item">
                                <div class="budget-item-header" style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-weight: 700">
                                    <strong style="font-weight: 800">${item.name}</strong>
                                    <span>${formatCurrency(item.amount)} / <span style="opacity: 0.5">${formatCurrency(item.budget)}</span></span>
                                </div>
                                <div class="progress-rail" style="height: 10px; background: var(--bg-primary); border-radius: 5px; overflow: hidden">
                                    <div class="progress-fill" style="width: ${Math.min(item.utilization, 100)}%; height: 100%; background: ${item.utilization >= 90 ? 'var(--danger)' : 'linear-gradient(90deg, #0ea5e9, #14b8a6)'}"></div>
                                </div>
                                <p class="section-copy" style="margin-top: 0.45rem; font-size: 0.85rem">${item.utilization >= 90 ? 'This category is very close to its target budget.' : 'This category is still within a comfortable budget range.'}</p>
                            </div>
                        `).join('')}
                    </div>
                </article>
            </section>

            <section class="glass-card insight-summary-panel" style="padding: 2.25rem">
                <div class="section-heading-row" style="margin-bottom: 2.5rem"><div><span class="eyebrow">Quick Read</span><h3>What stands out right now</h3></div><i data-lucide="arrow-up" style="width: 16px; color: var(--success)"></i></div>
                <div class="insight-note-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.5rem">
                    <div class="insight-note" style="padding: 1.5rem; border-radius: 1.25rem; background: var(--bg-secondary); border: 1px solid var(--border-color)">
                        <strong style="font-weight: 800; display: block; margin-bottom: 0.75rem">Top spend driver</strong>
                        <p class="section-copy" style="font-size: 0.95rem; line-height: 1.6">${topCategory.name} is the biggest expense category, so even a small reduction there would have the fastest impact on total savings.</p>
                    </div>
                    <div class="insight-note" style="padding: 1.5rem; border-radius: 1.25rem; background: var(--bg-secondary); border: 1px solid var(--border-color)">
                        <strong style="font-weight: 800; display: block; margin-bottom: 0.75rem">Month-over-month change</strong>
                        <p class="section-copy" style="font-size: 0.95rem; line-height: 1.6">${previousMonth ? `Expenses are ${monthlyExpenseDelta >= 0 ? 'higher' : 'lower'} by ${formatCurrency(Math.abs(monthlyExpenseDelta))} compared with last month.` : 'There is not enough history yet to compare with a prior month.'}</p>
                    </div>
                    <div class="insight-note" style="padding: 1.5rem; border-radius: 1.25rem; background: var(--bg-secondary); border: 1px solid var(--border-color)">
                        <strong style="font-weight: 800; display: block; margin-bottom: 0.75rem">Overall posture</strong>
                        <p class="section-copy" style="font-size: 0.95rem; line-height: 1.6">${savingsRate >= 20 ? 'The dashboard shows a healthy margin between income and expenses.' : 'The dashboard suggests tightening discretionary spend to improve savings consistency.'}</p>
                    </div>
                </div>
            </section>
        </div>
    `;
};

export const initInsightsCharts = () => {
    const { transactions } = store.state;
    const currentDate = new Date('2026-04-02');
    const pastTransactions = transactions ? transactions.filter(t => new Date(t.date) <= currentDate) : [];

    const monthlyTotals = pastTransactions.reduce((acc, t) => {
        const monthKey = t.date.slice(0, 7);
        if (!acc[monthKey]) acc[monthKey] = { month: monthKey, income: 0, expenses: 0 };
        acc[monthKey][t.type] += t.amount;
        return acc;
    }, {});

    const monthSeries = Object.values(monthlyTotals)
        .sort((a, b) => a.month.localeCompare(b.month))
        .map(item => ({ label: monthlyLabel(item.month), income: item.income, expenses: item.expenses, net: item.income - item.expenses }));

    const canvasElement = document.getElementById('insightsBarChartCanvas');
    if (canvasElement) {
        const existingChart = Chart.getChart(canvasElement);
        if (existingChart) {
            // Update existing chart
            existingChart.data.labels = monthSeries.map(d => d.label);
            existingChart.data.datasets[0].data = monthSeries.map(d => d.income);
            existingChart.data.datasets[1].data = monthSeries.map(d => d.expenses);
            existingChart.data.datasets[2].data = monthSeries.map(d => d.net);
            existingChart.update();
        } else {
            // Create new chart
            window.insightsChart = new Chart(canvasElement, {
                type: 'bar',
                data: {
                    labels: monthSeries.map(d => d.label),
                    datasets: [
                        { label: 'Income', data: monthSeries.map(d => d.income), backgroundColor: '#15803d', borderRadius: 8 },
                        { label: 'Expenses', data: monthSeries.map(d => d.expenses), backgroundColor: '#dc2626', borderRadius: 8 },
                        { label: 'Net', data: monthSeries.map(d => d.net), backgroundColor: '#0ea5e9', borderRadius: 8 }
                    ]
                },
                options: {
                    responsive: true, maintainAspectRatio: false,
                    plugins: { tooltip: tooltipStyles, legend: { display: false } },
                    scales: {
                        x: { grid: { display: false }, border: { display: false } },
                        y: { display: false, border: { display: false } }
                    }
                }
            });
        }
    }

    if (window.lucide) window.lucide.createIcons();
};
