import React from 'react';
import Overview from './Overview';
import Transactions from './Transactions';
import Insights from './Insights';
import AdminHub from './AdminHub';

export default function Dashboard({ 
  activeTab, 
  transactions, 
  allTransactions,
  role, 
  budgets,
  auditLog,
  healthScore, 
  dateRange,
  setDateRange,
  onAddTransaction, 
  onEditTransaction, 
  onDeleteTransaction, 
  onExport, 
  onUpdateBudget,
  onResetDemo,
  onPurgeData,
  triggerAddForm, 
  resetTriggerAdd,
  onClearAuditLog 
}) {
  if (activeTab === 'dashboard') {
    return (
      <Overview 
        transactions={transactions} 
        healthScore={healthScore} 
        dateRange={dateRange} 
        setDateRange={setDateRange} 
      />
    );
  }
  if (activeTab === 'transactions') {
    return (
      <Transactions 
        transactions={allTransactions} 
        role={role} 
        onAddTransaction={onAddTransaction} 
        onEditTransaction={onEditTransaction}
        onDeleteTransaction={onDeleteTransaction} 
        onExport={onExport}
        triggerAddForm={triggerAddForm}
        resetTriggerAdd={resetTriggerAdd}
      />
    );
  }
  if (activeTab === 'insights') {
    return <Insights transactions={transactions} budgets={budgets} />;
  }
  if (activeTab === 'admin' && role === 'Admin') {
    return (
      <AdminHub 
        budgets={budgets}
        auditLog={auditLog}
        onUpdateBudget={onUpdateBudget}
        onPurgeData={onPurgeData}
        onResetDemo={onResetDemo}
        onClearLogs={onClearAuditLog}
      />
    );
  }
  return null;
}
