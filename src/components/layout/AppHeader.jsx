import React from 'react';
import { Landmark, Sun, Moon, Search, Bell } from 'lucide-react';
import { useCivic } from '../../context/CivicContext';
import { LanguageToggle } from '../common';

export function AppHeader({ profile, initials, theme, onToggleTheme, onNavigate, unreadNotifications = 0 }) {
  const { t } = useCivic();
  return (
    <header className="mobile-header">
      <button type="button" className="brand-mark" onClick={() => onNavigate('home')}>
        <div className="brand-logo">
          <Landmark size={18} strokeWidth={2.2} />
        </div>
        <div style={{ textAlign: 'left' }}>
          <div className="brand-name">{t('brand.name')}</div>
          <div className="brand-tagline">{profile.ward}</div>
        </div>
      </button>

      <div className="header-actions">
        <LanguageToggle compact />
        <button
          type="button"
          className="icon-btn"
          onClick={() => onNavigate('search')}
          aria-label={t('nav.search')}
        >
          <Search size={17} />
        </button>
        <button
          type="button"
          className="icon-btn"
          style={{ position: 'relative' }}
          onClick={() => onNavigate('notifications')}
          aria-label="Open notification centre"
        >
          <Bell size={17} />
          {unreadNotifications > 0 && (
            <span className="header-bell-dot">{unreadNotifications}</span>
          )}
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
        </button>
        <button
          type="button"
          className="avatar-pill"
          onClick={() => onNavigate('profile')}
          aria-label="Open profile"
        >
          {initials}
        </button>
      </div>
    </header>
  );
}
