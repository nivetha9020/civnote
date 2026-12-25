import React from 'react';

export function Badge({ children, variant = 'neutral', style }) {
  return (
    <span className={`badge badge-${variant}`} style={style}>
      {children}
    </span>
  );
}
