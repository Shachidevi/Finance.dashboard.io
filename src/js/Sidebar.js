// --- SIDEBAR RENDERER (Converted from Sidebar.jsx) ---
import { store } from './useFinanceData.js';
import { uiStore } from './useDashboardLogic.js';

export const renderSidebar = () => {
    const { role } = store.state;
    const { activeTab, isSidebarOpen, isDesktop } = uiStore.state;

    const navItems = [
        { id: 'dashboard', label: 'Overview', icon: 'layout-dashboard' },
        { id: 'transactions', label: 'Transactions', icon: 'arrow-right-left' },
        { id: 'insights', label: 'Insights', icon: 'sparkles' },
        ...(role === 'Admin' ? [{ id: 'admin', label: 'Admin Hub', icon: 'shield-check' }] : []),
    ];

    return `
        <!-- Mobile Drawer Overlay -->
        <div class="sidebar-mobile-overlay ${!isDesktop && isSidebarOpen ? 'active' : ''}" onclick="uiStore.dispatch('SET_SIDEBAR', false)" style="z-index: 999"></div>

        <div class="sidebar ${(isSidebarOpen || isDesktop) ? 'open' : ''}" style="display: flex; flex-direction: column; height: 100vh; ${isDesktop ? 'position: sticky;' : `position: fixed; left: ${isSidebarOpen ? '0' : '-280px'};`} top: 0; width: 280px; z-index: 1000; transition: left 0.3s ease">
            
            <!-- Mobile Close Button -->
            ${!isDesktop ? `
                <button 
                  onclick="uiStore.dispatch('SET_SIDEBAR', false)"
                  class="mobile-only glass-card"
                  style="position: absolute; top: 1.5rem; right: 1.25rem; padding: 0.4rem; border-radius: 10px"
                >
                  <i data-lucide="x" style="width: 18px"></i>
                </button>
            ` : ''}

            <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 3rem">
                <div style="background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary)); color: #fff; padding: 0.66rem; border-radius: 12px; box-shadow: 0 4px 12px var(--accent-glow)">
                    <i data-lucide="command" style="width: 22px"></i>
                </div>
                <div>
                    <span style="font-size: 1.5rem; font-weight: 800; letter-spacing: -0.03em; color: var(--text-primary)">LedgerFlow<span style="color: var(--accent-primary)">.</span></span>
                </div>
            </div>
            
            <nav style="display: flex; flex-direction: column; gap: 0.5rem; flex: 1">
                ${navItems.map((item, index) => {
                    const isActive = activeTab === item.id;
                    return `
                        <button
                            onclick="uiStore.dispatch('SET_TAB', '${item.id}')"
                            class="stagger-${index + 1}"
                            style="display: flex; align-items: center; gap: 1rem; padding: 1rem 1.25rem; border-radius: 14px; background: ${isActive ? 'var(--bg-primary)' : 'transparent'}; color: ${isActive ? 'var(--accent-primary)' : 'var(--text-secondary)'}; font-weight: ${isActive ? '700' : '500'}; width: 100%; text-align: left; border: ${isActive ? '1px solid var(--border-color)' : '1px solid transparent'}; box-shadow: ${isActive ? 'var(--shadow-float)' : 'none'}; transition: all 0.25s"
                        >
                            <i data-lucide="${item.icon}" style="width: 20px; filter: ${isActive ? 'drop-shadow(0 0 8px var(--accent-glow))' : 'none'}"></i>
                            <span class="nav-text" style="font-size: 0.95rem">${item.label}</span>
                        </button>
                    `;
                }).join('')}
            </nav>

            <!-- RBAC Bottom Controls -->
            <div class="glass-card" style="padding: 1.25rem; background: linear-gradient(to bottom right, var(--bg-card), var(--accent-glow)); margin-top: auto">
                <div style="text-align: center">
                    <h4 style="font-size: 0.9rem; font-weight: 700; color: var(--text-primary)">${role} Profile</h4>
                    <p style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 0.25rem; margin-bottom: ${role === 'Admin' ? '1rem' : '0'}">
                        ${role === 'Admin' ? 'Can add, edit, export, and purge demo data.' : 'Can explore the dashboard in read-only mode.'}
                    </p>
                    ${role === 'Admin' ? `
                        <button 
                            onclick="uiStore.dispatch('SET_TAB', 'admin')"
                            style="width: 100%; padding: 0.65rem; background: var(--accent-primary); color: #fff; border-radius: 10px; font-size: 0.8rem; font-weight: 700; border: none; cursor: pointer"
                        >
                            System Management
                        </button>
                    ` : ''}
                </div>
            </div>
        </div>

        <!-- Mobile Bottom Nav -->
        ${!isDesktop ? `
            <div class="mobile-nav-bottom">
                ${navItems.map(item => {
                    const isActive = activeTab === item.id;
                    return `
                        <button 
                            class="mobile-nav-btn ${isActive ? 'active' : ''}"
                            onclick="uiStore.dispatch('SET_TAB', '${item.id}')"
                        >
                            <div style="position: relative">
                                <i data-lucide="${item.icon}" style="width: 22px; filter: ${isActive ? 'drop-shadow(0 0 4px var(--accent-glow))' : 'none'}; transition: 0.2s"></i>
                                ${isActive ? `<div style="position: absolute; bottom: -4px; left: 50%; transform: translateX(-50%); width: 4px; height: 4px; borderRadius: 50%; background: var(--accent-primary)"></div>` : ''}
                            </div>
                            ${item.label.split(' ')[0]}
                        </button>
                    `;
                }).join('')}
            </div>
        ` : ''}
    `;
};
