import React from 'react';
import { Check } from 'lucide-react';

export function ChecklistItem({ text, checked, onToggle, size = 'md', trailing }) {
  const boxSize = size === 'sm' ? 17 : 19;
  return (
    <div
      className={`check-row ${checked ? 'checked' : ''}`}
      style={size === 'sm' ? { padding: '7px 9px' } : undefined}
      role="checkbox"
      aria-checked={checked}
      tabIndex={0}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          onToggle?.();
        }
      }}
    >
      <span className="check-box" style={{ width: boxSize, height: boxSize }}>
        {checked && <Check size={size === 'sm' ? 11 : 12} strokeWidth={3} />}
      </span>
      <span className="check-text" style={{ flex: 1, fontSize: size === 'sm' ? '0.8rem' : undefined }}>
        {text}
      </span>
      {trailing}
    </div>
  );
}
