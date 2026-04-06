// --- VANILLA STATE STORE (useFinanceData) ---

const initialTransactions = [
  // --- JANUARY 2026 ---
  { id: 1001, date: '2026-01-01', amount: 8200, category: 'Salary', type: 'income' },
  { id: 1002, date: '2026-01-02', amount: 1450, category: 'Rent', type: 'expense' },
  { id: 1003, date: '2026-01-05', amount: 280, category: 'Groceries', type: 'expense' },
  { id: 1004, date: '2026-01-08', amount: 120, category: 'Transport', type: 'expense' },
  { id: 1005, date: '2026-01-12', amount: 2200, category: 'Freelance', type: 'income' },
  { id: 1006, date: '2026-01-15', amount: 450, category: 'Dining', type: 'expense' },
  { id: 1007, date: '2026-01-18', amount: 1500, category: 'Taxes', type: 'expense' },
  { id: 1008, date: '2026-01-20', amount: 200, category: 'Subscriptions', type: 'expense' },
  { id: 1009, date: '2026-01-25', amount: 1200, category: 'Dividends', type: 'income' },

  // --- FEBRUARY 2026 ---
  { id: 2001, date: '2026-02-01', amount: 8200, category: 'Salary', type: 'income' },
  { id: 2002, date: '2026-02-02', amount: 1450, category: 'Rent', type: 'expense' },
  { id: 2003, date: '2026-02-05', amount: 310, category: 'Groceries', type: 'expense' },
  { id: 2004, date: '2026-02-10', amount: 650, category: 'Healthcare', type: 'expense' },
  { id: 2005, date: '2026-02-14', amount: 350, category: 'Dining', type: 'expense' },
  { id: 2006, date: '2026-02-18', amount: 1100, category: 'Freelance', type: 'income' },
  { id: 2007, date: '2026-02-22', amount: 120, category: 'Transport', type: 'expense' },
  { id: 2008, date: '2026-02-25', amount: 200, category: 'Shopping', type: 'expense' },

  // --- MARCH 2026 ---
  { id: 3001, date: '2026-03-01', amount: 8200, category: 'Salary', type: 'income' },
  { id: 3002, date: '2026-03-02', amount: 1450, category: 'Rent', type: 'expense' },
  { id: 3003, date: '2026-03-05', amount: 290, category: 'Groceries', type: 'expense' },
  { id: 3004, date: '2026-03-08', amount: 1800, category: 'Travel', type: 'expense' },
  { id: 3005, date: '2026-03-12', amount: 500, category: 'Education', type: 'expense' },
  { id: 3006, date: '2026-03-15', amount: 4200, category: 'Bonus', type: 'income' },
  { id: 3007, date: '2026-03-20', amount: 320, category: 'Utilities', type: 'expense' },
  { id: 3008, date: '2026-03-25', amount: 140, category: 'Transport', type: 'expense' },
  { id: 3009, date: '2026-03-28', amount: 900, category: 'Investments', type: 'income' },

  // --- APRIL 2026 ---
  { id: 4001, date: '2026-04-01', amount: 8200, category: 'Salary', type: 'income' },
  { id: 4002, date: '2026-04-02', amount: 1450, category: 'Rent', type: 'expense' },
  { id: 4003, date: '2026-04-05', amount: 330, category: 'Groceries', type: 'expense' },
  { id: 4004, date: '2026-04-10', amount: 210, category: 'Dining', type: 'expense' },
  { id: 4005, date: '2026-04-15', amount: 850, category: 'Shopping', type: 'expense' },
  { id: 4006, date: '2026-04-18', amount: 3100, category: 'Freelance', type: 'income' },
  { id: 4007, date: '2026-04-22', amount: 150, category: 'Subscriptions', type: 'expense' },
  { id: 4010, date: '2026-04-28', amount: 1800, category: 'Dividends', type: 'income' },

  // --- MAY 2026 (Projections) ---
  { id: 5001, date: '2026-05-01', amount: 8200, category: 'Salary', type: 'income' },
  { id: 5002, date: '2026-05-02', amount: 1450, category: 'Rent', type: 'expense' },
  { id: 5003, date: '2026-05-05', amount: 400, category: 'Groceries', type: 'expense' },
  { id: 5004, date: '2026-05-10', amount: 1200, category: 'Travel', type: 'expense' },
  { id: 5005, date: '2026-05-15', amount: 500, category: 'Education', type: 'expense' },
  { id: 5006, date: '2026-05-20', amount: 2500, category: 'Freelance', type: 'income' },
  { id: 5007, date: '2026-05-25', amount: 180, category: 'Transport', type: 'expense' },

  // --- JUNE 2026 (Projections) ---
  { id: 6001, date: '2026-06-01', amount: 8200, category: 'Salary', type: 'income' },
  { id: 6002, date: '2026-06-02', amount: 1450, category: 'Rent', type: 'expense' },
  { id: 6003, date: '2026-06-05', amount: 350, category: 'Groceries', type: 'expense' },
  { id: 6004, date: '2026-06-12', amount: 220, category: 'Dining', type: 'expense' },
  { id: 6005, date: '2026-06-18', amount: 450, category: 'Healthcare', type: 'expense' },
  { id: 6006, date: '2026-06-25', amount: 5000, category: 'Dividends', type: 'income' },
];

const initialBudgets = {
  Rent: 1500, Groceries: 900, Dining: 550, Transport: 400, Utilities: 700, Shopping: 500, Healthcare: 600, Travel: 600, Investments: 1000, Subscriptions: 150, Insurance: 450,
};

const getHealthScore = (transactions) => {
  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  if (income === 0) return 30;
  const savingsRate = ((income - expenses) / income) * 100;
  const diversity = new Set(transactions.filter(t => t.type === 'income').map(t => t.category)).size;
  let score = 52;
  if (savingsRate >= 25) score += 24; else if (savingsRate >= 10) score += 14; else if (savingsRate < 0) score -= 22;
  if (diversity >= 2) score += 6;
  if (transactions.length >= 20) score += 4;
  return Math.min(Math.max(Math.round(score), 12), 98);
};

class FinanceStore {
  constructor() {
    this.subscribers = [];
    this.state = {
      theme: localStorage.getItem('finance_theme') || 'light',
      role: localStorage.getItem('finance_role') || 'Viewer',
      transactions: JSON.parse(localStorage.getItem('finance_transactions')) || initialTransactions,
      budgets: JSON.parse(localStorage.getItem('finance_budgets')) || initialBudgets,
      auditLog: JSON.parse(localStorage.getItem('finance_audit_log')) || [],
      dateRange: JSON.parse(localStorage.getItem('finance_dateRange')) || { start: '2025-12-01', end: '2026-04-30' },
      filteredTransactions: [],
      healthScore: 50,
      lastUpdated: new Date().toISOString()
    };
    this.updateComputed();
  }

  subscribe(callback) {
    this.subscribers.push(callback);
    return () => { this.subscribers = this.subscribers.filter(s => s !== callback); };
  }

  notify() {
    this.subscribers.forEach(callback => callback(this.state));
  }

  updateComputed() {
    this.state.filteredTransactions = this.state.transactions.filter(t => {
      const d = new Date(t.date);
      return d >= new Date(this.state.dateRange.start) && d <= new Date(this.state.dateRange.end);
    });
    this.state.healthScore = getHealthScore(this.state.filteredTransactions);
    this.state.lastUpdated = new Date().toISOString();
    document.documentElement.setAttribute('data-theme', this.state.theme);
    localStorage.setItem('finance_theme', this.state.theme);
  }

  dispatch(action, payload) {
    const isAdmin = this.state.role === 'Admin';
    switch (action) {
      case 'TOGGLE_THEME':
        this.state.theme = this.state.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('finance_theme', this.state.theme);
        break;
      case 'SET_ROLE':
        this.state.role = payload;
        localStorage.setItem('finance_role', payload);
        this.addLog('AUTH_CHANGE', `Session role updated to ${payload}`);
        break;
      case 'SET_DATE_RANGE':
        this.state.dateRange = payload;
        localStorage.setItem('finance_dateRange', JSON.stringify(payload));
        this.addLog('WINDOW_CHANGE', `Analysis window shifted to ${payload.start} - ${payload.end}`);
        break;
      case 'ADD_TRANSACTION':
        if (!isAdmin) return;
        this.state.transactions.unshift({ ...payload, id: Date.now() });
        this.persistTransactions('CREATE', `Added ${payload.category} (${payload.amount})`);
        break;
      case 'DELETE_TRANSACTION':
        if (!isAdmin) return;
        this.state.transactions = this.state.transactions.filter(t => t.id !== payload);
        this.persistTransactions('DELETE', `Removed record ID: ${payload}`);
        break;
      case 'UPDATE_BUDGET':
        if (!isAdmin) return;
        this.state.budgets[payload.category] = Number(payload.amount);
        localStorage.setItem('finance_budgets', JSON.stringify(this.state.budgets));
        this.addLog('BUDGET_CHANGE', `Updated ${payload.category} threshold to ${payload.amount}`);
        break;
      case 'RESET_DEMO':
        if (!isAdmin) return;
        this.state.transactions = initialTransactions;
        this.persistTransactions('RESET', 'Restored system to baseline demo data');
        break;
      case 'PURGE_DATA':
        if (!isAdmin) return;
        this.state.transactions = [];
        this.persistTransactions('PURGE', 'Wiped all transaction history');
        break;
      case 'UPDATE_TRANSACTION':
        if (!isAdmin) return;
        this.state.transactions = this.state.transactions.map(t =>
          t.id === payload.id ? { ...t, ...payload.data } : t
        );
        this.persistTransactions('UPDATE', `Updated record ID: ${payload.id}`);
        break;
      case 'CLEAR_LOGS':
        this.state.auditLog = [];
        localStorage.setItem('finance_audit_log', JSON.stringify([]));
        break;
    }
    this.updateComputed();
    this.notify();
  }

  addLog(action, detail) {
    this.state.auditLog.unshift({ id: Date.now(), timestamp: new Date().toISOString(), action, detail });
    this.state.auditLog = this.state.auditLog.slice(0, 50);
    localStorage.setItem('finance_audit_log', JSON.stringify(this.state.auditLog));
  }

  persistTransactions(action, detail) {
    localStorage.setItem('finance_transactions', JSON.stringify(this.state.transactions));
    this.addLog(action, detail);
  }
}

export const store = new FinanceStore();
