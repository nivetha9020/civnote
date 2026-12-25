import React, { useMemo, useState } from 'react';
import {
  Search,
  X,
  Plus,
  Bookmark,
  MapPin,
  Calendar,
  Check,
  Download,
  LayoutGrid,
  GitCommitHorizontal,
  Star,
  BookOpen,
  Pencil,
  Trash2,
  HardDrive
} from 'lucide-react';
import { useCivic } from '../context/CivicContext';
import { JOURNAL_CATEGORIES, OUTCOME_OPTIONS, formatShortDate, getCategoryMeta } from '../data/civicData';

export default function JournalScreen({ initialFilter = 'all', onNewEntry, onEditEntry }) {
  const {
    entries,
    addEntry,
    deleteEntry,
    toggleBookmark,
    toggleEntryChecklist,
    exportJournalMarkdown,
    t
  } = useCivic();

  const [query, setQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState('all');
  const [onlyBookmarked, setOnlyBookmarked] = useState(initialFilter === 'bookmarked');
  const [viewMode, setViewMode] = useState('cards');

  // Quick Add inline form (Title, Date, Description)
  const [quickOpen, setQuickOpen] = useState(false);
  const [quickTitle, setQuickTitle] = useState('');
  const [quickDate, setQuickDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [quickDescription, setQuickDescription] = useState('');
  const [quickError, setQuickError] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((item) => {
      if (selectedCat !== 'all' && item.category !== selectedCat) return false;
      if (onlyBookmarked && !item.bookmarked) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        (item.notes || '').toLowerCase().includes(q) ||
        (item.location || '').toLowerCase().includes(q) ||
        (item.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [entries, query, selectedCat, onlyBookmarked]);

  const outcomeLabel = (id) => OUTCOME_OPTIONS.find((o) => o.id === id)?.label || id;

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    if (!quickTitle.trim()) {
      setQuickError('Please enter a title for your journal entry.');
      return;
    }
    if (!quickDescription.trim()) {
      setQuickError('Please write a short description.');
      return;
    }
    addEntry({
      title: quickTitle.trim(),
      date: quickDate || new Date().toISOString().slice(0, 10),
      notes: quickDescription.trim(),
      category: 'town-hall',
      outcome: 'note',
      impact: 3,
      tags: ['journal']
    });
    setQuickTitle('');
    setQuickDate(new Date().toISOString().slice(0, 10));
    setQuickDescription('');
    setQuickError('');
    setQuickOpen(false);
  };

  return (
    <div>
      <div className="page-intro">
        <div className="page-header-row">
          <div>
            <div className="page-eyebrow">
              <HardDrive size={12} /> {t('screens.journalEyebrow')}
            </div>
            <h1 className="page-title">{t('screens.journalTitle')}</h1>
            <p className="page-subtitle">{t('screens.journalSubtitle')}</p>
          </div>
          <div className="row-wrap">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setQuickOpen((v) => !v)}
            >
              <Plus size={16} /> {quickOpen ? 'Close Quick Form' : 'Quick Add'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={exportJournalMarkdown}>
              <Download size={16} /> Export MD
            </button>
            <button type="button" className="btn btn-primary" onClick={() => onNewEntry()}>
              <Plus size={16} /> New Entry
            </button>
          </div>
        </div>
      </div>

      {/* Inline Quick Add Entry Form */}
      {quickOpen && (
        <section className="card section-block" style={{ borderColor: 'var(--primary-light)' }}>
          <div className="row-between" style={{ marginBottom: 12 }}>
            <h2 className="section-title">Quick Journal Entry</h2>
            <span className="badge badge-teal">Auto-saved to Local Storage</span>
          </div>
          <form onSubmit={handleQuickSubmit}>
            <div className="field-row">
              <div className="field">
                <label htmlFor="qj-title">Title *</label>
                <input
                  id="qj-title"
                  className="input"
                  placeholder="e.g., Attended Ward 4 Safety Meeting"
                  value={quickTitle}
                  onChange={(e) => {
                    setQuickTitle(e.target.value);
                    if (quickError) setQuickError('');
                  }}
                />
              </div>
              <div className="field">
                <label htmlFor="qj-date">Date *</label>
                <input
                  id="qj-date"
                  type="date"
                  className="input"
                  value={quickDate}
                  onChange={(e) => setQuickDate(e.target.value)}
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="qj-desc">Description *</label>
              <textarea
                id="qj-desc"
                className="textarea"
                rows={3}
                placeholder="Write what happened, key decisions, or follow-up steps..."
                value={quickDescription}
                onChange={(e) => {
                  setQuickDescription(e.target.value);
                  if (quickError) setQuickError('');
                }}
              />
            </div>
            {quickError && (
              <div className="field-error" style={{ marginBottom: 10 }}>
                {quickError}
              </div>
            )}
            <div className="row-wrap" style={{ justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setQuickOpen(false);
                  setQuickError('');
                }}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary btn-sm">
                Save Entry
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Search Bar */}
      <div className="search-bar">
        <Search size={17} />
        <input
          className="search-input"
          placeholder="Search entries, titles, descriptions, tags, or locations..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button
            type="button"
            className="search-clear"
            onClick={() => setQuery('')}
            aria-label="Clear search"
          >
            <X size={15} />
          </button>
        )}
      </div>

      {/* Filter Chips */}
      <div className="chip-row">
        <button
          type="button"
          className={`chip ${selectedCat === 'all' && !onlyBookmarked ? 'active' : ''}`}
          onClick={() => {
            setSelectedCat('all');
            setOnlyBookmarked(false);
          }}
        >
          All ({entries.length})
        </button>
        <button
          type="button"
          className={`chip ${onlyBookmarked ? 'active' : ''}`}
          onClick={() => setOnlyBookmarked((v) => !v)}
        >
          ★ Bookmarked ({entries.filter((e) => e.bookmarked).length})
        </button>
        {JOURNAL_CATEGORIES.map((cat) => {
          const count = entries.filter((e) => e.category === cat.id).length;
          return (
            <button
              key={cat.id}
              type="button"
              className={`chip ${selectedCat === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCat(cat.id)}
            >
              {cat.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Result count + View switch */}
      <div className="row-between" style={{ marginBottom: 12, flexWrap: 'wrap' }}>
        <span className="muted">
          Showing <strong>{filtered.length}</strong> {filtered.length === 1 ? 'entry' : 'entries'}
        </span>
        <div className="row-wrap" style={{ gap: 6 }}>
          <button
            type="button"
            className={`btn btn-sm ${viewMode === 'cards' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setViewMode('cards')}
          >
            <LayoutGrid size={14} /> Cards
          </button>
          <button
            type="button"
            className={`btn btn-sm ${viewMode === 'timeline' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setViewMode('timeline')}
          >
            <GitCommitHorizontal size={14} /> Timeline
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <BookOpen size={30} />
          <h3>No matching journal entries</h3>
          <p>Try clearing your filters or record a new civic participation note.</p>
          <button type="button" className="btn btn-primary" onClick={() => onNewEntry()}>
            <Plus size={16} /> Write First Note
          </button>
        </div>
      ) : viewMode === 'cards' ? (
        <div className="grid-2">
          {filtered.map((entry) => (
            <EntryCard
              key={entry.id}
              entry={entry}
              outcomeLabel={outcomeLabel}
              onEdit={onEditEntry}
              onDelete={deleteEntry}
              onBookmark={toggleBookmark}
              onToggleCheck={toggleEntryChecklist}
            />
          ))}
        </div>
      ) : (
        <div className="timeline">
          {filtered.map((entry) => {
            const meta = getCategoryMeta(entry.category);
            return (
              <div key={entry.id} className="timeline-item">
                <div className="timeline-dot" style={{ background: meta.color }} />
                <EntryCard
                  entry={entry}
                  outcomeLabel={outcomeLabel}
                  onEdit={onEditEntry}
                  onDelete={deleteEntry}
                  onBookmark={toggleBookmark}
                  onToggleCheck={toggleEntryChecklist}
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function EntryCard({ entry, outcomeLabel, onEdit, onDelete, onBookmark, onToggleCheck }) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const meta = getCategoryMeta(entry.category);
  const doneCount = (entry.checklist || []).filter((c) => c.done).length;
  const totalCount = (entry.checklist || []).length;

  return (
    <article className="card card-interactive entry-card">
      <div className="entry-head">
        <div className="row-wrap" style={{ gap: 6 }}>
          <span className="badge" style={{ color: meta.color, background: meta.bg }}>
            {meta.label}
          </span>
          <span className="badge badge-neutral">{outcomeLabel(entry.outcome)}</span>
          {entry.ticketId && <span className="badge badge-warm">#{entry.ticketId}</span>}
        </div>
        <button
          type="button"
          className="icon-btn"
          style={{ width: 32, height: 32 }}
          onClick={() => onBookmark(entry.id)}
          aria-label="Toggle bookmark"
        >
          <Bookmark
            size={15}
            color={entry.bookmarked ? 'var(--primary)' : 'var(--ink-muted)'}
            fill={entry.bookmarked ? 'var(--primary)' : 'none'}
          />
        </button>
      </div>

      <button type="button" style={{ textAlign: 'left' }} onClick={() => onEdit(entry)}>
        <h3 className="entry-title">{entry.title}</h3>
      </button>

      <div className="entry-meta">
        <span className="entry-meta-item">
          <Calendar size={13} /> {formatShortDate(entry.date)}
        </span>
        {entry.location && (
          <span className="entry-meta-item">
            <MapPin size={13} /> {entry.location}
          </span>
        )}
        <span className="entry-meta-item" title="Civic impact rating">
          <Star size={13} color="var(--primary)" fill="var(--primary)" /> {entry.impact || 3}/5
        </span>
      </div>

      {entry.photo && <img src={entry.photo} alt={entry.title} className="photo-preview" />}

      {entry.notes && <p className="entry-excerpt">{entry.notes}</p>}

      {totalCount > 0 && (
        <div className="stack-sm">
          <div className="row-between">
            <span className="muted" style={{ fontWeight: 600 }}>
              Action items ({doneCount}/{totalCount})
            </span>
          </div>
          {entry.checklist.slice(0, 3).map((item) => (
            <button
              key={item.id}
              type="button"
              className={`check-row ${item.done ? 'checked' : ''}`}
              style={{ padding: '7px 9px' }}
              onClick={() => onToggleCheck(entry.id, item.id)}
            >
              <span className="check-box" style={{ width: 17, height: 17 }}>
                {item.done && <Check size={11} strokeWidth={3} />}
              </span>
              <span className="check-text" style={{ fontSize: '0.8rem' }}>
                {item.text}
              </span>
            </button>
          ))}
        </div>
      )}

      {entry.tags?.length > 0 && (
        <div className="tag-list">
          {entry.tags.map((tag) => (
            <span key={tag} className="tag">
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="entry-footer" style={{ flexWrap: 'wrap' }}>
        <span className="muted" style={{ fontSize: '0.75rem' }}>
          {totalCount > doneCount ? `${totalCount - doneCount} pending tasks` : 'Saved locally'}
        </span>

        {confirmDelete ? (
          <div className="row-wrap" style={{ gap: 6 }}>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => onDelete(entry.id)}
            >
              Confirm Delete
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setConfirmDelete(false)}
            >
              Cancel
            </button>
          </div>
        ) : (
          <div className="row-wrap" style={{ gap: 6 }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onEdit(entry)}
              aria-label={`Edit ${entry.title}`}
            >
              <Pencil size={13} /> Edit
            </button>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => setConfirmDelete(true)}
              aria-label={`Delete ${entry.title}`}
            >
              <Trash2 size={13} /> Delete
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
