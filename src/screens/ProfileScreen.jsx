import React, { useEffect, useState } from 'react';
import {
  Award,
  Sun,
  Moon,
  Download,
  Upload,
  RotateCcw,
  Save,
  BookOpen,
  AlertTriangle,
  Vote,
  Users,
  CheckCircle2,
  FileSignature,
  Sparkles,
  LogOut,
  UserPlus,
  Languages,
  Wifi,
  WifiOff,
  RefreshCw,
  HardDrive,
  Shield,
  Bell,
  Lock,
  EyeOff,
  Bookmark,
  ClipboardCheck
} from 'lucide-react';
import { useCivic } from '../context/CivicContext';
import { JOURNAL_CATEGORIES, VOTER_CHECKLIST_ITEMS } from '../data/civicData';
import { LanguageToggle } from '../components/common';

export default function ProfileScreen({ authSession, onSignOut, onReplayOnboarding }) {
  const {
    profile,
    theme,
    t,
    isOnline,
    isSyncing,
    pendingChanges,
    lastSyncedAt,
    offlineCachedAt,
    syncNow,
    refreshOfflineCache,
    importJournalJson,
    storageUsageKB = 0,
    storageError,
    entries,
    requests,
    rsvpedEventIds,
    voterChecks,
    signedPetitionIds,
    savedServiceIds = [],
    bookmarkedTopicIds = [],
    reminders = [],
    requirementChecks = {},
    updateProfile,
    toggleTheme,
    exportJournalMarkdown,
    exportJournalJson,
    resetDemoData
  } = useCivic();

  const [form, setForm] = useState(profile);
  const [confirmReset, setConfirmReset] = useState(false);
  const [importError, setImportError] = useState('');

  useEffect(() => {
    setForm(profile);
  }, [profile]);

  const totalActions = entries.reduce(
    (s, e) => s + (e.checklist || []).filter((c) => c.done).length,
    0
  );
  const completedReqs = Object.values(requirementChecks).reduce(
    (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
    0
  );
  const activeReminders = reminders.filter((r) => !r.done).length;
  const savedTotal =
    savedServiceIds.length +
    bookmarkedTopicIds.length +
    entries.filter((e) => e.bookmarked).length;

  const toggleSetting = (key, defaultVal = true) => {
    const current = profile[key] ?? defaultVal;
    updateProfile({ [key]: !current });
  };

  const goalPct = Math.min(100, Math.round((entries.length / (Number(profile.yearlyGoal) || 24)) * 100));

  const achievements = [
    {
      id: 'first-note',
      title: 'Civic Chronicler',
      desc: 'Logged 3+ journal entries',
      icon: BookOpen,
      unlocked: entries.length >= 3
    },
    {
      id: 'reporter',
      title: 'Neighborhood Steward',
      desc: 'Submitted 2+ 311 requests',
      icon: AlertTriangle,
      unlocked: requests.length >= 2
    },
    {
      id: 'town-hall',
      title: 'Town Hall Regular',
      desc: 'RSVP to 2+ public events',
      icon: Users,
      unlocked: rsvpedEventIds.length >= 2
    },
    {
      id: 'voter-ready',
      title: 'Voter Ready',
      desc: 'Completed 50%+ voter checklist',
      icon: Vote,
      unlocked: voterChecks.length >= Math.ceil(VOTER_CHECKLIST_ITEMS.length / 2)
    },
    {
      id: 'petitioner',
      title: 'Community Voice',
      desc: 'Endorsed a local petition',
      icon: FileSignature,
      unlocked: signedPetitionIds.length >= 1
    },
    {
      id: 'action-taker',
      title: 'Follow-Through Pro',
      desc: 'Completed 4+ journal action items',
      icon: CheckCircle2,
      unlocked: totalActions >= 4
    }
  ];

  const categoryCounts = JOURNAL_CATEGORIES.map((cat) => ({
    ...cat,
    count: entries.filter((e) => e.category === cat.id).length
  })).sort((a, b) => b.count - a.count);

  const maxCatCount = Math.max(1, ...categoryCounts.map((c) => c.count));

  const initials = profile.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({
      name: form.name.trim() || profile.name,
      city: form.city.trim() || profile.city,
      ward: form.ward.trim() || profile.ward,
      neighborhood: form.neighborhood.trim() || profile.neighborhood,
      yearlyGoal: Math.max(1, Number(form.yearlyGoal) || 24)
    });
  };

  return (
    <div>
      <div className="page-intro">
        <div className="page-eyebrow">{t('profile.eyebrow')}</div>
        <h1 className="page-title">{t('profile.title')}</h1>
        <p className="page-subtitle">{t('profile.subtitle')}</p>
      </div>

      {/* Profile Summary Banner */}
      <section className="card" style={{ marginBottom: 18 }}>
        <div className="row-between" style={{ flexWrap: 'wrap', gap: 14 }}>
          <div className="row-wrap" style={{ gap: 14 }}>
            <div className="rep-avatar" style={{ width: 64, height: 64, fontSize: '1.3rem', borderRadius: 18 }}>
              {initials}
            </div>
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 700 }}>
                {profile.name}
              </h2>
              <div className="muted">
                {profile.hideDetails ? 'Location hidden (Privacy enabled)' : `${profile.neighborhood} · ${profile.ward} · ${profile.city}`}
              </div>
              {!profile.hideDetails && profile.email && (
                <div className="muted" style={{ fontSize: '0.76rem', marginTop: 2 }}>
                  {profile.email}
                </div>
              )}
              <div className="row-wrap" style={{ marginTop: 8 }}>
                <span className="badge badge-navy">
                  {authSession?.isGuest ? t('profile.guestMode') : t('profile.signedIn')}
                </span>
                <span className="badge badge-teal">{entries.length} Notes</span>
                <span className="badge badge-warm">{requests.length} 311 Tickets</span>
                <span className="badge badge-success">{totalActions} Actions Done</span>
              </div>
            </div>
          </div>

          <div className="row-wrap">
            {onSignOut && authSession?.isGuest && (
              <button type="button" className="btn btn-primary" onClick={() => onSignOut('register')}>
                <UserPlus size={16} /> {t('actions.createAccount')}
              </button>
            )}
            {onSignOut && (
              <button type="button" className="btn btn-secondary" onClick={() => onSignOut('login')}>
                <LogOut size={16} /> {authSession?.isGuest ? t('actions.signIn') : t('actions.signOut')}
              </button>
            )}
          </div>
        </div>

        {/* Rich Participation Statistics Row */}
        <div className="profile-stat-grid">
          <div className="profile-stat-tile">
            <BookOpen size={16} color="var(--primary)" />
            <strong>{entries.length}</strong>
            <span>Journal Entries</span>
          </div>
          <div className="profile-stat-tile">
            <Bookmark size={16} color="var(--primary)" />
            <strong>{savedTotal}</strong>
            <span>Saved Items</span>
          </div>
          <div className="profile-stat-tile">
            <ClipboardCheck size={16} color="var(--primary)" />
            <strong>{completedReqs}</strong>
            <span>Reqs Checked</span>
          </div>
          <div className="profile-stat-tile">
            <Bell size={16} color="var(--primary)" />
            <strong>{activeReminders}</strong>
            <span>Active Reminders</span>
          </div>
        </div>

        <div className="divider" />
        <div className="row-between" style={{ marginBottom: 6 }}>
          <span style={{ fontSize: '0.84rem', fontWeight: 700 }}>
            {t('profile.annualGoal')} ({entries.length} / {profile.yearlyGoal})
          </span>
          <span style={{ fontSize: '0.84rem', fontWeight: 800, color: 'var(--primary)' }}>{goalPct}%</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${goalPct}%` }} />
        </div>
      </section>

      {/* Appearance & Language Settings */}
      <section className="grid-2 section-block">
        <div className="card stack-sm">
          <h2 className="section-title">
            {theme === 'light' ? <Sun size={18} color="var(--primary)" /> : <Moon size={18} color="var(--primary)" />}
            Theme Appearance
          </h2>
          <p className="muted" style={{ lineHeight: 1.48 }}>
            Switch between crisp light navy/white mode and comfortable midnight dark mode.
          </p>
          <div className="lang-segmented" role="group" aria-label="Theme mode">
            <button
              type="button"
              className={`lang-option ${theme === 'light' ? 'active' : ''}`}
              onClick={() => (theme !== 'light' ? toggleTheme() : null)}
            >
              <Sun size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
              Light
            </button>
            <button
              type="button"
              className={`lang-option ${theme === 'dark' ? 'active' : ''}`}
              onClick={() => (theme !== 'dark' ? toggleTheme() : null)}
            >
              <Moon size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
              Dark
            </button>
          </div>
        </div>

        <div className="card stack-sm">
          <h2 className="section-title">
            <Languages size={18} color="var(--primary)" /> {t('profile.languageTitle')}
          </h2>
          <p className="muted" style={{ lineHeight: 1.48 }}>
            {t('profile.languageDesc')}
          </p>
          <LanguageToggle />
        </div>
      </section>

      {/* Functional Notification & Privacy Controls */}
      <section className="grid-2 section-block">
        {/* Notification Controls */}
        <div className="card stack-sm">
          <div className="row-between">
            <h2 className="section-title">
              <Bell size={18} color="var(--primary)" /> Notification Controls
            </h2>
            <span className={`badge ${(profile.notifications ?? true) ? 'badge-success' : 'badge-neutral'}`}>
              {(profile.notifications ?? true) ? 'Active' : 'Muted'}
            </span>
          </div>

          <SettingSwitch
            label="Enable Alerts & Badges"
            desc="Show unread reminder counts in the header and sidebar."
            checked={profile.notifications ?? true}
            onChange={() => toggleSetting('notifications', true)}
          />
          <SettingSwitch
            label="Public Meeting Reminders"
            desc="Keep alerts active for town halls and council hearings."
            checked={profile.meetingAlerts ?? true}
            disabled={!(profile.notifications ?? true)}
            onChange={() => toggleSetting('meetingAlerts', true)}
          />
          <SettingSwitch
            label="Election & Deadline Alerts"
            desc="Highlight upcoming voter registration and comment deadlines."
            checked={profile.deadlineAlerts ?? true}
            disabled={!(profile.notifications ?? true)}
            onChange={() => toggleSetting('deadlineAlerts', true)}
          />
          <SettingSwitch
            label="311 Ticket Status Alerts"
            desc="Notify when reported neighborhood requests change status."
            checked={profile.ticketAlerts ?? true}
            disabled={!(profile.notifications ?? true)}
            onChange={() => toggleSetting('ticketAlerts', true)}
          />
        </div>

        {/* Privacy Controls */}
        <div className="card stack-sm">
          <div className="row-between">
            <h2 className="section-title">
              <Shield size={18} color="var(--primary)" /> Privacy Controls
            </h2>
            <span className="badge badge-teal">
              <Lock size={11} /> Local-First
            </span>
          </div>

          <div className="field" style={{ marginBottom: 4 }}>
            <label htmlFor="p-privacy">Default Journal Privacy</label>
            <select
              id="p-privacy"
              className="select"
              value={profile.defaultPrivacy || 'Private'}
              onChange={(e) => updateProfile({ defaultPrivacy: e.target.value })}
            >
              <option value="Private">Private (Only on this device)</option>
              <option value="Local Only">Local Only (Exclude from backups)</option>
              <option value="Shareable Draft">Shareable Draft (Ready to export)</option>
            </select>
          </div>

          <SettingSwitch
            label="Hide Email & Ward Details"
            desc="Mask email and neighborhood address on the profile summary."
            icon={EyeOff}
            checked={Boolean(profile.hideDetails)}
            onChange={() => toggleSetting('hideDetails', false)}
          />
          <SettingSwitch
            label="Strict Offline-Only Mode"
            desc="Keep civic records strictly inside your browser storage."
            checked={profile.offlineOnly ?? true}
            onChange={() => toggleSetting('offlineOnly', true)}
          />
          <SettingSwitch
            label="Anonymous Usage Analytics"
            desc="Opt out of sending any diagnostic telemetry."
            checked={!(profile.analyticsOptOut ?? true)}
            onChange={() => toggleSetting('analyticsOptOut', true)}
          />
        </div>
      </section>

      <div className="grid-2">
        {/* Category Breakdown Chart */}
        <section className="section-block card">
          <div className="section-head">
            <h2 className="section-title">Journal Activity by Category</h2>
          </div>
          <div className="stack-sm">
            {categoryCounts.map((cat) => (
              <div key={cat.id}>
                <div className="row-between" style={{ marginBottom: 4, fontSize: '0.82rem' }}>
                  <span style={{ fontWeight: 600 }}>{cat.label}</span>
                  <span className="muted">{cat.count}</span>
                </div>
                <div className="progress-track" style={{ height: 9 }}>
                  <div
                    className="progress-fill"
                    style={{
                      width: `${(cat.count / maxCatCount) * 100}%`,
                      background: cat.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Civic Milestone Badges */}
        <section className="section-block card">
          <div className="section-head">
            <h2 className="section-title">
              <Award size={17} color="var(--primary)" /> Civic Milestones
            </h2>
            <span className="muted">
              {achievements.filter((a) => a.unlocked).length}/{achievements.length} unlocked
            </span>
          </div>
          <div className="achievement-grid">
            {achievements.map((a) => {
              const Icon = a.icon;
              return (
                <div key={a.id} className={`achievement-card ${a.unlocked ? 'unlocked' : ''}`}>
                  <div className="achievement-icon">
                    <Icon size={17} />
                  </div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700 }}>{a.title}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', lineHeight: 1.35 }}>
                    {a.desc}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Edit Resident Profile */}
      <section className="card section-block">
        <div className="section-head">
          <h2 className="section-title">Resident Profile & District Settings</h2>
        </div>
        <form onSubmit={handleSave}>
          <div className="field-row">
            <div className="field">
              <label htmlFor="p-name">Full Name</label>
              <input
                id="p-name"
                className="input"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              />
            </div>
            <div className="field">
              <label htmlFor="p-city">Municipality / City</label>
              <input
                id="p-city"
                className="input"
                value={form.city}
                onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
              />
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="p-ward">Ward / District</label>
              <input
                id="p-ward"
                className="input"
                value={form.ward}
                onChange={(e) => setForm((p) => ({ ...p, ward: e.target.value }))}
              />
            </div>
            <div className="field">
              <label htmlFor="p-hood">Neighborhood</label>
              <input
                id="p-hood"
                className="input"
                value={form.neighborhood}
                onChange={(e) => setForm((p) => ({ ...p, neighborhood: e.target.value }))}
              />
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="p-goal">Annual Journal Entry Goal</label>
              <input
                id="p-goal"
                type="number"
                min={1}
                max={365}
                className="input"
                value={form.yearlyGoal}
                onChange={(e) => setForm((p) => ({ ...p, yearlyGoal: e.target.value }))}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary">
            <Save size={15} /> Save Profile Settings
          </button>
        </form>
      </section>

      {/* Data & Export */}
      <section className="card">
        <div className="section-head">
          <h2 className="section-title">
            {isOnline ? <Wifi size={18} color="var(--success)" /> : <WifiOff size={18} color="var(--warning)" />}
            Offline Mode &amp; Sync Status
          </h2>
          <span className={`badge ${isOnline ? 'badge-success' : 'badge-warning'}`}>
            {isOnline ? 'Online' : 'Offline'}
          </span>
        </div>

        <div className="fact-grid" style={{ marginBottom: 14 }}>
          <div className="card fact-card" style={{ background: 'var(--surface-muted)', border: 'none' }}>
            <div className="fact-value">{pendingChanges}</div>
            <div className="fact-label">Pending Changes</div>
          </div>
          <div className="card fact-card" style={{ background: 'var(--surface-muted)', border: 'none' }}>
            <div className="fact-value">{entries.length}</div>
            <div className="fact-label">Cached Notes</div>
          </div>
          <div className="card fact-card" style={{ background: 'var(--surface-muted)', border: 'none' }}>
            <div className="fact-value">
              {lastSyncedAt
                ? new Date(lastSyncedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                : '—'}
            </div>
            <div className="fact-label">Last Synced</div>
          </div>
        </div>

        <p className="muted" style={{ marginBottom: 14, lineHeight: 1.5 }}>
          Important civic guides, government services, saved collections, checklists, reminders, and journal notes are cached locally for offline access.
          {offlineCachedAt && (
            <>
              {' '}Cache updated:{' '}
              <strong>{new Date(offlineCachedAt).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</strong>.
            </>
          )}
        </p>

        {(importError || storageError) && (
          <div className="auth-alert" role="alert">
            <AlertTriangle size={15} />
            <span>{importError || storageError}</span>
          </div>
        )}

        <div className="row-wrap">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            disabled={isSyncing}
            onClick={syncNow}
          >
            <RefreshCw size={14} className={isSyncing ? 'spin-icon' : ''} />
            {isSyncing ? 'Syncing...' : 'Sync Now'}
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={refreshOfflineCache}
          >
            <HardDrive size={14} /> Refresh Offline Cache
          </button>
          {onReplayOnboarding && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={onReplayOnboarding}>
              <Sparkles size={14} /> {t('profile.viewTour')}
            </button>
          )}
          <button type="button" className="btn btn-secondary btn-sm" onClick={exportJournalMarkdown}>
            <Download size={14} /> Export Journal (MD)
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={exportJournalJson}>
            <Download size={14} /> Backup Data (JSON)
          </button>
          <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
            <Upload size={14} /> Import Backup (JSON)
            <input
              type="file"
              accept=".json,application/json"
              hidden
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => {
                  const res = importJournalJson(String(reader.result || ''));
                  setImportError(res?.ok ? '' : res?.error || 'Could not import file.');
                };
                reader.onerror = () => setImportError('Failed to read the selected file.');
                reader.readAsText(file);
                e.target.value = '';
              }}
            />
          </label>
          {storageUsageKB > 0 && (
            <span className="badge badge-neutral">Storage: {storageUsageKB} KB</span>
          )}
          {!confirmReset ? (
            <button type="button" className="btn btn-danger btn-sm" onClick={() => setConfirmReset(true)}>
              <RotateCcw size={14} /> Reset Demo Data
            </button>
          ) : (
            <div className="row-wrap">
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => {
                  resetDemoData();
                  setConfirmReset(false);
                }}
              >
                Confirm Reset
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setConfirmReset(false)}>
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function SettingSwitch({ label, desc, checked, onChange, disabled = false }) {
  return (
    <button
      type="button"
      className={`setting-row ${disabled ? 'is-disabled' : ''}`}
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={onChange}
    >
      <div style={{ textAlign: 'left', flex: 1 }}>
        <div className="setting-label">{label}</div>
        <div className="setting-desc">{desc}</div>
      </div>
      <span className={`toggle-track ${checked ? 'on' : ''}`} aria-hidden="true">
        <span className="toggle-thumb" />
      </span>
    </button>
  );
}
