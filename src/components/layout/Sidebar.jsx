import React from 'react';
import { Landmark, Plus, Sun, Moon } from 'lucide-react';
import { useCivic } from '../../context/CivicContext';
import { LanguageToggle } from '../common';

export function Sidebar({
  navItems,
  screen,
  onNavigate,
  onNewEntry,
  profile,
  initials,
  theme,
  onToggleTheme,
  openRequestsCount,
  unreadNotifications = 0
}) {
  const { t } = useCivic();
  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <div className="sidebar-brand">
        <div className="brand-mark">
          <div className="brand-logo">
            <Landmark size={19} strokeWidth={2.2} />
          </div>
          <div>
            <div className="brand-name">{t('brand.name')}</div>
            <div className="brand-tagline">{t('brand.tagline')}</div>
          </div>
        </div>
      </div>

      <button type="button" className="btn btn-primary btn-block sidebar-cta" onClick={() => onNewEntry()}>
        <Plus size={17} /> {t('actions.newJournalEntry')}
      </button>

      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = screen === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`sidebar-link ${active ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              <Icon size={19} strokeWidth={active ? 2.4 : 2} />
              <span>{item.label}</span>
              {item.id === 'services' && openRequestsCount > 0 && (
                <span className="sidebar-badge">{openRequestsCount}</span>
              )}
              {item.id === 'notifications' && unreadNotifications > 0 && (
                <span className="sidebar-badge">{unreadNotifications}</span>
              )}
            </button>
          );
        })}
      </nav>

      <div style={{ marginBottom: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="muted" style={{ fontSize: '0.74rem', fontWeight: 700 }}>{t('actions.language')}</span>
        <LanguageToggle compact />
      </div>

      <div className="sidebar-footer">
        <button
          type="button"
          className="sidebar-user"
          onClick={() => onNavigate('profile')}
          style={{ textAlign: 'left', flex: 1 }}
        >
          <div className="avatar-pill">{initials}</div>
          <div className="sidebar-user-meta">
            <div className="sidebar-user-name">{profile.name}</div>
            <div className="sidebar-user-ward">{profile.ward}</div>
          </div>
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
        </button>
      </div>
    </aside>
  );
}
