// --- COMMAND PALETTE LOGIC (Converted from User Fix) ---
import { store } from './useFinanceData.js';
import { uiStore } from './useDashboardLogic.js';

let cmdQuery = '';
window.updateCmdQuery = (val) => { cmdQuery = val; uiStore.notify(); };

window.handleCmdAction = (tab) => {
    uiStore.dispatch('SET_TAB', tab);
    uiStore.dispatch('TOGGLE_CMD');
    cmdQuery = '';
};

export const renderCommandPalette = () => {
    const { role, theme } = store.state;
    const { isCmdOpen } = uiStore.state;

    if (!isCmdOpen) return '';

    const commands = [
        { name: 'Go to Overview', icon: 'layout-dashboard', action: () => window.handleCmdAction('dashboard') },
        { name: 'View Ledger / Transactions', icon: 'wallet', action: () => window.handleCmdAction('transactions') },
        { name: 'Analyze Insights', icon: 'line-chart', action: () => window.handleCmdAction('insights') },
        { name: `Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`, icon: theme === 'light' ? 'moon' : 'sun', action: () => { store.dispatch('TOGGLE_THEME'); uiStore.dispatch('TOGGLE_CMD'); } },
        ...(role === 'Admin' ? [
            { name: 'Create New Entry', icon: 'plus', action: () => { uiStore.dispatch('TRIGGER_ADD'); uiStore.dispatch('TOGGLE_CMD'); } },
            { name: 'Manage System (Admin Hub)', icon: 'shield-check', action: () => window.handleCmdAction('admin') },
            { name: 'Hydrate Demo Data', icon: 'refresh-ccw', action: () => { store.dispatch('RESET_DEMO'); uiStore.dispatch('TOGGLE_CMD'); } },
            { name: 'Factory Reset All Data', icon: 'trash-2', action: () => { if(confirm('Purge All?')) { store.dispatch('PURGE_DATA'); uiStore.dispatch('TOGGLE_CMD'); } } },
        ] : []),
    ];

    const filtered = commands.filter(c => c.name.toLowerCase().includes(cmdQuery.toLowerCase()));

    return `
        <div id="cmd-overlay" class="cmd-overlay" onclick="uiStore.dispatch('TOGGLE_CMD')" style="position: fixed; inset: 0; background: rgba(0,0,0,0.6); backdrop-filter: blur(8px); display: flex; align-items: flex-start; justify-content: center; padding-top: 15vh; z-index: 100000">
            <div class="glass-card fade-in-up" onclick="event.stopPropagation()" style="width: 90%; max-width: 500px; padding: 0; overflow: hidden; background: var(--bg-card); border: 1px solid var(--border-color); box-shadow: 0 40px 100px -30px rgba(0,0,0,0.5); border-radius: 1.5rem">
                <!-- Header with Input -->
                <div style="padding: 1.25rem; border-bottom: 1px solid var(--border-color); display: flex; align-items: center; gap: 1rem; background: var(--bg-secondary)">
                    <i data-lucide="search" style="color: var(--text-tertiary); width: 20px; height: 20px"></i>
                    <input id="cmdSearch" type="text" placeholder="Search commands..." autocomplete="off" oninput="window.updateCmdQuery(this.value)" value="${cmdQuery}" style="border: none; background: transparent; outline: none; color: var(--text-primary); width: 100%; font-size: 1.15rem; font-family: 'Space Grotesk', sans-serif; font-weight: 500" />
                    <kbd style="font-size: 0.75rem; padding: 0.35rem 0.6rem; background: var(--bg-primary); border-radius: 6px; color: var(--text-secondary); border: 1px solid var(--border-color); font-weight: 800; opacity: 0.8">ESC</kbd>
                </div>
                
                <!-- Results List -->
                <div style="max-height: 420px; overflow-y: auto; padding: 0.5rem">
                    ${filtered.length > 0 ? filtered.map((cmd, i) => `
                        <button class="cmd-button" onclick="const a = (${cmd.action.toString()}); a();" style="width: 100%; text-align: left; padding: 1.15rem 1.25rem; display: flex; align-items: center; gap: 1.25rem; border: none; border-radius: 1rem; background: transparent; cursor: pointer; color: var(--text-primary); transition: all 0.2s" onmouseover="this.style.background='var(--bg-primary)'; this.style.transform='translateX(4px)'" onmouseout="this.style.background='transparent'; this.style.transform='translateX(0)'">
                            <div style="background: var(--bg-secondary); padding: 0.6rem; border-radius: 10px; color: var(--accent-primary); border: 1px solid var(--border-color)">
                                <i data-lucide="${cmd.icon}" style="width: 20px; height: 20px"></i>
                            </div>
                            <span style="flex: 1; font-weight: 700; font-size: 1.05rem">${cmd.name}</span>
                            <i data-lucide="chevron-right" style="color: var(--text-tertiary); width: 18px; height: 18px; opacity: 0.4"></i>
                        </button>
                    `).join('') : `
                        <div style="padding: 3.5rem 2rem; text-align: center; color: var(--text-tertiary)">
                            <i data-lucide="slash" style="width: 32px; height: 32px; margin-bottom: 1rem; opacity: 0.4"></i>
                            <p style="font-weight: 600; font-size: 0.95rem">No telemetry command found for "${cmdQuery}"</p>
                        </div>
                    `}
                </div>

                <!-- Footer (Optional but professional) -->
                <div style="padding: 0.8rem 1.25rem; background: var(--bg-secondary); border-top: 1px solid var(--border-color); display: flex; gap: 1.25rem">
                    <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.65rem; color: var(--text-tertiary); font-weight: 800; letter-spacing: 0.05em">
                        <kbd style="border: 1px solid var(--border-color); background: var(--bg-primary); padding: 2px 4px; border-radius: 4px"><i data-lucide="arrow-up-down" style="width: 10px; display: inline; vertical-align: middle"></i></kbd> TO NAVIGATE
                    </div>
                    <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.65rem; color: var(--text-tertiary); font-weight: 800; letter-spacing: 0.05em">
                        <kbd style="border: 1px solid var(--border-color); background: var(--bg-primary); padding: 2px 4px; border-radius: 4px">ENTER</kbd> TO EXECUTE
                    </div>
                </div>
            </div>
        </div>
    `;
};
