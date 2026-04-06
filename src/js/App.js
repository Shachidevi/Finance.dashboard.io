// --- IMPROVED SHELL ARCHITECTURE (App.js) ---
import { store } from './useFinanceData.js';
import { uiStore } from './useDashboardLogic.js';
import { renderSidebar } from './Sidebar.js';
import { renderTopNav } from './TopNav.js';
import { renderOverview, initOverviewCharts } from './Overview.js';
import { renderLedger, renderDeleteConfirm } from './Transactions.js';
import { renderGovernance } from './AdminHub.js';
import { renderInsights, initInsightsCharts } from './Insights.js';
import { renderLanding, initLandingAnimations } from './LandingPage.js';
import { renderLogin } from './Login.js';
import { renderCommandPalette } from './CommandPalette.js';


let lastView = null;
let lastTab = null;
let lastTheme = null;
let lastIsDesktop = null;
let chartInitTimeout = null;

const scheduleChartInit = (isDesktop, activeTab) => {
    if (chartInitTimeout) clearTimeout(chartInitTimeout);
    chartInitTimeout = setTimeout(() => {
        if (activeTab === 'dashboard') initOverviewCharts();
        if (activeTab === 'insights') initInsightsCharts();
    }, isDesktop ? 500 : 1000);
};

export const renderApp = () => {
    const root = document.getElementById('root');
    const { view, activeTab, isSidebarOpen, isDesktop, toast, isCmdOpen } = uiStore.state;
    const { theme } = store.state;

    // Direct Theme Application
    document.documentElement.setAttribute('data-theme', theme);

    // LANDING & LOGIN (Full-page takeovers)
    if (view === 'landing' || view === 'login') {
        if (lastView !== view) {
            root.className = (view === 'login') ? 'app-container' : '';
            root.innerHTML = (view === 'landing') ? renderLanding() : renderLogin();
            if (view === 'landing') initLandingAnimations();
            if (window.lucide) window.lucide.createIcons();
            lastView = view;
        }
        return;
    }

    // DASHBOARD SHELL BOOTSTRAP (Only runs once when entering dashboard view)
    if (lastView !== 'dashboard') {
        root.className = 'app-container';
        root.innerHTML = `
            <div id="aurora-root"></div>
            <div id="sidebar-root"></div>
            <div id="main-wrapper-root" class="main-wrapper">
                <div id="topnav-root"></div>
                <div id="content-root" class="dashboard-scroll"></div>
            </div>
            <div id="overlay-root"></div>
        `;
        lastView = 'dashboard';
        lastTab = null; // Force content update
    }

    // Update Aurora Layer
    document.getElementById('aurora-root').innerHTML = `
        <div class="aurora-bg">
            <div class="aurora-blob blob-1"></div>
            <div class="aurora-blob blob-2"></div>
        </div>
    `;

    // Update Sidebar Position & Content
    const sidebarRoot = document.getElementById('sidebar-root');
    sidebarRoot.innerHTML = renderSidebar();

    const wrapper = document.getElementById('main-wrapper-root');
    wrapper.style.marginLeft = '0';
    wrapper.style.transition = 'none';

    // Update TopNav (Only if changed or needed)
    document.getElementById('topnav-root').innerHTML = renderTopNav();

    // UPDATE CONTENT AREA (Re-render if tab changed OR viewport changed)
    const contentRoot = document.getElementById('content-root');
    const tabChanged = lastTab !== activeTab || lastIsDesktop !== isDesktop;
    const shouldHotSwap = (activeTab === 'transactions' || activeTab === 'admin');

    if (contentRoot && (tabChanged || shouldHotSwap)) {
        // Only safely destroy charts if the tab genuinely changed
        if (tabChanged) {
            if (window.overviewCharts) {
                Object.values(window.overviewCharts).forEach(chart => chart && typeof chart.destroy === 'function' && chart.destroy());
                window.overviewCharts = {};
            }
            if (window.insightsChart && typeof window.insightsChart.destroy === 'function') {
                window.insightsChart.destroy();
                window.insightsChart = null;
            }
        }

        const activeElementId = document.activeElement ? document.activeElement.id : null;

        contentRoot.innerHTML = `
            <div class="fade-in-up">
                ${activeTab === 'dashboard' ? renderOverview() : ''}
                ${activeTab === 'transactions' ? renderLedger() : ''}
                ${activeTab === 'admin' ? renderGovernance() : ''}
                ${activeTab === 'insights' ? renderInsights() : ''}
            </div>
        `;

        // Restore focus for continuous typing (Search bar etc.)
        if (activeElementId) {
            const el = document.getElementById(activeElementId);
            if (el) {
                el.focus();
                try { if (el.value) el.setSelectionRange(el.value.length, el.value.length); } catch (e) { }
            }
        }

        // Post-render initializers (Deferred to ensure DOM is painted)
        if (tabChanged || lastTheme !== theme) {
            lastTab = activeTab;
            lastTheme = theme;
            requestAnimationFrame(() => scheduleChartInit(isDesktop, activeTab));
        }
        lastIsDesktop = isDesktop;
    }

    // Always update charts on state changes (for auto-refresh) - only if content is already rendered
    if (contentRoot && lastView === 'dashboard' && !(lastTab !== activeTab || lastIsDesktop !== isDesktop)) {
        requestAnimationFrame(() => scheduleChartInit(isDesktop, activeTab));
    }

    // Update Overlay Layer (Commands/Toasts)
    document.getElementById('overlay-root').innerHTML = `
        ${isCmdOpen ? renderCommandPalette() : ''}
        ${toast ? renderToast(toast) : ''}
        ${renderDeleteConfirm()}
    `;

    if (window.lucide) window.lucide.createIcons();
};

// --- GLOBAL TELEMETRY HANDLERS ---
window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        uiStore.dispatch('TOGGLE_CMD');
    }
    if (e.key === 'Escape') {
        if (uiStore.state.isCmdOpen) uiStore.dispatch('TOGGLE_CMD');
        if (window.ledgerState && window.ledgerState.confirmDeleteId !== null) {
            window.ledgerState.confirmDeleteId = null;
            uiStore.notify();
        }
    }
});


const renderToast = (toast) => `
    <div style="position: fixed; bottom: 2rem; right: 2rem; z-index: 2000" class="fade-in-up">
        <div class="glass-card" style="padding: 1rem 1.75rem; border-left: 4px solid var(--${toast.type || 'accent-primary'}); background: var(--bg-card); display: flex; align-items: center; gap: 1rem">
            <i data-lucide="${toast.type === 'danger' ? 'alert-circle' : 'info'}" style="color: var(--${toast.type || 'accent-primary'})"></i>
            <div><h4 style="margin: 0; font-size: 1rem">${toast.title}</h4><p class="section-copy" style="margin: 0; font-size: 0.85rem; opacity: 0.7">${toast.message}</p></div>
        </div>
    </div>
`;
