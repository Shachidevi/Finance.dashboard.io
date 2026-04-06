// --- LANDING PAGE RENDERER (Final Duplicate-Check Port) ---
import { uiStore } from './useDashboardLogic.js';

const renderDashboardMockup = () => `
    <div style="background: linear-gradient(135deg,#edf5f4 0%,#f4f7f6 100%); border-radius: 18px; padding: 1.25rem; display: flex; flex-direction: column; gap: 0.9rem; min-height: 380px; position: relative; overflow: hidden">
        <div style="display: flex; gap: 0.9rem; flex: 1">
            <!-- Sidebar -->
            <div style="width: 52px; background: rgba(15,118,110,0.07); border-radius: 12px; display: flex; flex-direction: column; align-items: center; padding: 0.9rem 0; gap: 1rem; flex-shrink: 0">
                ${['bar-chart-3', 'pie-chart', 'trending-up', 'shield', 'database'].map((icon, i) => `
                    <div style="width: 32px; height: 32px; border-radius: 9px; background: ${i === 0 ? 'linear-gradient(135deg,#0f766e,#0ea5e9)' : 'rgba(15,118,110,0.1)'}; display: flex; align-items: center; justify-content: center; color: ${i === 0 ? 'white' : '#0f766e'}">
                        <i data-lucide="${icon}" style="width: 14px"></i>
                    </div>
                `).join('')}
            </div>
            <!-- Main area -->
            <div style="flex: 1; display: flex; flex-direction: column; gap: 0.75rem; min-width: 0">
                <div style="display: grid; grid-template-columns: repeat(3,1fr); gap: 0.6rem">
                    ${[
                        { label: 'Total Assets', value: '$2.84M', up: true },
                        { label: 'Net Revenue', value: '$481K', up: true },
                        { label: 'Liabilities', value: '$196K', up: false }
                    ].map(s => `
                        <div class="glass-card" style="background: rgba(255,255,255,0.92); border-radius: 10px; padding: 0.7rem; border: 1px solid rgba(16,42,44,0.07)">
                            <p style="font-size: 0.55rem; color: #7b9192; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 0.3rem">${s.label}</p>
                            <p style="font-size: 0.95rem; font-weight: 900; color: #102a2c; letter-spacing: -0.03em">${s.value}</p>
                            <div style="display: flex; align-items: center; gap: 0.2rem; margin-top: 0.2rem">
                                <i data-lucide="${s.up ? 'trending-up' : 'trending-down'}" style="width: 9px; color: ${s.up ? '#15803d' : '#dc2626'}"></i>
                                <span style="font-size: 0.55rem; font-weight: 700; color: ${s.up ? '#15803d' : '#dc2626'}">${s.up ? '+12.4%' : '-3.1%'}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <!-- Mini Chart -->
                <div class="glass-card" style="background: rgba(255,255,255,0.92); border-radius: 10px; padding: 0.85rem; flex: 1; border: 1px solid rgba(16,42,44,0.07); position: relative; overflow: hidden">
                    <p style="font-size: 0.58rem; color: #7b9192; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 0.65rem">Revenue vs Expenses · 6M</p>
                    <div style="display: flex; align-items: flex-end; gap: 6px; height: 80px">
                        ${[60,80,55,95,75,110,90,70,105,88,120,100].map(h => `
                            <div style="flex: 1; display: flex; flex-direction: column; gap: 2px; align-items: center">
                                <div style="width: 100%; height: ${h * 0.45}px; background: linear-gradient(to top,#0f766e,#0ea5e9); border-radius: 3px; opacity: 0.85"></div>
                                <div style="width: 100%; height: ${h * 0.2}px; background: rgba(220,38,38,0.22); border-radius: 3px"></div>
                            </div>
                        `).join('')}
                    </div>
                    <div style="position: absolute; bottom: 0.75rem; right: 0.75rem; background: linear-gradient(135deg,#0f766e,#0ea5e9); border-radius: 99px; padding: 0.25rem 0.6rem; display: flex; align-items: center; gap: 0.25rem">
                        <i data-lucide="activity" style="width: 9px; color: white"></i>
                        <span style="font-size: 0.55rem; color: white; font-weight: 800">LIVE</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
`;

const NAV_LINKS = [
  { name: 'Architecture', id: 'hero-anchor' },
  { name: 'Telemetry', id: 'stats-anchor' },
  { name: 'Features', id: 'features-anchor' },
  { name: 'Enterprise', id: 'cta-anchor' }
];

const renderFeatureCard = (icon, title, desc, tags) => `
    <div class="glass-card feature-hover landing-feature-card" style="padding: clamp(2rem,3vw,3rem) clamp(1.5rem,2.5vw,2.5rem); display: flex; gap: 1.75rem; align-items: flex-start">
        <div class="icon-blob" style="background: linear-gradient(135deg,var(--accent-primary),var(--accent-secondary)); padding: 0.9rem; border-radius: 16px; color: white; flex-shrink: 0; transition: transform 0.8s cubic-bezier(0.34,1.56,0.64,1)">
            <i data-lucide="${icon}" style="width: 24px"></i>
        </div>
        <div>
            <div style="display: flex; gap: 0.5rem; margin-bottom: 0.8rem; flex-wrap: wrap">
                ${tags.map(t => `<span style="font-size: 0.6rem; font-weight: 900; color: var(--accent-primary); background: var(--accent-glow); padding: 0.22rem 0.5rem; border-radius: 6px">${t}</span>`).join('')}
            </div>
            <h3 style="font-size: clamp(1.2rem,2vw,1.55rem); margin-bottom: 0.75rem; font-weight: 900; color: var(--text-primary)">${title}</h3>
            <p style="color: var(--text-secondary); font-size: 0.97rem; line-height: 1.65; font-weight: 500">${desc}</p>
        </div>
    </div>
`;

export const renderLanding = () => {
    return `
        <div style="min-height: 100vh; width: 100vw; overflow-x: hidden; background: var(--bg-primary); color: var(--text-primary); position: relative">
            
            <!-- AURORA BACKGROUND -->
            <div class="aurora-bg">
                <div class="aurora-blob blob-1" style="width: 65rem; height: 65rem; opacity: 0.4; background: rgba(45,212,191,0.13); filter: blur(110px)"></div>
                <div class="aurora-blob blob-2" style="width: 55rem; height: 55rem; opacity: 0.3; background: rgba(14,165,233,0.11); filter: blur(95px)"></div>
                <div style="position: absolute; inset: 0; background-image: radial-gradient(var(--accent-glow) 0.8px, transparent 0.8px); background-size: 32px 32px; opacity: 0.28; -webkit-mask-image: radial-gradient(circle at 50% 50%, black, transparent 80%)"></div>
            </div>

            <!-- MOBILE NAV DRAWER -->
            <div id="mobile-drawer" style="position: fixed; top: 0; right: 0; bottom: 0; width: min(300px, 82vw); background: rgba(244,247,246,0.97); backdrop-filter: blur(24px); z-index: 1000; padding: 5.5rem 2rem 3rem; display: flex; flex-direction: column; gap: 0.5rem; transform: translateX(110%); transition: transform 0.4s cubic-bezier(0.16,1,0.3,1); border-left: 1px solid rgba(0,0,0,0.06);">
                <!-- Dedicated Close Button for Hamburger -->
                <button id="drawer-close" style="position: absolute; top: 1.5rem; right: 1.5rem; width: 42px; height: 42px; border-radius: 12px; background: rgba(0,0,0,0.06); border: 1px solid var(--border-color); display: flex; align-items: center; justify-content: center; cursor: pointer; color: var(--text-primary)">
                    <i data-lucide="x" style="width: 20px"></i>
                </button>
                <p style="font-size: 0.65rem; font-weight: 900; color: var(--text-tertiary); letter-spacing: 0.12em; text-transform: uppercase; margin-bottom: 0.75rem">Navigation</p>
                ${NAV_LINKS.map(link => `
                    <button class="drawer-link" onclick="window.scrollToAnchor('${link.id}')" style="text-align: left; padding: 0.95rem 1.1rem; border-radius: 14px; font-size: 1.05rem; font-weight: 700; color: var(--text-primary); background: transparent; border: 1.5px solid transparent; transition: all 0.2s">
                        ${link.name}
                    </button>
                `).join('')}
                <div style="margin-top: auto; padding-top: 1.5rem; border-top: 1px solid var(--border-color)">
                    <button onclick="uiStore.dispatch('SET_VIEW', 'login')" class="btn-primary" style="width: 100%; justify-content: center; padding: 1rem; border-radius: 14px; font-size: 1rem">Initialize Alpha</button>
                </div>
            </div>

            <!-- NAVIGATION -->
            <nav id="landing-nav" class="landing-nav" style="position: fixed; top: 0; left: 0; right: 0; z-index: 997; height: 76px; padding: 0 clamp(1.25rem, 5vw, 4rem); display: flex; align-items: center; justify-content: space-between; background: rgba(244,247,246,0.4); backdrop-filter: blur(24px); transition: all 0.4s">
                <div id="landing-logo" style="display: flex; align-items: center; gap: 0.7rem; cursor: pointer" onclick="window.scrollTo({top:0, behavior:'smooth'})">
                    <div class="logo-icon-box" style="background: linear-gradient(135deg,var(--accent-primary),var(--accent-secondary)); padding: 0.5rem; border-radius: 11px; display: flex; align-items: center; justify-content: center; color: white; transition: all 0.8s cubic-bezier(0.34,1.56,0.64,1)">
                        <i data-lucide="wallet" style="width: 18px"></i>
                    </div>
                    <span style="font-size: 1.35rem; font-weight: 900; letter-spacing: -0.04em; color: var(--text-primary)">LedgerFlow<span style="color: var(--accent-secondary)">.</span></span>
                </div>
                <div class="nav-tabs-desktop" style="display: flex; background: rgba(0,0,0,0.04); padding: 0.3rem; border-radius: 99px; border: 1px solid var(--border-color); gap: 0.1rem">
                    ${NAV_LINKS.map(link => `
                        <button class="nav-tab-btn" onclick="window.scrollToAnchor('${link.id}')" style="padding: 0.45rem 1.1rem; font-size: 0.82rem; font-weight: 700; color: var(--text-secondary); border-radius: 99px; transition: all 0.22s; background: transparent; border: none; cursor:pointer">${link.name}</button>
                    `).join('')}
                </div>
                <div style="display: flex; align-items: center; gap: 0.75rem">
                    <button onclick="uiStore.dispatch('SET_VIEW', 'login')" class="btn-primary" style="padding: 0.6rem 1.5rem; font-size: 0.85rem; border-radius: 99px">Initialize Alpha</button>
                    <button id="hamburger-trigger" class="hamburger-btn" style="width: 40px; height: 40px; border-radius: 12px; display: none; align-items: center; justify-content: center; background: rgba(0,0,0,0.06); border: 1px solid var(--border-color); color: var(--text-primary); cursor: pointer">
                        <i data-lucide="menu" style="width: 18px"></i>
                    </button>
                </div>
            </nav>

            <main style="padding-top: 76px">
                <!-- HERO SECTION -->
                <section id="hero-anchor" class="landing-hero-section" style="padding: clamp(3rem,6vw,5.5rem) clamp(1.25rem,5vw,4rem); scroll-margin-top: 76px">
                    <div style="text-align: center; max-width: 820px; margin: 0 auto clamp(3rem,5vw,4.5rem)">
                         <div class="badge fade-in-up" style="background: var(--accent-soft); color: var(--accent-primary); margin-bottom: 1.5rem; padding: 0.4rem 1rem; border: 1px solid var(--accent-glow); gap: 0.45rem; font-size: 0.72rem; font-weight: 800; display: inline-flex; align-items: center">
                            <i data-lucide="sparkles" style="width: 12px; margin-right: 6px"></i> NEW VERSION 4.2: QUANTUM TELEMETRY ACTIVE
                        </div>
                        <h1 class="fade-in-up landing-hero-h1" style="font-size: clamp(2.4rem,6.5vw,5rem); font-weight: 950; line-height: 1.02; letter-spacing: -0.05em; margin-bottom: 1.5rem; color: var(--text-primary)">
                            The Operating System <span style="background: linear-gradient(135deg,var(--accent-primary),var(--accent-secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; display: inline-block">for Institutional Capital.</span>
                        </h1>
                        <p class="fade-in-up landing-hero-subtitle" style="font-size: clamp(0.95rem,2vw,1.15rem); color: var(--text-secondary); max-width: 640px; margin: 0 auto 2.5rem; line-height: 1.65; font-weight: 500">
                             Hardened financial architecture for global scaling. LedgerFlow provides forensic-grade analytics, real-time fiscal telemetry, and decentralized audit guards built for the next generation of capital clusters.
                        </p>
                        <div class="fade-in-up landing-hero-actions" style="display: flex; gap: 0.9rem; justify-content: center; flex-wrap: wrap">
                            <button onclick="uiStore.dispatch('SET_VIEW', 'login')" class="btn-primary landing-hero-cta-btn" style="padding: 1rem 2.75rem; font-size: 1rem; border-radius: 14px; display: flex; align-items: center; gap: 0.6rem">Enter Command Center <i data-lucide="arrow-right" style="width: 17px"></i></button>
                        </div>
                    </div>

                    <!-- MOCKUP IMAGERY -->
                    <div class="fade-in-up landing-hero-image-col" style="position: relative; max-width: 980px; margin: 0 auto">
                         <div style="position: absolute; inset: -10%; background: radial-gradient(circle,var(--accent-glow) 0%,transparent 70%); opacity: 0.55; z-index: -1; animation: lf-float 9s infinite alternate ease-in-out"></div>
                         <div style="padding: 0.55rem; border-radius: 24px; background: rgba(255,255,255,0.35); border: 1.5px solid rgba(255,255,255,0.7); box-shadow: 0 50px 100px -28px rgba(15,118,110,0.16); backdropFilter: blur(10px); overflow: hidden">
                            ${renderDashboardMockup()}
                         </div>
                         <!-- Floating Pill Left -->
                         <div class="floating-pill landing-floating-pill-left" style="position: absolute; top: 14%; left: -8%; padding: 1rem 1.35rem; border-radius: 18px; border: 1.5px solid rgba(15,118,110,0.25); background: rgba(255,255,255,0.96); display: flex; gap: 0.75rem; align-items: center; box-shadow: 0 16px 30px rgba(15,118,110,0.13); animation: lf-float 5s infinite alternate ease-in-out">
                            <div style="background: var(--accent-soft); padding: 0.55rem; border-radius: 10px; color: var(--accent-primary)"><i data-lucide="activity" style="width: 18px"></i></div>
                            <div><p class="mini-label" style="font-size: 0.6rem; margin-bottom: 0.15rem">Real-time Pulse</p><p style="font-size: 1.15rem; font-weight: 900; color: var(--text-primary)">1.8ms <span style="font-size: 0.75rem; color: var(--success)">-0.4ms</span></p></div>
                         </div>
                         <!-- Floating Pill Right -->
                         <div class="floating-pill landing-floating-pill-right" style="position: absolute; bottom: 18%; right: -8%; padding: 1rem 1.35rem; border-radius: 18px; border: 1.5px solid rgba(14,165,233,0.25); background: rgba(255,255,255,0.96); display: flex; gap: 0.75rem; align-items: center; box-shadow: 0 16px 30px rgba(14,165,233,0.13); animation: lf-float 6s infinite alternate-reverse ease-in-out">
                            <div style="background: var(--accent-soft); padding: 0.55rem; border-radius: 10px; color: var(--accent-secondary)"><i data-lucide="shield-check" style="width: 18px"></i></div>
                            <div><p class="mini-label" style="font-size: 0.6rem; margin-bottom: 0.15rem">Security Mesh</p><p style="font-size: 1.15rem; font-weight: 900; color: var(--text-primary)">ACTIVE <span style="font-size: 0.75rem; color: var(--accent-primary)">100%</span></p></div>
                         </div>
                    </div>
                </section>

                <!-- TRUST STRIP -->
                <section style="padding: clamp(2.5rem,4vw,3.5rem) clamp(1.25rem,4vw,3rem); border-top: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color); background: rgba(0,0,0,0.015)">
                    <div style="display: flex; justify-content: center; gap: clamp(1.5rem,4vw,4.5rem); align-items: center; opacity: 0.4; filter: grayscale(1); flexWrap: wrap">
                        ${[ ['database', 'QUANTA'], ['globe', 'MERIDIAN'], ['cpu', 'CORE.SYS'], ['layers', 'NEXUS'] ].map(([icon, name]) => `
                            <div style="display: flex; align-items: center; gap: 0.45rem">
                                <i data-lucide="${icon}" style="width: 17px"></i>
                                <span style="font-weight: 800; font-size: 0.95rem">${name}</span>
                            </div>
                        `).join('')}
                    </div>
                </section>

                <!-- TELEMETRY STATS -->
                <section id="stats-anchor" class="scroll-reveal landing-stats-section" style="padding: clamp(4rem,7vw,8rem) clamp(1.25rem,5vw,4rem); scroll-margin-top: 76px">
                    <div style="max-width: 1300px; margin: 0 auto">
                        <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: clamp(2.5rem,4vw,4rem); flex-wrap: wrap; gap: 1.75rem">
                            <div style="max-width: 520px">
                                <span class="eyebrow">Intelligence Matrix</span>
                                <h2 class="landing-stats-title" style="font-size: clamp(1.75rem,4vw,3.2rem); font-weight: 950; margin-top: 0.85rem; line-height: 1.1">Precision Auditing.<br/>At Massive Scales.</h2>
                            </div>
                            <p style="max-width: 360px; font-size: 1rem; color: var(--text-secondary); line-height: 1.65; font-weight: 500">Our telemetry engine processes millions of ledger events per minute with zero loss and microsecond latency.</p>
                        </div>
                        <div class="landing-stats-grid">
                            ${[
                                { label: 'Network Nodes', value: '142+', icon: 'network', color: 'var(--accent-primary)', desc: 'Geographic capital routing clusters.' },
                                { label: 'Ledger Density', value: '842k', icon: 'database', color: 'var(--accent-secondary)', desc: 'High-fidelity transaction depth metrics.' },
                                { label: 'Uptime Integrity', value: '99.9%', icon: 'shield-check', color: 'var(--success)', desc: 'Guaranteed state consistency protocol.' },
                                { label: 'Sync Velocity', value: '1.2M', icon: 'zap', color: '#f59e0b', desc: 'Sustained throughput per temporal frame.' }
                            ].map(s => `
                                <div class="glass-card landing-stat-card" style="padding: clamp(1.75rem,3vw,2.5rem); position: relative; overflow: hidden">
                                    <div style="position: absolute; top: 1.1rem; right: 1.1rem; color: ${s.color}; opacity: 0.12"><i data-lucide="${s.icon}" style="width: 40px"></i></div>
                                    <p class="mini-label" style="color: ${s.color}; margin-bottom: 1.1rem">${s.label}</p>
                                    <h3 class="stat-value" style="font-size: clamp(2.2rem,4vw,3.6rem); font-weight: 950; margin-bottom: 0.65rem">${s.value}</h3>
                                    <p style="color: var(--text-tertiary); font-size: 0.88rem">${s.desc}</p>
                                    <div style="margin-top: 1.75rem; height: 3px; background: var(--border-color); border-radius: 99px; overflow: hidden"><div style="width: 72%; height: 100%; background: linear-gradient(90deg,${s.color},transparent)"></div></div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </section>

                <!-- PROTOCOL FEATURES -->
                <section id="features-anchor" class="scroll-reveal landing-features-section" style="padding: clamp(4rem,7vw,8rem) clamp(1.25rem,5vw,4rem); background: var(--bg-secondary); border-top: 1px solid var(--border-strong); border-bottom: 1px solid var(--border-strong); scroll-margin-top: 76px">
                    <div style="max-width: 1300px; margin: 0 auto">
                        <div style="text-align: center; max-width: 680px; margin: 0 auto clamp(3rem,5vw,5rem)">
                            <span class="eyebrow">The Protocol</span>
                            <h2 class="landing-features-title" style="font-size: clamp(1.75rem,4vw,3.2rem); font-weight: 950; margin-top: 1.25rem; line-height: 1.08">Built for Sovereign Capital Management.</h2>
                        </div>
                        <div class="landing-features-grid" style="display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,300px),1fr)); gap: clamp(1rem,2vw,2rem)">
                            ${[
                                [ 'cpu', 'Decentralized Core', 'Run independent analytical nodes with sovereign temporal controllers.', ['Edge', '0.2s Sync'] ],
                                [ 'lock', 'Zero-Trust Security', 'Military-grade RBAC governance. Hardened capital interaction.', ['AES-256', 'SSO'] ],
                                [ 'layout', 'Modular Telemetry', 'Customizable data windows with high-density search matrices.', ['Real-time', 'JSON'] ]
                            ].map(([icon, title, desc, tags]) => renderFeatureCard(icon, title, desc, tags)).join('')}
                        </div>
                    </div>
                </section>

                <!-- FINAL CTA -->
                <section id="cta-anchor" class="scroll-reveal landing-cta-section" style="padding: clamp(4rem,7vw,9rem) clamp(1.25rem,5vw,4rem); scroll-margin-top: 76px">
                    <div class="landing-cta-box" style="max-width: 1050px; margin: 0 auto; background: linear-gradient(135deg,var(--text-primary) 0%,#0a2022 100%); border-radius: clamp(24px,4vw,40px); padding: clamp(3rem,6vw,6.5rem) clamp(1.75rem,5vw,5rem); text-align: center; position: relative; overflow: hidden; box-shadow: 0 70px 140px -45px rgba(0,0,0,0.32)">
                        <div style="position: absolute; top: -20%; right: -5%; width: 32rem; height: 32rem; background: var(--accent-primary); opacity: 0.11; filter: blur(85px); border-radius: 50%"></div>
                        <div style="position: absolute; bottom: -15%; left: -5%; width: 24rem; height: 24rem; background: var(--accent-secondary); opacity: 0.09; filter: blur(75px); border-radius: 50%"></div>
                        <div style="position: relative; z-index: 5">
                            <h2 class="landing-cta-title" style="font-size: clamp(2rem,5vw,3.8rem); font-weight: 950; margin-bottom: 1.5rem; color: white">Initialise the Protocol.</h2>
                            <p class="landing-cta-subtitle" style="font-size: clamp(0.95rem,2vw,1.15rem); color: rgba(255,255,255,0.58); margin-bottom: 3rem; max-width: 560px; margin: 0 auto 3rem; font-weight: 500">Experience the next level of institutional finance management. Secure your alpha access today.</p>
                            <button onclick="uiStore.dispatch('SET_VIEW', 'login')" class="btn-primary landing-cta-btn" style="padding: clamp(0.95rem,2vw,1.2rem) clamp(2rem,4vw,3.5rem); font-size: clamp(0.95rem,1.5vw,1.10rem); border-radius: 18px; display: inline-flex; align-items: center; gap: 0.75rem">Launch Terminal <i data-lucide="arrow-right" style="width: 20px"></i></button>
                        </div>
                    </div>
                </section>

                <!-- FOOTER -->
                <footer class="landing-footer" style="padding: clamp(3.5rem,6vw,6rem) clamp(1.25rem,5vw,4rem); border-top: 1px solid var(--border-color); background: var(--bg-primary)">
                    <div class="footer-grid" style="max-width: 1300px; margin: 0 auto; display: grid; grid-template-columns: minmax(220px,1.4fr) 1fr 1fr 1fr; gap: clamp(2rem,4vw,3.5rem)">
                        <div>
                            <div style="display: flex; align-items: center; gap: 0.65rem; margin-bottom: 1.25rem">
                                <div style="background: var(--accent-primary); padding: 0.45rem; border-radius: 9px; color: white"><i data-lucide="wallet" style="width: 16px"></i></div>
                                <span style="font-size: 1.25rem; font-weight: 950; letter-spacing: -0.04em">LedgerFlow</span>
                            </div>
                            <p style="color: var(--text-tertiary); font-size: 0.9rem; line-height: 1.7; font-weight: 500; max-width: 240px">Hardened financial telemetry for institutional-scale capital auditing and sovereign management.</p>
                        </div>
                        ${[ { title: 'Protocol', links: ['Network Mesh', 'Encryption Core', 'Integrity Sync', 'State Vault'] }, { title: 'Resources', links: ['Documentation', 'Security Audit', 'API Reference', 'Beta Releases'] }, { title: 'Governance', links: ['Legal Framework', 'Terms of Service', 'Privacy Policy', 'Whitepaper'] } ].map(cat => `
                            <div>
                                <span class="mini-label" style="margin-bottom: 1.25rem; display: block">${cat.title.toUpperCase()}</span>
                                <div style="display: flex; flex-direction: column; gap: 0.8rem">
                                    ${cat.links.map(l => `<a href="#" style="color: var(--text-tertiary); text-decoration: none; font-size: 0.88rem; font-weight: 600">${l}</a>`).join('')}
                                </div>
                            </div>
                        `).join('')}
                        <div style="grid-column: 1/-1; padding-top: 2.5rem; border-top: 1px solid var(--border-color); margin-top: 1.5rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem">
                            <p style="color: var(--text-tertiary); font-size: 0.82rem">© 2026 LedgerFlow Alpha Protocol. All access logs encrypted.</p>
                            <span style="font-size: 0.72rem; font-weight: 800; color: var(--success); display: flex; align-items: center; gap: 0.45rem">
                                <span style="width: 6px; height: 6px; background: var(--success); border-radius: 50%; box-shadow: 0 0 7px var(--success)"></span>
                                SYSTEM_STABLE_4.2
                            </span>
                        </div>
                    </div>
                </footer>
            </main>
        </div>
    `;
};

export const initLandingAnimations = () => {
    if (window.lucide) window.lucide.createIcons();

    // SMOOTH SCROLL & DRAWER SYNC
    window.scrollToAnchor = (id) => {
        const el = document.getElementById(id);
        const drawer = document.getElementById('mobile-drawer');
        if (drawer) drawer.style.transform = 'translateX(110%)'; // Close drawer on link click
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };
    
    // Transparent Nav Transition on Scroll
    const nav = document.getElementById('landing-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            nav.style.background = 'rgba(244,247,246,0.92)';
            nav.style.height = '66px';
            nav.style.boxShadow = '0 8px 32px -8px rgba(0,0,0,0.08)';
            nav.style.borderBottom = '1px solid var(--border-strong)';
        } else {
            nav.style.background = 'rgba(244,247,246,0.4)';
            nav.style.height = '76px';
            nav.style.boxShadow = 'none';
            nav.style.borderBottom = '1px solid transparent';
        }
    });

    // Intersection Observer for Scroll Reveals
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => { 
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                if (e.target.id === 'stats-anchor') startCountUps();
            }
        });
    }, { threshold: 0.08 });
    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

    // Mobile Drawer Logic
    const trigger = document.getElementById('hamburger-trigger');
    const closeBtn = document.getElementById('drawer-close');
    const drawer = document.getElementById('mobile-drawer');
    if (trigger && drawer) {
        trigger.onclick = () => {
            drawer.style.transform = 'translateX(0)';
            if (window.lucide) window.lucide.createIcons();
        };
    }
    if (closeBtn && drawer) {
        closeBtn.onclick = () => {
            drawer.style.transform = 'translateX(110%)';
        };
    }

    // Logo 360 Spin
    const logo = document.getElementById('landing-logo');
    if (logo) {
        const icon = logo.querySelector('.logo-icon-box');
        logo.onmouseenter = () => { icon.style.transform = 'rotateY(360deg) scale(1.12)'; icon.style.boxShadow = '0 8px 24px var(--accent-soft)'; };
        logo.onmouseleave = () => { icon.style.transform = 'rotateY(0deg) scale(1)'; icon.style.boxShadow = '0 5px 16px var(--accent-soft)'; };
    }

    // Count-up Logic
    function startCountUps() {
        document.querySelectorAll('.stat-value').forEach(counter => {
            if (counter.dataset.animated) return;
            counter.dataset.animated = "true";
            const targetStr = counter.innerText.replace(/[^0-9.]/g, '');
            const target = parseFloat(targetStr);
            const suffix = counter.innerText.replace(/[0-9.]/g, '');
            let count = 0;
            const startTime = performance.now();
            const step = (now) => {
                const progress = Math.min((now - startTime) / 2000, 1);
                counter.innerText = Math.floor(progress * target).toLocaleString() + suffix;
                if (progress < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        });
    }

    // Feature Card Hover Logic
    document.querySelectorAll('.feature-hover').forEach(card => {
        const icon = card.querySelector('.icon-blob');
        card.onmouseenter = () => { icon.style.transform = 'rotateY(360deg) scale(1.15)'; icon.style.boxShadow = '0 12px 28px -6px var(--accent-soft)'; };
        card.onmouseleave = () => { icon.style.transform = 'rotateY(0deg) scale(1)'; icon.style.boxShadow = '0 8px 18px -5px var(--accent-soft)'; };
    });
};
