import React from 'react';

export function BottomNav({ navItems, screen, onNavigate, openRequestsCount }) {
  return (
    <nav className="bottom-nav" aria-label="Mobile navigation">
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = screen === item.id;
        return (
          <button
            key={item.id}
            type="button"
            className={`bottom-nav-item ${active ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="nav-icon-wrap">
              <Icon size={21} strokeWidth={active ? 2.4 : 1.9} />
              {item.id === 'services' && openRequestsCount > 0 && (
                <span className="nav-dot">{openRequestsCount}</span>
              )}
            </span>
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
