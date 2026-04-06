// --- LOGIN RENDERER (Final Duplicate-Check Port) ---
import { uiStore } from './useDashboardLogic.js';
import { store } from './useFinanceData.js';

window.handleAuth = (event) => {
    event.preventDefault();
    const username = event.target.username.value;
    const password = event.target.password.value;
    const errorDiv = document.getElementById('login-error');
    
    const credentials = [
        { user: "admin", pass: "admin123", role: 'Admin' },
        { user: "viewer1", pass: "viewer123", role: 'Viewer' },
        { user: "viewer2", pass: "viewer123", role: 'Viewer' }
    ];

    const match = credentials.find(c => c.user === username && c.pass === password);

    if (match) {
        localStorage.setItem('finance_role', match.role);
        store.dispatch('SET_ROLE', match.role);
        uiStore.dispatch('SET_VIEW', 'dashboard');
    } else {
        if (errorDiv) {
            errorDiv.style.display = 'block';
            errorDiv.innerText = 'Invalid credentials. Access denied.';
        }
    }
};

export const renderLogin = () => {
    return `
        <div style="min-height: 100vh; width: 100vw; display: flex; align-items: center; justify-content: center; background: var(--bg-primary); position: relative; overflow: hidden">
            <!-- AURORA BACKGROUND -->
            <div class="aurora-bg">
                <div class="aurora-blob blob-1" style="background: rgba(79, 70, 229, 0.15)"></div>
                <div class="aurora-blob blob-2" style="background: rgba(124, 58, 237, 0.15)"></div>
            </div>

            <div class="glass-card fade-in-up" style="width: min(420px, 90%); padding: 3.5rem 2.5rem; text-align: center; border-radius: 2rem; position: relative; z-index: 10">
                <div style="margin-bottom: 2.5rem">
                    <div style="width: 4rem; height: 4rem; background: var(--accent-soft); borderRadius: 1.2rem; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem; color: var(--accent-primary)">
                        <i data-lucide="lock" style="width: 32px; height: 32px"></i>
                    </div>
                    <h1 style="font-size: 2.2rem; font-weight: 800; letter-spacing: -0.04em; color: var(--text-primary); margin-bottom: 0.5rem; line-height: 1">LedgerFlow<span style="color: var(--accent-primary)">.</span></h1>
                    <p style="color: var(--text-secondary); font-size: 0.95rem">Enter credentials for admin or viewer access.</p>
                </div>

                <form onsubmit="window.handleAuth(event)" style="display: flex; flex-direction: column; gap: 1.25rem">
                    <div id="login-error" style="display: none; background: #fee2e2; color: #dc2626; padding: 0.8rem; border-radius: 1rem; fontSize: 0.85rem; font-weight: 600"></div>
                    
                    <div style="position: relative">
                        <i data-lucide="user-check" style="position: absolute; left: 1.1rem; top: 50%; transform: translateY(-50%); color: var(--text-tertiary); width: 18px"></i>
                        <input name="username" type="text" placeholder="Username" autocomplete="username" required class="input-field" style="padding-left: 3rem" />
                    </div>

                    <div style="position: relative">
                        <i data-lucide="key-round" style="position: absolute; left: 1.1rem; top: 50%; transform: translateY(-50%); color: var(--text-tertiary); width: 18px"></i>
                        <input name="password" type="password" placeholder="Password" autocomplete="current-password" required class="input-field" style="padding-left: 3rem" />
                    </div>

                    <button type="submit" class="btn-primary" style="width: 100%; padding: 1.1rem; margin-top: 0.5rem; font-size: 1rem; border-radius: 12px; display: flex; align-items: center; justify-content: center; gap: 0.75rem">
                        Authenticate Access
                    </button>
                    
                    <div style="margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid var(--border-color); display: flex; justify-content: center; gap: 1.5rem">
                        <div style="color: var(--text-tertiary); font-size: 0.75rem; text-align: left">
                            <strong>Admin:</strong> admin / admin123
                        </div>
                        <div style="color: var(--text-tertiary); font-size: 0.75rem; text-align: left">
                            <strong>Viewer:</strong> viewer1 / viewer123
                        </div>
                    </div>
                </form>
            </div>
        </div>
    `;
};
