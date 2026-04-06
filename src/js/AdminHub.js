// --- ADMIN HUB RENDERER (CSS-Synchronized Duplicate Check) ---
import { store } from './useFinanceData.js';
import { uiStore } from './useDashboardLogic.js';

const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

// Local State for Admin Hub
window.adminState = {
    editingCategory: null,
    tempBudget: '',
    isModalOpen: false,
    isLogModalOpen: false,
    search: '',
    logSearch: ''
};

export const renderGovernance = () => {
    const { budgets, auditLog } = store.state;
    const { editingCategory, tempBudget, isModalOpen, isLogModalOpen, search, logSearch } = window.adminState;

    const storageUsage = JSON.stringify(localStorage).length;
    const storageLimit = 5 * 1024 * 1024; // 5MB approx
    const usagePct = (storageUsage / storageLimit) * 100;

    const filteredBudgets = Object.entries(budgets).filter(([cat]) => cat.toLowerCase().includes(search.toLowerCase()));
    const filteredLogs = auditLog.filter(log => log.detail.toLowerCase().includes(logSearch.toLowerCase()) || log.action.toLowerCase().includes(logSearch.toLowerCase()));

    return `
        <div style="display: flex; flex-direction: column; gap: 1.5rem">
            
            <!-- Budget Modal Overlay -->
            ${isModalOpen ? `
                <div class="modal-overlay fade-in" style="position: fixed; inset: 0; background: rgba(0,0,0,0.6); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; z-index: 100000; padding: 1.5rem">
                    <div class="glass-card" style="max-width: 600px; width: 100%; padding: 2rem; background: var(--bg-elevated); border: 1px solid var(--border-strong)">
                        <div class="section-heading-row" style="margin-bottom: 1.5rem">
                            <div><span class="eyebrow">Enterprise Governance</span><h2 style="font-weight: 900">Global Budget Thresholds</h2></div>
                            <button class="icon-action" onclick="window.updateAdmin('isModalOpen', false)"><i data-lucide="x" style="width: 20px"></i></button>
                        </div>
                        <div class="input-group" style="margin: 1.5rem 0; position: relative">
                            <i data-lucide="search" style="position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); width: 16px; color: var(--text-tertiary)"></i>
                            <input type="text" placeholder="Search categories..." class="input-field" value="${search}" oninput="window.updateAdmin('search', this.value)" style="padding-left: 2.75rem" />
                        </div>
                        <div style="max-height: 400px; overflow-y: auto; padding-right: 0.5rem">
                            ${filteredBudgets.map(([category, amount]) => `
                                <div style="display: flex; align-items: center; justify-content: space-between; padding: 1rem; border-bottom: 1px solid var(--border-color)">
                                    <span style="font-weight: 600">${category}</span>
                                    ${editingCategory === category ? `
                                        <div style="display: flex; gap: 0.5rem">
                                            <input type="number" class="input-field" value="${tempBudget}" oninput="window.adminState.tempBudget = this.value" style="width: 100px; padding: 0.4rem" />
                                            <button class="icon-action success-action" onclick="window.saveAdminBudget()"><i data-lucide="check" style="width: 14px; color: var(--success)"></i></button>
                                            <button class="icon-action neutral-action" onclick="window.cancelAdminEdit()"><i data-lucide="x" style="width: 14px"></i></button>
                                        </div>
                                    ` : `
                                        <div style="display: flex; align-items: center; gap: 1rem">
                                            <span class="mono" style="font-weight: 700">${formatCurrency(amount)}</span>
                                            <button class="mini-label" style="cursor: pointer; background: var(--accent-glow); color: var(--accent-primary); border: none; padding: 0.2rem 0.6rem" onclick="window.startAdminEdit('${category.replace(/'/g, "\\'")}'  , ${amount})">EDIT</button>
                                        </div>
                                    `}
                                </div>
                            `).join('')}
                        </div>
                        <button class="btn-primary" onclick="window.updateAdmin('isModalOpen', false)" style="width: 100%; marginTop: 2rem; border-radius: 12px">Close Governance Console</button>
                    </div>
                </div>
            ` : ''}

            <!-- Security Logs Modal -->
            ${isLogModalOpen ? `
                <div class="modal-overlay fade-in" style="position: fixed; inset: 0; background: rgba(0,0,0,0.6); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; z-index: 100000; padding: 1.5rem">
                    <div class="glass-card" style="max-width: 800px; width: 100%; padding: 2rem; background: var(--bg-elevated); border: 1px solid var(--border-strong)">
                        <div class="section-heading-row" style="margin-bottom: 1.5rem">
                            <div><span class="eyebrow">Forensic Audit</span><h2 style="font-weight: 900">System Event Trace</h2></div>
                            <button class="icon-action" onclick="window.updateAdmin('isLogModalOpen', false)"><i data-lucide="x" style="width: 20px"></i></button>
                        </div>
                        <div class="input-group" style="margin: 1.5rem 0; position: relative">
                            <i data-lucide="search" style="position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); width: 16px; color: var(--text-tertiary)"></i>
                            <input type="text" placeholder="Search logs (e.g., 'Deleted', 'Budget')..." class="input-field" value="${logSearch}" oninput="window.updateAdmin('logSearch', this.value)" style="padding-left: 2.75rem" />
                        </div>
                        <div style="max-height: 500px; overflow-y: auto; padding-right: 0.5rem">
                            ${[...filteredLogs].reverse().map(log => `
                                <div style="padding: 1rem; border-bottom: 1px solid var(--border-color); display: flex; gap: 1.5rem; align-items: flex-start">
                                    <div style="width: 40px; height: 40px; border-radius: 10px; flex-shrink: 0; background: ${log.action === 'DELETE' || log.action === 'PURGE' ? 'var(--danger-bg)' : 'var(--accent-soft)'}; display: flex; align-items: center; justify-content: center; color: ${log.action === 'DELETE' || log.action === 'PURGE' ? 'var(--danger)' : 'var(--accent-primary)'}">
                                        <i data-lucide="${log.action === 'CREATE' ? 'credit-card' : log.action === 'UPDATE' ? 'search' : log.action === 'DELETE' ? 'trash-2' : log.action === 'BUDGET_CHANGE' ? 'target' : log.action === 'RESET' ? 'refresh-ccw' : log.action === 'AUTH_CHANGE' ? 'shield' : log.action === 'PURGE' ? 'trash-2' : 'hard-drive'}" style="width: 18px"></i>
                                    </div>
                                    <div style="flex: 1">
                                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.4rem">
                                            <span class="badge" style="font-size: 0.7rem">${log.action}</span>
                                            <span style="font-size: 0.8rem; color: var(--text-tertiary)">${new Date(log.timestamp).toLocaleString()}</span>
                                        </div>
                                        <p style="font-size: 1rem; font-weight: 500; color: var(--text-primary)">${log.detail}</p>
                                        <p style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.4rem; font-family: monospace">TRACER_ID: ${log.id}</p>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                        <button class="btn-primary" onclick="window.updateAdmin('isLogModalOpen', false)" style="width: 100%; margin-top: 2rem; border-radius: 12px; background: var(--accent-secondary)">Acknowledge Audit Trail</button>
                    </div>
                </div>
            ` : ''}

            <section class="hero-panel glass-card" style="background: linear-gradient(135deg, rgba(79, 70, 229, 0.1), rgba(124, 58, 237, 0.05)); border: 1px solid var(--border-color)">
                <div>
                    <span class="eyebrow" style="color: var(--accent-primary)">Administrative Control Center</span>
                    <h1 style="margin-top: 0.7rem; margin-bottom: 0.8rem; font-size: 2.2rem; font-weight: 900">Infrastructure & System Governance.</h1>
                    <p class="section-copy" style="max-width: 44rem">Proprietary dashboard tools for controlling global budget thresholds, monitoring system-wide event logs, and managing local database state.</p>
                </div>
                <div class="hero-score glass-card" style="background: var(--accent-soft); border: 1px solid var(--accent-primary)">
                    <div style="display: flex; justify-content: space-between; align-items: baseline">
                        <div>
                            <p class="mini-label" style="color: var(--accent-primary)">System Vitality</p>
                            <strong class="score-value" style="color: var(--accent-primary); font-size: 2rem">99.9<span style="font-size: 1.2rem">%</span></strong>
                        </div>
                        <i data-lucide="shield" style="width: 20px; color: var(--accent-primary)"></i>
                    </div>
                    <div class="score-track" style="background: rgba(15, 118, 110, 0.1); margin-top: 0.75rem"><div class="score-fill" style="width: 99.9%; background: var(--accent-primary)"></div></div>
                    <p class="section-copy" style="font-size: 0.85rem; color: var(--accent-primary); opacity: 0.8; margin-top: 0.75rem; font-weight: 600">State is nominal. ${auditLog.length} security events recorded in buffer.</p>
                </div>
            </section>

            <div class="chart-grid chart-grid-wide">
                <section class="glass-card">
                    <div class="section-heading-row" style="margin-bottom: 1.5rem">
                        <div><span class="eyebrow">Governance</span><h3>Budget Thresholds</h3></div>
                        <button class="icon-action" onclick="window.updateAdmin('isModalOpen', true)"><i data-lucide="target" style="width: 18px; color: var(--accent-primary)"></i></button>
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 0.75rem">
                        ${Object.entries(budgets).slice(0, 5).map(([cat, val]) => `
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.85rem 1rem; background: var(--bg-primary); border-radius: 12px; border: 1px solid var(--border-color)">
                                <div style="display: flex; align-items: center; gap: 0.75rem">
                                    <div style="width: 8px; height: 8px; border-radius: 50%; background: var(--accent-primary)"></div>
                                    <span style="font-weight: 700; font-size: 0.9rem">${cat}</span>
                                </div>
                                <div style="display: flex; gap: 1rem; align-items: center">
                                    <span class="mono" style="font-weight: 800; font-size: 0.95rem">${formatCurrency(val)}</span>
                                    <button class="mini-label" style="padding: 0.2rem 0.6rem; opacity: 0.6; cursor: pointer" onclick="window.startAdminEdit('${cat}', ${val})">UPDATE</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </section>

                <section class="glass-card" style="display: flex; flex-direction: column">
                    <div class="section-heading-row" style="margin-bottom: 1.5rem">
                        <div><span class="eyebrow">Security</span><h3>System Event Logs</h3></div>
                        <button class="icon-action" onclick="window.updateAdmin('isLogModalOpen', true)"><i data-lucide="history" style="width: 18px; color: var(--accent-secondary)"></i></button>
                    </div>
                    <div style="flex: 1; overflow-y: auto; max-height: 400px">
                        ${auditLog.slice(-10).reverse().map(log => `
                            <div style="padding: 0.85rem 1rem; border-bottom: 1px solid var(--border-color); display: flex; gap: 1rem">
                                <div style="width: 32px; height: 32px; border-radius: 8px; flex-shrink: 0; background: ${log.action === 'DELETE' ? 'var(--danger-bg)' : 'var(--accent-soft)'}; display: flex; align-items: center; justify-content: center; color: ${log.action === 'DELETE' ? 'var(--danger)' : 'var(--accent-primary)'}">
                                    <i data-lucide="${log.action === 'CREATE' ? 'credit-card' : 'search'}" style="width: 14px"></i>
                                </div>
                                <div style="flex: 1">
                                    <div style="display: flex; justify-content: space-between; align-items: center">
                                        <span class="badge" style="font-size: 0.65rem">${log.action}</span>
                                        <span style="font-size: 0.75rem; color: var(--text-tertiary)">${new Date(log.timestamp).toLocaleTimeString()}</span>
                                    </div>
                                    <p style="font-size: 0.85rem; margin-top: 0.25rem; font-weight: 600">${log.detail}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <div style="padding: 1.25rem; border-top: 1px solid var(--border-color); display: flex; justify-content: space-around; margin-top: auto">
                         <div style="text-align: center"><p class="mini-label">Creates</p><div style="font-weight: 900; color: var(--accent-primary); font-size: 1.5rem">${auditLog.filter(l => l.action === 'CREATE').length}</div></div>
                         <div style="text-align: center"><p class="mini-label">Updates</p><div style="font-weight: 900; color: var(--accent-secondary); font-size: 1.5rem">${auditLog.filter(l => l.action === 'UPDATE' || l.action === 'BUDGET_CHANGE').length}</div></div>
                         <div style="text-align: center"><p class="mini-label">Security</p><div style="font-weight: 900; color: var(--danger); font-size: 1.5rem">${auditLog.filter(l => l.action === 'DELETE' || l.action === 'PURGE').length}</div></div>
                    </div>
                </section>
            </div>

            <section class="glass-card">
                <div class="section-heading-row" style="margin-bottom: 2rem"><div><span class="eyebrow">Database</span><h3>Storage & Integrity Management</h3></div></div>
                <div class="chart-grid chart-grid-wide" style="gap: 2rem">
                    <div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem"><span style="font-size: 0.85rem; font-weight: 700">Storage Efficiency</span><span style="font-size: 0.85rem; color: var(--text-tertiary)">${(storageUsage/1024).toFixed(1)} KB / 5 MB</span></div>
                        <div class="score-track" style="height: 10px; border-radius: 5px"><div style="width: ${Math.max(usagePct, 2)}%; height: 100%; background: ${usagePct > 80 ? 'var(--danger)' : 'var(--accent-primary)'}; border-radius: 5px"></div></div>
                        <p class="section-copy" style="margin-top: 1rem; font-size: 0.85rem">System persistence is nominal. All forensic tracers are currently stored in the encrypted local ledger.</p>
                    </div>
                    <div style="display: flex; gap: 1rem; align-items: center; justify-content: flex-end">
                        <button class="glass-card toolbar-button" style="background: var(--bg-primary); padding: 0.75rem 1.25rem" onclick="store.dispatch('RESET_DEMO')"><i data-lucide="refresh-ccw" style="width: 16px; margin-right: 8px"></i> Hydrate Demo Data</button>
                        <button style="background: var(--danger-bg); color: var(--danger); border: none; padding: 0.75rem 1.25rem; border-radius: 12px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 0.5rem" onclick="if(confirm('Purge all data?')) store.dispatch('PURGE_DATA')"><i data-lucide="trash-2" style="width: 16px"></i> Factory Reset</button>
                    </div>
                </div>
            </section>
        </div>
    `;
};

// --- GLOBAL TELEMETRY HANDLERS ---
window.updateAdmin = (key, val) => {
    window.adminState[key] = val;
    uiStore.dispatch('REFRESH_UI');
};

window.startAdminEdit = (cat, val) => {
    window.adminState.editingCategory = cat;
    window.adminState.tempBudget = val;
    window.adminState.isModalOpen = true;
    uiStore.dispatch('REFRESH_UI');
};

window.saveAdminBudget = () => {
    const { editingCategory, tempBudget } = window.adminState;
    if (editingCategory && tempBudget) {
        store.dispatch('UPDATE_BUDGET', { category: editingCategory, amount: Number(tempBudget) });
        uiStore.dispatch('SHOW_TOAST', {
            type: 'success',
            title: 'Budget Updated',
            message: `${editingCategory} threshold updated to ${formatCurrency(Number(tempBudget))}`
        });
        window.adminState.editingCategory = null;
        window.adminState.tempBudget = '';
        uiStore.dispatch('REFRESH_UI');
    }
};

window.cancelAdminEdit = () => {
    window.adminState.editingCategory = null;
    window.adminState.tempBudget = '';
    uiStore.dispatch('REFRESH_UI');
};
