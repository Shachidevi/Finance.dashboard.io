// --- MAIN BOOTSTRAP (Converted from main.jsx) ---
import { renderApp } from './App.js';
import { store } from './useFinanceData.js';
import { uiStore } from './useDashboardLogic.js';

// Expose stores to window for inline HTML event handlers
window.store = store;
window.uiStore = uiStore;

// Ensure initial state is fully computed before first render
store.updateComputed();
store.notify();

// Initial Render
renderApp();

// Subscribe to state changes
store.subscribe(() => {
    // Re-render when data state changes
    renderApp();
});

uiStore.subscribe(() => {
    // Re-render when UI state (tabs, modals, sidebars) changes
    renderApp();
});

// AUTO-REFRESH: Update dashboard every 30 seconds
setInterval(() => {
    store.updateComputed();
    store.notify();
}, 30000); // 30 seconds
