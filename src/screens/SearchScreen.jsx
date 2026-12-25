import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  X,
  Compass,
  Building2,
  Lightbulb,
  ListOrdered,
  ClipboardCheck,
  Calendar,
  Users,
  BookOpen,
  ArrowUpRight,
  Clock,
  Sparkles,
  RotateCcw,
  Trash2
} from 'lucide-react';
import { useCivic } from '../context/CivicContext';
import {
  EXPLORE_TOPICS,
  GOV_SERVICES,
  CIVIC_EXAMPLES,
  CIVIC_GUIDES,
  REQUIREMENT_KITS,
  CIVIC_EVENTS,
  REPRESENTATIVES,
  formatShortDate
} from '../data/civicData';
import { PageHeader, EmptyState } from '../components/common';

const RECENT_KEY = 'civnote_recent_searches_v1';

const SUGGESTED_TERMS = [
  'passport',
  '311',
  'streetlights',
  'voting',
  'budget',
  'FOIA',
  'Real ID',
  'crosswalk',
  'library',
  'water relief'
];

const CATEGORIES = [
  { id: 'all', label: 'All Results' },
  { id: 'guide', label: 'Guides' },
  { id: 'service', label: 'Services' },
  { id: 'example', label: 'Examples' },
  { id: 'guidance', label: 'Guidance' },
  { id: 'requirement', label: 'Requirements' },
  { id: 'meeting', label: 'Meetings' },
  { id: 'official', label: 'Officials' },
  { id: 'journal', label: 'Journal' }
];

const TYPE_META = {
  guide: { label: 'Civic Guide', icon: Compass, badge: 'badge-teal' },
  service: { label: 'Gov Service', icon: Building2, badge: 'badge-navy' },
  example: { label: 'Example', icon: Lightbulb, badge: 'badge-warm' },
  guidance: { label: 'Step-by-Step', icon: ListOrdered, badge: 'badge-teal' },
  requirement: { label: 'Requirements', icon: ClipboardCheck, badge: 'badge-navy' },
  meeting: { label: 'Public Meeting', icon: Calendar, badge: 'badge-success' },
  official: { label: 'Official', icon: Users, badge: 'badge-neutral' },
  journal: { label: 'My Journal', icon: BookOpen, badge: 'badge-success' }
};

function highlightMatch(text, query) {
  const safe = String(text || '');
  const q = query.trim();
  if (!q) return safe;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = safe.split(new RegExp(`(${escaped})`, 'ig'));
  return parts.map((part, idx) =>
    part.toLowerCase() === q.toLowerCase() ? (
      <mark key={idx} className="search-mark">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

function loadRecentSearches() {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function SearchScreen({ initialQuery = '', onNavigate, onEditEntry }) {
  const { entries = [], t } = useCivic();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState('all');
  const [recent, setRecent] = useState(loadRecentSearches);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(recent));
    } catch {
      // ignore storage errors
    }
  }, [recent]);

  const recordSearch = (term) => {
    const clean = term.trim();
    if (!clean || clean.length < 2) return;
    setRecent((prev) => [clean, ...prev.filter((t) => t.toLowerCase() !== clean.toLowerCase())].slice(0, 6));
  };

  // Unified searchable index across ALL CivNote civic information
  const allItems = useMemo(() => {
    const list = [];

    EXPLORE_TOPICS.forEach((t) =>
      list.push({
        id: `guide-${t.id}`,
        type: 'guide',
        title: t.title,
        subtitle: t.tag,
        snippet: t.summary,
        keywords: `${t.title} ${t.tag} ${t.summary} ${t.description} ${(t.eligibility || []).join(' ')} ${(t.requirements || []).join(' ')}`,
        open: () => onNavigate?.('explore', t.id)
      })
    );

    GOV_SERVICES.forEach((s) =>
      list.push({
        id: `service-${s.id}`,
        type: 'service',
        title: s.name,
        subtitle: `${s.department} · ${s.fee}`,
        snippet: s.summary,
        keywords: `${s.name} ${s.department} ${s.summary} ${s.category} ${(s.documents || []).join(' ')}`,
        open: () => onNavigate?.('services', s.category)
      })
    );

    CIVIC_EXAMPLES.forEach((ex) =>
      list.push({
        id: `example-${ex.id}`,
        type: 'example',
        title: ex.title,
        subtitle: `${ex.tag} · ${ex.location}`,
        snippet: ex.summary,
        keywords: `${ex.title} ${ex.tag} ${ex.location} ${ex.summary} ${ex.problem} ${ex.outcome}`,
        open: () => onNavigate?.('examples', ex.id)
      })
    );

    CIVIC_GUIDES.forEach((g) =>
      list.push({
        id: `guidance-${g.id}`,
        type: 'guidance',
        title: g.title,
        subtitle: `${g.tag} · ${g.steps.length} steps`,
        snippet: g.summary,
        keywords: `${g.title} ${g.tag} ${g.summary} ${g.steps.map((s) => `${s.title} ${s.explanation}`).join(' ')}`,
        open: () => onNavigate?.('guidance', g.id)
      })
    );

    REQUIREMENT_KITS.forEach((k) =>
      list.push({
        id: `req-${k.id}`,
        type: 'requirement',
        title: k.title,
        subtitle: `${k.department} · ${k.documents.length} docs`,
        snippet: k.eligibility[0] || k.processingTime,
        keywords: `${k.title} ${k.department} ${k.fee} ${k.eligibility.join(' ')} ${k.documents.map((d) => d.label).join(' ')}`,
        open: () => onNavigate?.('requirements')
      })
    );

    CIVIC_EVENTS.forEach((ev) =>
      list.push({
        id: `meeting-${ev.id}`,
        type: 'meeting',
        title: ev.title,
        subtitle: `${ev.type} · ${formatShortDate(ev.date)}`,
        snippet: ev.summary,
        keywords: `${ev.title} ${ev.type} ${ev.location} ${ev.host} ${ev.summary} ${(ev.agenda || []).join(' ')}`,
        open: () => onNavigate?.('services', 'meetings')
      })
    );

    REPRESENTATIVES.forEach((r) =>
      list.push({
        id: `official-${r.id}`,
        type: 'official',
        title: r.name,
        subtitle: `${r.role} · ${r.level}`,
        snippet: `${r.office} · ${r.email} · Committees: ${(r.committees || []).join(', ')}`,
        keywords: `${r.name} ${r.role} ${r.level} ${r.email} ${r.office} ${(r.committees || []).join(' ')}`,
        open: () => onNavigate?.('engage', 'reps')
      })
    );

    entries.forEach((entry) =>
      list.push({
        id: `journal-${entry.id}`,
        type: 'journal',
        title: entry.title,
        subtitle: `${formatShortDate(entry.date)}${entry.location ? ` · ${entry.location}` : ''}`,
        snippet: entry.notes || 'Personal civic participation note.',
        keywords: `${entry.title} ${entry.notes || ''} ${entry.location || ''} ${(entry.tags || []).join(' ')} ${entry.ticketId || ''}`,
        open: () => onEditEntry?.(entry)
      })
    );

    return list;
  }, [entries, onNavigate, onEditEntry]);

  // Relevance-ranked search results
  const scoredResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    const terms = q.split(/\s+/).filter(Boolean);

    if (terms.length === 0) {
      return allItems;
    }

    return allItems
      .map((item) => {
        const titleLower = item.title.toLowerCase();
        const subLower = item.subtitle.toLowerCase();
        const keyLower = item.keywords.toLowerCase();

        let score = 0;
        let matchesAll = true;
        terms.forEach((t) => {
          if (!keyLower.includes(t)) {
            matchesAll = false;
            return;
          }
          if (titleLower === t) score += 100;
          else if (titleLower.startsWith(t)) score += 60;
          else if (titleLower.includes(t)) score += 40;
          if (subLower.includes(t)) score += 20;
          if (item.snippet.toLowerCase().includes(t)) score += 10;
          score += 5;
        });

        return matchesAll ? { ...item, score } : null;
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score);
  }, [allItems, query]);

  const filteredResults = useMemo(
    () => (category === 'all' ? scoredResults : scoredResults.filter((r) => r.type === category)),
    [scoredResults, category]
  );

  // Dynamic autocomplete suggestions while typing
  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    const pool = new Set();
    allItems.forEach((item) => {
      if (item.title.toLowerCase().includes(q) && item.title.toLowerCase() !== q) {
        pool.add(item.title);
      }
    });
    return Array.from(pool).slice(0, 4);
  }, [allItems, query]);

  const countFor = (catId) =>
    catId === 'all' ? scoredResults.length : scoredResults.filter((r) => r.type === catId).length;

  const clearAll = () => {
    setQuery('');
    setCategory('all');
    inputRef.current?.focus();
  };

  const applySuggestion = (term) => {
    setQuery(term);
    recordSearch(term);
    inputRef.current?.focus();
  };

  return (
    <div>
      <PageHeader
        eyebrow={t('screens.searchEyebrow')}
        title={t('screens.searchTitle')}
        subtitle={`Instantly search ${allItems.length} guides, city services, requirements, walkthroughs, meetings, officials, examples, and your journal.`}
      />

      {/* Power Search Box */}
      <div className="power-search-box card">
        <div className="power-search-row">
          <Search size={20} className="power-search-icon" />
          <input
            ref={inputRef}
            type="search"
            className="power-search-input"
            placeholder="Try 'passport', '311', 'budget hearing', 'voting', or 'FOIA'..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') recordSearch(query);
              if (e.key === 'Escape') setQuery('');
            }}
            aria-label="Search all civic information"
          />
          {query && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={clearAll}
              aria-label="Clear search"
            >
              <X size={14} /> Clear
            </button>
          )}
        </div>

        {/* Autocomplete Suggestions while typing */}
        {suggestions.length > 0 && (
          <div className="search-suggest-strip">
            <span className="muted" style={{ fontSize: '0.73rem', fontWeight: 700 }}>
              Suggestions:
            </span>
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                className="suggest-pill"
                onClick={() => applySuggestion(s)}
              >
                <Search size={11} /> {s}
              </button>
            ))}
          </div>
        )}

        {/* Popular & Recent Suggestions when empty */}
        {!query.trim() && (
          <div className="stack-sm" style={{ marginTop: 12 }}>
            <div className="row-wrap" style={{ gap: 6 }}>
              <span className="muted" style={{ fontSize: '0.75rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Sparkles size={13} color="var(--primary)" /> Popular:
              </span>
              {SUGGESTED_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  className="suggest-pill"
                  onClick={() => applySuggestion(term)}
                >
                  {term}
                </button>
              ))}
            </div>

            {recent.length > 0 && (
              <div className="row-wrap" style={{ gap: 6 }}>
                <span className="muted" style={{ fontSize: '0.75rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Clock size={13} /> Recent:
                </span>
                {recent.map((term) => (
                  <button
                    key={term}
                    type="button"
                    className="chip"
                    style={{ padding: '4px 11px', fontSize: '0.76rem' }}
                    onClick={() => applySuggestion(term)}
                  >
                    {term}
                  </button>
                ))}
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 8px' }}
                  onClick={() => setRecent([])}
                >
                  <Trash2 size={12} /> Clear history
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Category Filter Chips with Live Counts */}
      <div className="chip-row" style={{ marginTop: 14 }}>
        {CATEGORIES.map((c) => {
          const count = countFor(c.id);
          return (
            <button
              key={c.id}
              type="button"
              className={`chip ${category === c.id ? 'active' : ''}`}
              onClick={() => setCategory(c.id)}
            >
              {c.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Results Header */}
      <div className="row-between" style={{ marginBottom: 12, flexWrap: 'wrap' }}>
        <span className="muted">
          {query.trim() ? (
            <>
              Showing <strong>{filteredResults.length}</strong> relevant{' '}
              {filteredResults.length === 1 ? 'result' : 'results'} for &ldquo;
              <strong>{query.trim()}</strong>&rdquo;
            </>
          ) : (
            <>
              Browsing <strong>{filteredResults.length}</strong> civic items
            </>
          )}
        </span>
        {(query || category !== 'all') && (
          <button type="button" className="link-btn" onClick={clearAll}>
            <RotateCcw size={13} /> Clear Search &amp; Filters
          </button>
        )}
      </div>

      {/* Results Grid */}
      {filteredResults.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No matching civic records found"
          description={`We could not find anything matching "${query}". Try a broader term like passport, 311, voting, or library.`}
          action={
            <button type="button" className="btn btn-primary" onClick={clearAll}>
              Clear Search &amp; Show All
            </button>
          }
        />
      ) : (
        <div className="grid-2">
          {filteredResults.map((item) => {
            const meta = TYPE_META[item.type];
            const Icon = meta.icon;
            return (
              <button
                key={item.id}
                type="button"
                className="card card-interactive stack-sm"
                style={{ textAlign: 'left' }}
                onClick={() => {
                  recordSearch(query);
                  item.open();
                }}
              >
                <div className="row-between" style={{ width: '100%' }}>
                  <span className={`badge ${meta.badge}`}>
                    <Icon size={12} /> {meta.label}
                  </span>
                  <ArrowUpRight size={15} color="var(--primary)" />
                </div>

                <div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.99rem',
                      fontWeight: 700,
                      color: 'var(--ink)',
                      marginBottom: 3
                    }}
                  >
                    {highlightMatch(item.title, query)}
                  </h3>
                  <div className="muted" style={{ fontSize: '0.75rem', fontWeight: 600, marginBottom: 6 }}>
                    {highlightMatch(item.subtitle, query)}
                  </div>
                  <p className="entry-excerpt" style={{ WebkitLineClamp: 2 }}>
                    {highlightMatch(item.snippet, query)}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
