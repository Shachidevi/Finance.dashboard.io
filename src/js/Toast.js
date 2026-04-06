import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, XCircle, Info, X } from 'lucide-react';

export default function Toast({ toast, onRemove }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onRemove();
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast, onRemove]);

  if (!toast) return null;

  const iconMap = {
    success: <CheckCircle size={18} color="var(--success)" />,
    error: <XCircle size={18} color="var(--danger)" />,
    warning: <AlertCircle size={18} color="var(--warning)" />,
    info: <Info size={18} color="var(--accent-primary)" />,
  };

  return (
    <div className={`toast-message glass-card active ${toast.type}`}>
      <div className="toast-icon-box">
        {iconMap[toast.type] || iconMap.info}
      </div>
      <div className="toast-content">
        <p className="toast-title">{toast.title}</p>
        <p className="toast-body">{toast.message}</p>
      </div>
      <button onClick={onRemove} className="toast-close">
        <X size={14} />
      </button>
    </div>
  );
}
