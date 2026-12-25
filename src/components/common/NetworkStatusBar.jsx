import React from 'react';
import { Wifi, WifiOff, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useCivic } from '../../context/CivicContext';

export function NetworkStatusBar() {
  const {
    isOnline,
    isSyncing,
    pendingChanges,
    lastSyncedAt,
    syncNow,
    language
  } = useCivic();

  const isTa = language === 'ta';

  const formatSyncTime = (iso) => {
    if (!iso) return isTa ? 'இன்னும் ஒத்திசைக்கப்படவில்லை' : 'Not synced yet';
    try {
      return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  };

  if (isSyncing) {
    return (
      <div className="net-bar net-bar-syncing" role="status" aria-live="polite">
        <div className="net-bar-info">
          <RefreshCw size={15} className="spin-icon" />
          <span>
            {isTa
              ? 'ஆஃப்லைன் மாற்றங்கள் ஒத்திசைக்கப்படுகின்றன...'
              : 'Synchronizing saved changes...'}
          </span>
        </div>
      </div>
    );
  }

  if (!isOnline) {
    return (
      <div className="net-bar net-bar-offline" role="status" aria-live="polite">
        <div className="net-bar-info">
          <WifiOff size={15} />
          <span>
            {isTa
              ? 'ஆஃப்லைன் பயன்முறை: சேமித்த தலைப்புகள் மற்றும் நாட்குறிப்பை அணுகலாம்.'
              : 'Offline mode: saved topics, checklists & journal remain available.'}
          </span>
        </div>
        {pendingChanges > 0 && (
          <span className="net-pending-pill">
            {pendingChanges} {isTa ? 'காத்திருப்பில்' : 'pending sync'}
          </span>
        )}
      </div>
    );
  }

  if (pendingChanges > 0) {
    return (
      <div className="net-bar net-bar-pending" role="status" aria-live="polite">
        <div className="net-bar-info">
          <Wifi size={15} />
          <span>
            {isTa
              ? `${pendingChanges} மாற்றங்கள் ஒத்திசைக்கத் தயார்.`
              : `Back online · ${pendingChanges} local ${pendingChanges === 1 ? 'change' : 'changes'} ready to sync.`}
          </span>
        </div>
        <button type="button" className="btn btn-primary btn-sm" style={{ height: 30, fontSize: '0.75rem' }} onClick={syncNow}>
          <RefreshCw size={12} /> {isTa ? 'ஒத்திசை' : 'Sync Now'}
        </button>
      </div>
    );
  }

  return (
    <div className="net-bar net-bar-online" role="status" aria-live="polite">
      <div className="net-bar-info">
        <span className="net-online-dot" aria-hidden="true" />
        <CheckCircle2 size={14} color="var(--success)" />
        <span>
          {isTa
            ? `ஆன்லைன் · கடைசி ஒத்திசைவு ${formatSyncTime(lastSyncedAt)}`
            : `Online · All data synced locally (${formatSyncTime(lastSyncedAt)})`}
        </span>
      </div>
      <button type="button" className="net-sync-link" onClick={syncNow}>
        <RefreshCw size={12} /> {isTa ? 'புதுப்பி' : 'Sync'}
      </button>
    </div>
  );
}
