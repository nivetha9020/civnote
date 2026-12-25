import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  BookPlus,
  ChevronRight,
  Clock,
  MapPin,
  AlertCircle,
  CheckCircle2,
  Lightbulb,
  Sparkles,
  Zap
} from 'lucide-react';
import { useCivic } from '../context/CivicContext';
import { EXAMPLE_CATEGORIES, CIVIC_EXAMPLES } from '../data/civicData';
import { TopicIllustration } from '../components/explore/TopicIllustrations';
import { PageHeader, SearchBar, EmptyState } from '../components/common';

export default function ExamplesScreen({ initialExampleId = null, onNavigate, onNewEntry }) {
  const { bookmarkedExampleIds = [], toggleBookmarkExample, t } = useCivic();
  const [selectedId, setSelectedId] = useState(initialExampleId);
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [onlySaved, setOnlySaved] = useState(false);

  const selected = useMemo(
    () => CIVIC_EXAMPLES.find((ex) => ex.id === selectedId) || null,
    [selectedId]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CIVIC_EXAMPLES.filter((ex) => {
      if (category !== 'all' && ex.category !== category) return false;
      if (onlySaved && !bookmarkedExampleIds.includes(ex.id)) return false;
      if (!q) return true;
      return (
        ex.title.toLowerCase().includes(q) ||
        ex.summary.toLowerCase().includes(q) ||
        ex.problem.toLowerCase().includes(q) ||
        ex.tag.toLowerCase().includes(q) ||
        ex.location.toLowerCase().includes(q)
      );
    });
  }, [category, query, onlySaved, bookmarkedExampleIds]);

  const openExample = (id) => {
    setSelectedId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // =========================================================================
  // Detailed Example Scenario Page
  // =========================================================================
  if (selected) {
    const isSaved = bookmarkedExampleIds.includes(selected.id);
    const others = CIVIC_EXAMPLES.filter((ex) => ex.id !== selected.id).slice(0, 3);

    return (
      <div className="screen-stage">
        <div className="row-between" style={{ marginBottom: 14, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setSelectedId(null)}
          >
            <ArrowLeft size={15} /> All Examples
          </button>

          <button
            type="button"
            className={`btn btn-sm ${isSaved ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => toggleBookmarkExample(selected.id)}
          >
            <Bookmark size={15} fill={isSaved ? 'currentColor' : 'none'} />
            {isSaved ? 'Bookmarked' : 'Save Scenario'}
          </button>
        </div>

        {/* Hero Banner */}
        <section className="topic-detail-hero">
          <div className="topic-detail-hero-copy">
            <div className="row-wrap">
              <span className="ward-pill">{selected.tag}</span>
              <span className="ward-pill" style={{ background: 'rgba(255,255,255,0.1)' }}>
                <MapPin size={12} /> {selected.location}
              </span>
              <span className="ward-pill" style={{ background: 'rgba(56,189,248,0.22)' }}>
                <Clock size={12} /> {selected.timeframe}
              </span>
            </div>
            <h1 className="topic-detail-title">{selected.title}</h1>
            <p className="topic-detail-summary">{selected.summary}</p>
            <div className="row-wrap" style={{ marginTop: 6 }}>
              <button
                type="button"
                className="btn"
                style={{ background: '#FFFFFF', color: '#0B2545' }}
                onClick={() => onNavigate?.(selected.ctaScreen, selected.ctaSubTab)}
              >
                {selected.ctaLabel} <ArrowUpRight size={15} />
              </button>
              <button
                type="button"
                className="btn"
                style={{
                  background: 'rgba(255,255,255,0.14)',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255,255,255,0.28)'
                }}
                onClick={() =>
                  onNewEntry?.({
                    title: `My Action Plan: ${selected.title}`,
                    category: selected.category === 'safety' ? 'issue-report' : 'community-service',
                    location: selected.location,
                    tags: ['example', selected.category],
                    notes: `Problem:\n${selected.problem}\n\nNext steps inspired by CivNote example.`,
                    checklist: selected.possibleActions.map((a, idx) => ({
                      id: `ex-${Date.now()}-${idx}`,
                      text: a.title,
                      done: false
                    }))
                  })
                }
              >
                <BookPlus size={15} /> Use as Journal Plan
              </button>
            </div>
          </div>

          <div className="topic-detail-art">
            <TopicIllustration kind={selected.illustration} />
          </div>
        </section>

        <div className="detail-grid">
          <div className="stack-md">
            {/* The Problem */}
            <section className="card example-problem-box stack-sm">
              <h2 className="section-title">
                <AlertCircle size={18} color="var(--warning)" /> The Real-World Problem
              </h2>
              <p style={{ fontSize: '0.94rem', lineHeight: 1.65, color: 'var(--ink-secondary)' }}>
                {selected.problem}
              </p>
              <div style={{ paddingTop: 6, borderTop: '1px solid var(--border)' }}>
                <strong style={{ fontSize: '0.82rem', color: 'var(--ink)' }}>Why It Matters: </strong>
                <span style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  {selected.whyItMatters}
                </span>
              </div>
            </section>

            {/* Possible Actions */}
            <section className="card stack-sm">
              <div className="row-between">
                <h2 className="section-title">
                  <Zap size={18} color="var(--primary)" /> Possible Civic Actions
                </h2>
                <span className="badge badge-teal">{selected.possibleActions.length} Options</span>
              </div>
              <div className="stack-sm">
                {selected.possibleActions.map((action, idx) => (
                  <div key={action.title} className="example-action-card">
                    <div className="example-action-num">{idx + 1}</div>
                    <div style={{ flex: 1 }}>
                      <div className="row-between" style={{ gap: 8, marginBottom: 4 }}>
                        <strong style={{ fontSize: '0.93rem', color: 'var(--ink)' }}>
                          {action.title}
                        </strong>
                        <span className="badge badge-neutral">
                          <Clock size={11} /> {action.effort}
                        </span>
                      </div>
                      <p style={{ fontSize: '0.85rem', lineHeight: 1.52, color: 'var(--ink-secondary)' }}>
                        {action.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Outcome & Key Lessons Sidebar */}
          <aside className="stack-md">
            <section className="card example-outcome-box stack-sm">
              <h2 className="section-title" style={{ fontSize: '0.98rem' }}>
                <CheckCircle2 size={18} color="var(--success)" /> Realistic Outcome
              </h2>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.6, color: 'var(--ink-secondary)' }}>
                {selected.outcome}
              </p>
              <span className="badge badge-success" style={{ alignSelf: 'flex-start' }}>
                <Sparkles size={12} /> {selected.impact}
              </span>
            </section>

            <section className="card stack-sm">
              <h2 className="section-title" style={{ fontSize: '0.98rem' }}>
                <Lightbulb size={18} color="var(--primary)" /> Key Takeaways
              </h2>
              <ul className="info-list">
                {selected.lessons.map((lesson) => (
                  <li key={lesson}>
                    <span className="info-list-dot" />
                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>

        {/* More Example Scenarios */}
        <section className="section-block" style={{ marginTop: 22 }}>
          <div className="section-head">
            <h2 className="section-title">More Illustrative Examples</h2>
            <button type="button" className="link-btn" onClick={() => setSelectedId(null)}>
              View All <ChevronRight size={15} />
            </button>
          </div>
          <div className="explore-grid">
            {others.map((ex) => (
              <article key={ex.id} className="explore-card">
                <button
                  type="button"
                  className="explore-art-btn"
                  onClick={() => openExample(ex.id)}
                >
                  <TopicIllustration kind={ex.illustration} compact />
                  <span className="explore-art-pill">{ex.tag}</span>
                </button>
                <div className="explore-card-body">
                  <h3 className="explore-card-title">{ex.title}</h3>
                  <p className="explore-card-desc">{ex.summary}</p>
                  <div className="explore-card-footer">
                    <span className="muted" style={{ fontSize: '0.75rem' }}>
                      {ex.timeframe}
                    </span>
                    <button
                      type="button"
                      className="link-btn"
                      onClick={() => openExample(ex.id)}
                    >
                      Read Scenario <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // Illustrative Examples Gallery
  // =========================================================================
  return (
    <div>
      <PageHeader
        eyebrow={t('screens.examplesEyebrow')}
        title={t('screens.examplesTitle')}
        subtitle={t('screens.examplesSubtitle')}
        actions={
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setOnlySaved((v) => !v)}
          >
            <Bookmark size={15} fill={onlySaved ? 'currentColor' : 'none'} />
            Saved ({bookmarkedExampleIds.length})
          </button>
        }
      />

      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder="Search streetlight, library, crosswalk, bond, FOIA..."
      />

      <div className="chip-row">
        {EXAMPLE_CATEGORIES.map((c) => {
          const count =
            c.id === 'all'
              ? CIVIC_EXAMPLES.length
              : CIVIC_EXAMPLES.filter((e) => e.category === c.id).length;
          return (
            <button
              key={c.id}
              type="button"
              className={`chip ${category === c.id && !onlySaved ? 'active' : ''}`}
              onClick={() => {
                setCategory(c.id);
                setOnlySaved(false);
              }}
            >
              {c.label} ({count})
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Lightbulb}
          title={onlySaved ? 'No saved examples yet' : 'No matching scenarios'}
          description="Try resetting your filters or bookmark an example card to save it here."
          action={
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setQuery('');
                setCategory('all');
                setOnlySaved(false);
              }}
            >
              Show All Examples
            </button>
          }
        />
      ) : (
        <div className="explore-grid">
          {filtered.map((ex) => {
            const isSaved = bookmarkedExampleIds.includes(ex.id);
            return (
              <article key={ex.id} className="explore-card">
                <button
                  type="button"
                  className="explore-art-btn"
                  onClick={() => openExample(ex.id)}
                  aria-label={`Open example: ${ex.title}`}
                >
                  <TopicIllustration kind={ex.illustration} compact />
                  <span className="explore-art-pill">{ex.tag}</span>
                </button>

                <button
                  type="button"
                  className={`explore-bookmark-btn ${isSaved ? 'saved' : ''}`}
                  onClick={() => toggleBookmarkExample(ex.id)}
                  aria-label={isSaved ? 'Remove bookmark' : 'Bookmark example'}
                >
                  <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} />
                </button>

                <div className="explore-card-body">
                  <div className="row-between" style={{ gap: 6 }}>
                    <span className="entry-meta-item muted" style={{ fontSize: '0.73rem', fontWeight: 600 }}>
                      <MapPin size={12} /> {ex.location}
                    </span>
                    <span className="badge badge-success">{ex.timeframe}</span>
                  </div>

                  <button
                    type="button"
                    style={{ textAlign: 'left' }}
                    onClick={() => openExample(ex.id)}
                  >
                    <h3 className="explore-card-title">{ex.title}</h3>
                  </button>

                  <p className="explore-card-desc">{ex.summary}</p>

                  <div className="explore-card-footer">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => openExample(ex.id)}
                    >
                      View Scenario <ChevronRight size={14} />
                    </button>
                    <span className="muted" style={{ fontSize: '0.74rem', fontWeight: 600 }}>
                      {ex.possibleActions.length} actions
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
