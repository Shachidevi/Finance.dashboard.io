// --- UI STATE STORE (useDashboardLogic counterpart) ---
import { store } from './useFinanceData.js';

class UIStore {
  constructor() {
    this.subscribers = [];
    this.state = {
      view: localStorage.getItem('finance_auth') === 'true' ? 'dashboard' : 'landing',
      activeTab: localStorage.getItem('finance_activeTab') || 'dashboard',
      isCmdOpen: false,
      triggerAddForm: false,
      isSidebarOpen: false,
      isDesktop: window.innerWidth > 768,
      toast: null
    };

    window.addEventListener('resize', () => {
      const isDesktop = window.innerWidth > 768;
      if (isDesktop !== this.state.isDesktop) {
        this.state.isDesktop = isDesktop;
        this.notify();
      }
    });

    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        this.dispatch('TOGGLE_CMD');
      }
      if (e.key === 'Escape') {
        this.state.isCmdOpen = false;
        this.state.isSidebarOpen = false;
        this.notify();
      }
    });
  }

  subscribe(callback) {
    this.subscribers.push(callback);
    return () => { this.subscribers = this.subscribers.filter(s => s !== callback); };
  }

  notify() {
    this.subscribers.forEach(cb => cb(this.state));
  }

  dispatch(action, payload) {
    switch (action) {
      case 'SET_VIEW':
        this.state.view = payload;
        if (payload === 'dashboard') localStorage.setItem('finance_auth', 'true');
        if (payload === 'landing') localStorage.removeItem('finance_auth');
        break;
      case 'SET_TAB':
        this.state.activeTab = payload;
        localStorage.setItem('finance_activeTab', payload);
        this.state.isSidebarOpen = false;
        break;
      case 'TOGGLE_CMD':
        this.state.isCmdOpen = !this.state.isCmdOpen;
        break;
      case 'TOGGLE_SIDEBAR':
        this.state.isSidebarOpen = !this.state.isSidebarOpen;
        break;
      case 'SET_SIDEBAR':
        this.state.isSidebarOpen = payload;
        break;
      case 'SHOW_TOAST':
        this.state.toast = payload;
        setTimeout(() => { if (this.state.toast === payload) { this.state.toast = null; this.notify(); } }, 3000);
        break;
      case 'CLEAR_TOAST':
        this.state.toast = null;
        break;
      case 'TRIGGER_ADD_FORM':
        this.state.activeTab = 'transactions';
        this.state.triggerAddForm = true;
        break;
      case 'RESET_TRIGGER_ADD':
        this.state.triggerAddForm = false;
        break;
    }
    this.notify();
  }
}

export const uiStore = new UIStore();
