// --- TOPNAV RENDERER (Converted from TopNav.jsx) ---
import { store } from './useFinanceData.js';
import { uiStore } from './useDashboardLogic.js';

const formatLastUpdated = (isoTime) => {
    try {
        const date = new Date(isoTime);
        const now = new Date();
        const diffSeconds = Math.floor((now - date) / 1000);
        
        if (diffSeconds < 60) return 'just now';
        if (diffSeconds < 120) return '1 min ago';
        if (diffSeconds < 3600) return `${Math.floor(diffSeconds / 60)} min ago`;
        return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
        return 'now';
    }
};

export const renderTopNav = () => {
    const { role, theme, lastUpdated } = store.state;
    const { isDesktop } = uiStore.state;

    // Greeting Logic
    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

    return `
        <header class="top-nav" style="border-bottom: 1px solid var(--border-color); background: var(--bg-secondary); backdrop-filter: blur(12px); padding: 0.85rem 1.25rem; display: flex; align-items: center; justify-content: space-between; border-radius: 0">
            <div style="display: flex; align-items: center; gap: 1rem; flex: 1; min-width: 0">
                ${!isDesktop ? `
                    <button onclick="uiStore.dispatch('TOGGLE_SIDEBAR')" class="mobile-only glass-card" style="padding: 0.5rem; border-radius: 12px; display: flex; align-items: center; justify-content: center; flex-shrink: 0">
                        <i data-lucide="menu" style="width: 20px"></i>
                    </button>
                ` : ''}
                <div style="display: flex; flexDirection: column; min-width: 0">
                    <h2 style="font-size: 1.1rem; font-weight: 700; letter-spacing: -0.02em; color: var(--text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin: 0">${greeting}, ${role === 'Admin' ? 'S. Sachidanandam' : 'Guest Analyst'}.</h2>
                    <div style="display: flex; align-items: center; gap: 0.4rem; margin-top: 0.1rem">
                        <i data-lucide="shield-check" style="width: 14px; color: var(--success)"></i>
                        <span class="${isDesktop ? '' : 'hidden'}" style="font-size: 0.85rem; color: var(--text-secondary)">
                            Enterprise Session Profile: <strong style="color: var(--text-primary)">${role}</strong>
                        </span>
                    </div>
                </div>
            </div>

            <div style="display: flex; align-items: center; gap: 0.75rem">
                <!-- Last Updated Indicator -->
                <div class="glass-card" style="padding: 0.5rem 0.85rem; border-radius: 2rem; display: flex; align-items: center; gap: 0.4rem; color: var(--text-secondary)">
                    <i data-lucide="refresh-cw" style="width: 14px; animation: spin 2s linear infinite"></i>
                    <span style="font-size: 0.8rem; font-weight: 500">Updated ${formatLastUpdated(lastUpdated)}</span>
                </div>

                <!-- Command Trigger -->
                <button 
                    onclick="uiStore.dispatch('TOGGLE_CMD')" 
                    class="glass-card ${isDesktop ? '' : 'hidden'}" 
                    style="padding: 0.5rem 1rem; border-radius: 2rem; display: flex; align-items: center; gap: 0.5rem; color: var(--text-secondary)"
                >
                    <i data-lucide="command" style="width: 16px"></i>
                    <span style="font-size: 0.85rem; font-weight: 500">Quick Actions</span>
                    <kbd style="font-size: 0.7rem; padding: 0.15rem 0.3rem; background: var(--bg-primary); border: 1px solid var(--border-color); border-radius: 4px; margin-left: 0.5rem">Ctrl K</kbd>
                </button>

                <!-- Theme Toggle -->
                <button 
                    onclick="store.dispatch('TOGGLE_THEME')" 
                    class="glass-card" 
                    style="padding: 0.55rem; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--text-primary)"
                    title="Toggle Theme"
                >
                    <i data-lucide="${theme === 'light' ? 'moon' : 'sun'}" style="width: 18px"></i>
                </button>

                <!-- Logout -->
                <button 
                    onclick="uiStore.dispatch('SET_VIEW', 'landing')" 
                    class="glass-card" 
                    style="padding: 0.55rem; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--danger)"
                    title="Logout"
                >
                    <i data-lucide="log-out" style="width: 18px"></i>
                </button>
            </div>
        </header>
    `;
};
