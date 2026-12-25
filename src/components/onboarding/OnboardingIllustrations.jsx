import React from 'react';

export function JournalIllustration() {
  return (
    <svg viewBox="0 0 360 250" className="ob-svg" role="img" aria-label="Civic participation journal illustration">
      <defs>
        <linearGradient id="ob1-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#DBEAFE" />
        </linearGradient>
        <linearGradient id="ob1-navy" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0B2545" />
          <stop offset="100%" stopColor="#1565C0" />
        </linearGradient>
        <linearGradient id="ob1-sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <filter id="ob-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#0B2545" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* Soft backdrop shapes */}
      <circle cx="180" cy="126" r="98" fill="url(#ob1-bg)" />
      <circle cx="82" cy="70" r="14" fill="#38BDF8" fillOpacity="0.28" className="ob-float-slow" />
      <circle cx="286" cy="176" r="18" fill="#1565C0" fillOpacity="0.14" className="ob-float" />
      <circle cx="268" cy="56" r="6" fill="#0284C7" />
      <circle cx="96" cy="186" r="5" fill="#0B2545" fillOpacity="0.35" />

      {/* Back tilted page */}
      <rect x="116" y="42" width="144" height="168" rx="18" fill="#BFDBFE" transform="rotate(-6 188 126)" />

      {/* Main journal card */}
      <g filter="url(#ob-shadow)">
        <rect x="108" y="38" width="148" height="174" rx="18" fill="#FFFFFF" />
        <rect x="108" y="38" width="148" height="44" rx="18" fill="url(#ob1-navy)" />
        <rect x="108" y="64" width="148" height="18" fill="url(#ob1-navy)" />
        {/* Header bar details */}
        <circle cx="132" cy="60" r="9" fill="#38BDF8" fillOpacity="0.35" />
        <rect x="148" y="53" width="66" height="6" rx="3" fill="#FFFFFF" />
        <rect x="148" y="64" width="42" height="4.5" rx="2.25" fill="#BAE6FD" />

        {/* Checklist rows */}
        <rect x="126" y="102" width="16" height="16" rx="5" fill="url(#ob1-sky)" />
        <path d="M130 110l3 3 5-6" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="150" y="104" width="82" height="6" rx="3" fill="#0B2545" fillOpacity="0.82" />
        <rect x="150" y="114" width="54" height="4.5" rx="2.25" fill="#94A3B8" fillOpacity="0.65" />

        <rect x="126" y="132" width="16" height="16" rx="5" fill="url(#ob1-sky)" />
        <path d="M130 140l3 3 5-6" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="150" y="134" width="76" height="6" rx="3" fill="#0B2545" fillOpacity="0.72" />
        <rect x="150" y="144" width="62" height="4.5" rx="2.25" fill="#94A3B8" fillOpacity="0.65" />

        <rect x="126" y="162" width="16" height="16" rx="5" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.5" />
        <rect x="150" y="164" width="68" height="6" rx="3" fill="#0B2545" fillOpacity="0.55" />
        <rect x="150" y="174" width="46" height="4.5" rx="2.25" fill="#94A3B8" fillOpacity="0.55" />

        {/* Tag pill */}
        <rect x="126" y="190" width="44" height="12" rx="6" fill="#E0F2FE" />
        <rect x="176" y="190" width="38" height="12" rx="6" fill="#DBEAFE" />
      </g>

      {/* Floating pen pill card */}
      <g filter="url(#ob-shadow)" className="ob-float">
        <rect x="232" y="88" width="84" height="46" rx="14" fill="#FFFFFF" />
        <rect x="244" y="100" width="22" height="22" rx="7" fill="url(#ob1-sky)" />
        <path d="M251 115l8-8 2.5 2.5-8 8-3 .5z" fill="#FFFFFF" />
        <rect x="274" y="103" width="30" height="5.5" rx="2.75" fill="#0B2545" />
        <rect x="274" y="113" width="22" height="4.5" rx="2.25" fill="#38BDF8" />
      </g>

      {/* Floating bookmark badge */}
      <g filter="url(#ob-shadow)" className="ob-float-slow">
        <rect x="52" y="118" width="70" height="44" rx="14" fill="url(#ob1-navy)" />
        <path d="M74 132h10v18l-5-3.6-5 3.6z" fill="#38BDF8" />
        <rect x="91" y="135" width="20" height="4.5" rx="2.25" fill="#FFFFFF" />
        <rect x="91" y="144" width="14" height="4" rx="2" fill="#BAE6FD" />
      </g>
    </svg>
  );
}

export function ServicesIllustration() {
  return (
    <svg viewBox="0 0 360 250" className="ob-svg" role="img" aria-label="Government services and 311 tracking illustration">
      <defs>
        <linearGradient id="ob2-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#DBEAFE" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
        <linearGradient id="ob2-navy" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#071C36" />
          <stop offset="100%" stopColor="#1565C0" />
        </linearGradient>
        <linearGradient id="ob2-sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <filter id="ob2-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#0B2545" floodOpacity="0.14" />
        </filter>
      </defs>

      <circle cx="180" cy="126" r="98" fill="url(#ob2-bg)" />
      <circle cx="284" cy="70" r="14" fill="#38BDF8" fillOpacity="0.28" className="ob-float" />
      <circle cx="72" cy="176" r="16" fill="#0B2545" fillOpacity="0.1" className="ob-float-slow" />

      {/* Civic Hall Main Building */}
      <g filter="url(#ob2-shadow)">
        <rect x="96" y="102" width="168" height="90" rx="14" fill="#FFFFFF" />
        {/* Roof pediment */}
        <path d="M84 104L180 54l96 50z" fill="url(#ob2-navy)" />
        <circle cx="180" cy="84" r="9" fill="#38BDF8" fillOpacity="0.88" />
        {/* Columns */}
        <rect x="116" y="116" width="16" height="58" rx="6" fill="#DBEAFE" />
        <rect x="148" y="116" width="16" height="58" rx="6" fill="#DBEAFE" />
        <rect x="196" y="116" width="16" height="58" rx="6" fill="#DBEAFE" />
        <rect x="228" y="116" width="16" height="58" rx="6" fill="#DBEAFE" />
        {/* Center doorway */}
        <rect x="169" y="138" width="22" height="36" rx="8" fill="url(#ob2-navy)" />
        {/* Base steps */}
        <rect x="82" y="176" width="196" height="10" rx="5" fill="#1565C0" />
        <rect x="72" y="188" width="216" height="10" rx="5" fill="#0B2545" />
      </g>

      {/* Floating 311 Status Tracker Card */}
      <g filter="url(#ob2-shadow)" className="ob-float">
        <rect x="210" y="142" width="112" height="54" rx="14" fill="#FFFFFF" />
        <rect x="222" y="153" width="46" height="14" rx="7" fill="#E0F2FE" />
        <circle cx="231" cy="160" r="3" fill="#0284C7" />
        <rect x="238" y="158" width="22" height="4" rx="2" fill="#0284C7" />
        <rect x="222" y="175" width="88" height="7" rx="3.5" fill="#E2E8F0" />
        <rect x="222" y="175" width="64" height="7" rx="3.5" fill="url(#ob2-sky)" />
      </g>

      {/* Floating Verified Shield Badge */}
      <g filter="url(#ob2-shadow)" className="ob-float-slow">
        <rect x="44" y="88" width="76" height="46" rx="14" fill="url(#ob2-navy)" />
        <path d="M68 100l11 4v8c0 6.5-4.4 11.4-11 13.5-6.6-2.1-11-7-11-13.5v-8z" fill="url(#ob2-sky)" />
        <path d="M64 112l3 3 5.5-6" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="86" y="104" width="22" height="4.5" rx="2.25" fill="#FFFFFF" />
        <rect x="86" y="114" width="16" height="4" rx="2" fill="#BAE6FD" />
      </g>
    </svg>
  );
}

export function EngageIllustration() {
  return (
    <svg viewBox="0 0 360 250" className="ob-svg" role="img" aria-label="Civic engagement, representatives, and voting illustration">
      <defs>
        <linearGradient id="ob3-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#CFE4FA" />
        </linearGradient>
        <linearGradient id="ob3-navy" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0B2545" />
          <stop offset="100%" stopColor="#1565C0" />
        </linearGradient>
        <linearGradient id="ob3-sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <filter id="ob3-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#0B2545" floodOpacity="0.14" />
        </filter>
      </defs>

      <circle cx="180" cy="126" r="98" fill="url(#ob3-bg)" />
      <circle cx="76" cy="82" r="13" fill="#38BDF8" fillOpacity="0.3" className="ob-float-slow" />
      <circle cx="288" cy="166" r="16" fill="#1565C0" fillOpacity="0.16" className="ob-float" />

      {/* Center Ballot / Poll Card */}
      <g filter="url(#ob3-shadow)">
        <rect x="108" y="48" width="144" height="156" rx="20" fill="#FFFFFF" />
        <rect x="128" y="68" width="60" height="8" rx="4" fill="#0B2545" />
        <rect x="128" y="82" width="104" height="5" rx="2.5" fill="#94A3B8" fillOpacity="0.55" />

        {/* Live poll bars */}
        <rect x="128" y="102" width="104" height="22" rx="8" fill="#EFF6FF" />
        <rect x="128" y="102" width="76" height="22" rx="8" fill="url(#ob3-sky)" />
        <rect x="138" y="110.5" width="38" height="5" rx="2.5" fill="#FFFFFF" />

        <rect x="128" y="132" width="104" height="22" rx="8" fill="#EFF6FF" />
        <rect x="128" y="132" width="48" height="22" rx="8" fill="url(#ob3-navy)" />
        <rect x="138" y="140.5" width="28" height="5" rx="2.5" fill="#BAE6FD" />

        <rect x="128" y="162" width="104" height="22" rx="8" fill="#EFF6FF" />
        <rect x="128" y="162" width="62" height="22" rx="8" fill="#60A5FA" />
        <rect x="138" y="170.5" width="34" height="5" rx="2.5" fill="#FFFFFF" />
      </g>

      {/* Floating community avatar cluster */}
      <g filter="url(#ob3-shadow)" className="ob-float">
        <rect x="44" y="128" width="94" height="50" rx="15" fill="url(#ob3-navy)" />
        <circle cx="68" cy="153" r="12" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="88" cy="153" r="12" fill="#1565C0" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="108" cy="153" r="12" fill="#60A5FA" stroke="#FFFFFF" strokeWidth="2" />
        <path d="M104 153h8M108 149v8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Floating Vote Check Card */}
      <g filter="url(#ob3-shadow)" className="ob-float-slow">
        <rect x="224" y="74" width="92" height="48" rx="14" fill="#FFFFFF" />
        <circle cx="248" cy="98" r="13" fill="url(#ob3-sky)" />
        <path d="M242.5 98l3.5 3.5 7-7" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="268" y="90" width="36" height="5.5" rx="2.75" fill="#0B2545" />
        <rect x="268" y="100" width="26" height="4.5" rx="2.25" fill="#38BDF8" />
      </g>
    </svg>
  );
}
