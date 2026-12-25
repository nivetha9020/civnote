import React from 'react';

export function TopicIllustration({ kind = 'town-hall', compact = false }) {
  const cls = compact ? 'explore-svg explore-svg-compact' : 'explore-svg';

  if (kind === 'voting') {
    return (
      <svg viewBox="0 0 320 180" className={cls} aria-hidden="true">
        <defs>
          <linearGradient id="ti-v-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0B2545" />
            <stop offset="100%" stopColor="#1565C0" />
          </linearGradient>
          <linearGradient id="ti-v-sky" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <rect width="320" height="180" rx="16" fill="url(#ti-v-bg)" />
        <circle cx="270" cy="40" r="68" fill="#38BDF8" fillOpacity="0.16" />
        <circle cx="48" cy="156" r="54" fill="#60A5FA" fillOpacity="0.14" />
        <rect x="92" y="76" width="136" height="74" rx="14" fill="#FFFFFF" fillOpacity="0.96" />
        <rect x="118" y="88" width="84" height="9" rx="4.5" fill="#0B2545" />
        <rect x="128" y="34" width="64" height="60" rx="10" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2.5" />
        <circle cx="160" cy="64" r="15" fill="url(#ti-v-sky)" />
        <path d="M153 64l5 5 10-10" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="116" y="114" width="88" height="7" rx="3.5" fill="#CBD5E1" />
        <rect x="132" y="128" width="56" height="7" rx="3.5" fill="#38BDF8" />
      </svg>
    );
  }

  if (kind === 'street-311') {
    return (
      <svg viewBox="0 0 320 180" className={cls} aria-hidden="true">
        <defs>
          <linearGradient id="ti-s-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <rect width="320" height="180" rx="16" fill="url(#ti-s-bg)" />
        <circle cx="56" cy="36" r="64" fill="#FFFFFF" fillOpacity="0.16" />
        <rect x="52" y="118" width="216" height="24" rx="12" fill="#0B2545" fillOpacity="0.88" />
        <rect x="78" y="128" width="26" height="4" rx="2" fill="#BAE6FD" />
        <rect x="126" y="128" width="26" height="4" rx="2" fill="#BAE6FD" />
        <rect x="174" y="128" width="26" height="4" rx="2" fill="#BAE6FD" />
        <rect x="222" y="128" width="20" height="4" rx="2" fill="#BAE6FD" />
        <rect x="110" y="34" width="12" height="86" rx="6" fill="#0B2545" />
        <path d="M116 36h48" stroke="#0B2545" strokeWidth="9" strokeLinecap="round" />
        <circle cx="164" cy="48" r="14" fill="#FFFFFF" />
        <circle cx="164" cy="48" r="24" fill="#FFFFFF" fillOpacity="0.22" />
        <rect x="196" y="64" width="76" height="44" rx="12" fill="#FFFFFF" />
        <rect x="208" y="76" width="38" height="6" rx="3" fill="#0B2545" />
        <rect x="208" y="88" width="52" height="6" rx="3" fill="#0284C7" />
      </svg>
    );
  }

  if (kind === 'records') {
    return (
      <svg viewBox="0 0 320 180" className={cls} aria-hidden="true">
        <defs>
          <linearGradient id="ti-r-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E3A8A" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
        <rect width="320" height="180" rx="16" fill="url(#ti-r-bg)" />
        <circle cx="268" cy="146" r="76" fill="#93C5FD" fillOpacity="0.22" />
        <rect x="82" y="42" width="110" height="106" rx="14" fill="#BFDBFE" transform="rotate(-7 137 95)" />
        <rect x="108" y="34" width="120" height="114" rx="14" fill="#FFFFFF" />
        <rect x="126" y="54" width="56" height="8" rx="4" fill="#0B2545" />
        <rect x="126" y="72" width="84" height="6" rx="3" fill="#CBD5E1" />
        <rect x="126" y="86" width="74" height="6" rx="3" fill="#CBD5E1" />
        <rect x="126" y="100" width="80" height="6" rx="3" fill="#CBD5E1" />
        <rect x="126" y="118" width="46" height="14" rx="7" fill="#E0F2FE" />
        <circle cx="222" cy="118" r="24" fill="#0B2545" stroke="#FFFFFF" strokeWidth="4" />
        <circle cx="219" cy="115" r="8" fill="none" stroke="#38BDF8" strokeWidth="2.8" />
        <path d="M225 121l6 6" stroke="#38BDF8" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === 'community') {
    return (
      <svg viewBox="0 0 320 180" className={cls} aria-hidden="true">
        <defs>
          <linearGradient id="ti-c-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0369A1" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </linearGradient>
        </defs>
        <rect width="320" height="180" rx="16" fill="url(#ti-c-bg)" />
        <circle cx="160" cy="96" r="82" fill="#FFFFFF" fillOpacity="0.14" />
        <rect x="64" y="96" width="192" height="52" rx="22" fill="#0B2545" fillOpacity="0.92" />
        <circle cx="112" cy="78" r="22" fill="#E0F2FE" stroke="#FFFFFF" strokeWidth="3" />
        <circle cx="160" cy="66" r="26" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="3" />
        <circle cx="208" cy="78" r="22" fill="#DBEAFE" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="92" y="114" width="40" height="8" rx="4" fill="#38BDF8" />
        <rect x="140" y="114" width="40" height="8" rx="4" fill="#FFFFFF" />
        <rect x="188" y="114" width="40" height="8" rx="4" fill="#7DD3FC" />
      </svg>
    );
  }

  if (kind === 'transit') {
    return (
      <svg viewBox="0 0 320 180" className={cls} aria-hidden="true">
        <defs>
          <linearGradient id="ti-t-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0B2545" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
        </defs>
        <rect width="320" height="180" rx="16" fill="url(#ti-t-bg)" />
        <path d="M24 134h272" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" strokeOpacity="0.6" />
        <rect x="68" y="54" width="184" height="72" rx="20" fill="#FFFFFF" />
        <rect x="84" y="70" width="42" height="28" rx="8" fill="#E0F2FE" />
        <rect x="136" y="70" width="42" height="28" rx="8" fill="#E0F2FE" />
        <rect x="188" y="70" width="46" height="28" rx="8" fill="#BAE6FD" />
        <circle cx="104" cy="128" r="14" fill="#0B2545" stroke="#FFFFFF" strokeWidth="4" />
        <circle cx="216" cy="128" r="14" fill="#0B2545" stroke="#FFFFFF" strokeWidth="4" />
        <rect x="84" y="106" width="152" height="6" rx="3" fill="#0284C7" />
      </svg>
    );
  }

  // Default: town-hall / budget
  return (
    <svg viewBox="0 0 320 180" className={cls} aria-hidden="true">
      <defs>
        <linearGradient id="ti-h-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#071C36" />
          <stop offset="55%" stopColor="#0F3E7A" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" rx="16" fill="url(#ti-h-bg)" />
      <circle cx="264" cy="36" r="64" fill="#FFFFFF" fillOpacity="0.14" />
      <path d="M68 78L160 32l92 46z" fill="#FFFFFF" />
      <rect x="82" y="78" width="156" height="60" rx="10" fill="#E0F2FE" />
      <rect x="98" y="88" width="16" height="40" rx="6" fill="#0B2545" />
      <rect x="130" y="88" width="16" height="40" rx="6" fill="#1565C0" />
      <rect x="174" y="88" width="16" height="40" rx="6" fill="#1565C0" />
      <rect x="206" y="88" width="16" height="40" rx="6" fill="#0B2545" />
      <rect x="64" y="136" width="192" height="12" rx="6" fill="#FFFFFF" />
    </svg>
  );
}
