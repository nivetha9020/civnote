import React from 'react';
import { Languages } from 'lucide-react';
import { useCivic } from '../../context/CivicContext';

export function LanguageToggle({ compact = false }) {
  const { language, setLanguage, toggleLanguage, t } = useCivic();

  if (compact) {
    return (
      <button
        type="button"
        className="lang-pill-btn"
        onClick={toggleLanguage}
        aria-label={t('actions.switchLanguage')}
        title={language === 'en' ? 'Switch to தமிழ்' : 'Switch to English'}
      >
        <Languages size={14} />
        <span>{language === 'en' ? 'தமிழ்' : 'EN'}</span>
      </button>
    );
  }

  return (
    <div className="lang-segmented" role="group" aria-label={t('actions.language')}>
      <button
        type="button"
        className={`lang-option ${language === 'en' ? 'active' : ''}`}
        onClick={() => setLanguage('en')}
      >
        English
      </button>
      <button
        type="button"
        className={`lang-option ${language === 'ta' ? 'active' : ''}`}
        onClick={() => setLanguage('ta')}
      >
        தமிழ்
      </button>
    </div>
  );
}
