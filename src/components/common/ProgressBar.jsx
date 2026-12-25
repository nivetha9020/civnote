import React from 'react';

export function ProgressBar({ value = 0, max = 100, color, height }) {
  const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((value / max) * 100))) : 0;
  return (
    <div className="progress-track" style={height ? { height } : undefined}>
      <div
        className="progress-fill"
        style={{
          width: `${pct}%`,
          ...(color ? { background: color } : {})
        }}
      />
    </div>
  );
}
