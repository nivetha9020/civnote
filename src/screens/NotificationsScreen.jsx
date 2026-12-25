import React, { useMemo, useState } from 'react';
import {
  Bell,
  Plus,
  Check,
  CheckCheck,
  Pencil,
  Trash2,
  Calendar,
  Clock,
  HardDrive,
  AlertCircle,
  MapPin
} from 'lucide-react';
import { useCivic } from '../context/CivicContext';
import {
  CIVIC_DEADLINES,
  CIVIC_EVENTS,
  formatShortDate,
  daysUntil
} from '../data/civicData';
import { PageHeader, EmptyState } from '../components/common';

const REMINDER_CATEGORIES = [
  'Civic Task',
  'Public Hearing',
  '311 Follow-up',
  'Election',
  'Gov Service',
  'Community Event'
];

const EMPTY_FORM = {
  id: null,
  title: '',
  date: new Date().toISOString().slice(0, 10),
  time: '09:00',
  category: 'Civic Task',
  priority: 'Medium',
  notes: ''
};

export default function NotificationsScreen({ onNavigate }) {
  const {
    reminders = [],
    rsvpedEventIds = [],
    addReminder,
    updateReminder,
    deleteReminder,
    toggleReminderDone,
    markAllRemindersRead,
    t
  } = useCivic();

  const [filter, setFilter] = useState('all');
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const unreadCount = reminders.filter((r) => !r.read && !r.done).length;
  const upcomingCount = reminders.filter((r) => !r.done).length;
  const completedCount = reminders.filter((r) => r.done).length;

  const sortedReminders = useMemo(() => {
    return [...reminders]
      .filter((r) => {
        if (filter === 'upcoming') return !r.done;
        if (filter === 'unread') return !r.read && !r.done;
        if (filter === 'completed') return r.done;
        return true;
      })
      .sort((a, b) => {
        if (a.done !== b.done) return a.done ? 1 : -1;
        return `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`);
      });
  }, [reminders, filter]);

  const openNewForm = (prefill = null) => {
    setForm({
      ...EMPTY_FORM,
      date: new Date().toISOString().slice(0, 10),
      ...(prefill || {})
    });
    setFormError('');
    setFormOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openEditForm = (item) => {
    setForm({
      id: item.id,
      title: item.title,
      date: item.date,
      time: item.time || '09:00',
      category: item.category || 'Civic Task',
      priority: item.priority || 'Medium',
      notes: item.notes || ''
    });
    setFormError('');
    setFormOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setFormError('Please enter a reminder title.');
      return;
    }
    if (!form.date) {
      setFormError('Please select a date.');
      return;
    }

    if (form.id) {
      updateReminder(form.id, {
        title: form.title.trim(),
        date: form.date,
        time: form.time || '09:00',
        category: form.category,
        priority: form.priority,
        notes: form.notes.trim()
      });
    } else {
      addReminder(form);
    }

    setFormOpen(false);
    setForm(EMPTY_FORM);
    setFormError('');
  };

  const priorityClass = (p) =>
    p === 'High' ? 'badge-danger' : p === 'Low' ? 'badge-neutral' : 'badge-warning';

  // Upcoming civic activities combined from deadlines & RSVP'd / upcoming events
  const upcomingActivities = useMemo(() => {
    const items = [];
    CIVIC_DEADLINES.forEach((dl) => {
      items.push({
        id: `act-${dl.id}`,
        title: dl.title,
        date: dl.date,
        time: '17:00',
        type: dl.type,
        location: 'Harborview City Portal',
        rsvped: false
      });
    });
    CIVIC_EVENTS.forEach((ev) => {
      items.push({
        id: `act-${ev.id}`,
        title: ev.title,
        date: ev.date,
        time: '18:00',
        type: ev.type,
        location: ev.location,
        rsvped: rsvpedEventIds.includes(ev.id)
      });
    });
    return items.sort((a, b) => a.date.localeCompare(b.date)).slice(0, 6);
  }, [rsvpedEventIds]);

  return (
    <div>
      <PageHeader
        eyebrow={
          <>
            <HardDrive size={12} /> {t('screens.notificationsEyebrow')}
          </>
        }
        title={t('screens.notificationsTitle')}
        subtitle={t('screens.notificationsSubtitle')}
        actions={
          <div className="row-wrap">
            {unreadCount > 0 && (
              <button type="button" className="btn btn-secondary" onClick={markAllRemindersRead}>
                <CheckCheck size={16} /> Mark All Read
              </button>
            )}
            <button type="button" className="btn btn-primary" onClick={() => openNewForm()}>
              <Plus size={16} /> Set Reminder
            </button>
          </div>
        }
      />

      {/* Quick Stats */}
      <section className="fact-grid section-block">
        <div className="card fact-card">
          <div className="fact-value">{upcomingCount}</div>
          <div className="fact-label">Active Reminders</div>
        </div>
        <div className="card fact-card">
          <div className="fact-value">{unreadCount}</div>
          <div className="fact-label">Unread Alerts</div>
        </div>
        <div className="card fact-card">
          <div className="fact-value">{completedCount}</div>
          <div className="fact-label">Completed</div>
        </div>
      </section>

      {/* Add / Edit Reminder Form */}
      {formOpen && (
        <section className="card section-block" style={{ borderColor: 'var(--primary-light)' }}>
          <div className="row-between" style={{ marginBottom: 12 }}>
            <h2 className="section-title">
              {form.id ? 'Edit Reminder' : 'Set a New Civic Reminder'}
            </h2>
            <span className="badge badge-teal">Local Storage</span>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="rem-title">Reminder Title *</label>
              <input
                id="rem-title"
                className="input"
                placeholder="e.g., Submit written comment on Measure B"
                value={form.title}
                onChange={(e) => {
                  setForm((p) => ({ ...p, title: e.target.value }));
                  if (formError) setFormError('');
                }}
              />
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="rem-date">Date *</label>
                <input
                  id="rem-date"
                  type="date"
                  className="input"
                  value={form.date}
                  onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
                />
              </div>
              <div className="field">
                <label htmlFor="rem-time">Time</label>
                <input
                  id="rem-time"
                  type="time"
                  className="input"
                  value={form.time}
                  onChange={(e) => setForm((p) => ({ ...p, time: e.target.value }))}
                />
              </div>
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="rem-cat">Category</label>
                <select
                  id="rem-cat"
                  className="select"
                  value={form.category}
                  onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                >
                  {REMINDER_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="rem-prio">Priority</label>
                <select
                  id="rem-prio"
                  className="select"
                  value={form.priority}
                  onChange={(e) => setForm((p) => ({ ...p, priority: e.target.value }))}
                >
                  <option value="High">High Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="Low">Low Priority</option>
                </select>
              </div>
            </div>

            <div className="field">
              <label htmlFor="rem-notes">Notes (optional)</label>
              <textarea
                id="rem-notes"
                className="textarea"
                rows={2}
                placeholder="Documents to bring, ticket ID, or meeting room..."
                value={form.notes}
                onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
              />
            </div>

            {formError && (
              <div className="auth-alert" role="alert">
                <AlertCircle size={15} /> {formError}
              </div>
            )}

            <div className="row-wrap" style={{ justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setFormOpen(false)}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary btn-sm">
                {form.id ? 'Save Changes' : 'Save Reminder'}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Filter Chips */}
      <div className="chip-row">
        {[
          { id: 'all', label: `All (${reminders.length})` },
          { id: 'upcoming', label: `Upcoming (${upcomingCount})` },
          { id: 'unread', label: `Unread (${unreadCount})` },
          { id: 'completed', label: `Completed (${completedCount})` }
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            className={`chip ${filter === f.id ? 'active' : ''}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Reminders List */}
      <section className="section-block">
        {sortedReminders.length === 0 ? (
          <EmptyState
            icon={Bell}
            title="No reminders in this view"
            description="Set a reminder for an upcoming hearing, deadline, or 311 follow-up."
            action={
              <button type="button" className="btn btn-primary" onClick={() => openNewForm()}>
                <Plus size={16} /> Set First Reminder
              </button>
            }
          />
        ) : (
          <div className="stack-sm">
            {sortedReminders.map((rem) => {
              const days = daysUntil(rem.date);
              const dueLabel =
                rem.done
                  ? 'Completed'
                  : days < 0
                  ? `${Math.abs(days)}d overdue`
                  : days === 0
                  ? 'Due today'
                  : `In ${days} days`;
              return (
                <article
                  key={rem.id}
                  className={`card notif-card ${rem.done ? 'notif-done' : ''} ${
                    !rem.read && !rem.done ? 'notif-unread' : ''
                  }`}
                >
                  <button
                    type="button"
                    className={`check-box notif-check ${rem.done ? 'checked' : ''}`}
                    onClick={() => toggleReminderDone(rem.id)}
                    aria-label={rem.done ? 'Mark incomplete' : 'Mark complete'}
                    style={{
                      background: rem.done ? 'var(--success)' : 'var(--surface)',
                      borderColor: rem.done ? 'var(--success)' : 'var(--border-strong)'
                    }}
                  >
                    {rem.done && <Check size={12} strokeWidth={3} color="#FFFFFF" />}
                  </button>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="row-wrap" style={{ gap: 6, marginBottom: 4 }}>
                      {!rem.read && !rem.done && <span className="notif-unread-dot" aria-label="Unread" />}
                      <span className="badge badge-teal">{rem.category}</span>
                      <span className={`badge ${priorityClass(rem.priority)}`}>{rem.priority}</span>
                      <span className="muted" style={{ fontSize: '0.73rem', fontWeight: 700 }}>
                        {dueLabel}
                      </span>
                    </div>

                    <h3 className={`notif-title ${rem.done ? 'done' : ''}`}>{rem.title}</h3>

                    <div className="entry-meta" style={{ marginTop: 3 }}>
                      <span className="entry-meta-item">
                        <Calendar size={12} /> {formatShortDate(rem.date)}
                      </span>
                      <span className="entry-meta-item">
                        <Clock size={12} /> {rem.time}
                      </span>
                    </div>

                    {rem.notes && (
                      <p className="muted" style={{ marginTop: 6, lineHeight: 1.45, color: 'var(--ink-secondary)' }}>
                        {rem.notes}
                      </p>
                    )}

                    <div className="row-wrap" style={{ marginTop: 10, gap: 6 }}>
                      {confirmDeleteId === rem.id ? (
                        <>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            style={{ height: 30, padding: '0 10px', fontSize: '0.75rem' }}
                            onClick={() => {
                              deleteReminder(rem.id);
                              setConfirmDeleteId(null);
                            }}
                          >
                            Confirm Delete
                          </button>
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            style={{ height: 30, padding: '0 8px', fontSize: '0.75rem' }}
                            onClick={() => setConfirmDeleteId(null)}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            style={{ height: 30, padding: '0 10px', fontSize: '0.75rem' }}
                            onClick={() => openEditForm(rem)}
                          >
                            <Pencil size={12} /> Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            style={{ height: 30, padding: '0 10px', fontSize: '0.75rem' }}
                            onClick={() => setConfirmDeleteId(rem.id)}
                          >
                            <Trash2 size={12} /> Delete
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Upcoming Civic Activities Feed */}
      <section className="section-block">
        <div className="section-head">
          <h2 className="section-title">
            <Calendar size={17} color="var(--primary)" /> Upcoming Civic Activities
          </h2>
          <button
            type="button"
            className="link-btn"
            onClick={() => onNavigate?.('services', 'meetings')}
          >
            All Meetings
          </button>
        </div>

        <div className="grid-2">
          {upcomingActivities.map((act) => {
            const alreadyReminded = reminders.some(
              (r) => r.title.toLowerCase() === act.title.toLowerCase()
            );
            return (
              <div key={act.id} className="card stack-sm">
                <div className="row-between">
                  <div className="row-wrap" style={{ gap: 6 }}>
                    <span className="badge badge-navy">{act.type}</span>
                    {act.rsvped && <span className="badge badge-success">RSVP&rsquo;d</span>}
                  </div>
                  <span className="muted" style={{ fontSize: '0.75rem', fontWeight: 600 }}>
                    {formatShortDate(act.date)}
                  </span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.94rem', color: 'var(--ink)' }}>
                  {act.title}
                </div>
                <div className="entry-meta">
                  <span className="entry-meta-item">
                    <MapPin size={12} /> {act.location}
                  </span>
                </div>
                <button
                  type="button"
                  className={`btn btn-sm ${alreadyReminded ? 'btn-secondary' : 'btn-primary'}`}
                  style={{ alignSelf: 'flex-start', marginTop: 2 }}
                  onClick={() =>
                    openNewForm({
                      title: act.title,
                      date: act.date,
                      time: act.time,
                      category: act.type === 'Election' ? 'Election' : 'Community Event',
                      priority: act.rsvped ? 'High' : 'Medium',
                      notes: `Location: ${act.location}`
                    })
                  }
                >
                  <Bell size={13} /> {alreadyReminded ? 'Reminder Set (+ Add Another)' : 'Set Reminder'}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
