import React from 'react';
import { CheckCircle2, Info } from 'lucide-react';

export function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div className="toast" role="status" aria-live="polite">
      {toast.tone === 'info' ? (
        <Info size={16} />
      ) : (
        <CheckCircle2 size={16} color="var(--success)" />
      )}
      <span>{toast.message}</span>
    </div>
  );
}
