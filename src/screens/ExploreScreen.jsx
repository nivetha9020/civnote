import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  ArrowLeft,
  ArrowUpRight,
  BookPlus,
  Clock,
  Sparkles,
  Check,
  ChevronRight,
  Compass,
  Building2,
  ShieldCheck,
  ClipboardList,
  ExternalLink,
  BookOpen,
  Lightbulb
} from 'lucide-react';
import { useCivic } from '../context/CivicContext';
import {
  EXPLORE_CATEGORIES,
  EXPLORE_TOPICS,
  GOV_SERVICES
} from '../data/civicData';
import { TopicIllustration } from '../components/explore/TopicIllustrations';
import { SearchBar, EmptyState, PageHeader, ProgressBar } from '../components/common';

export default function ExploreScreen({
  initialTopicId = null,
  initialOnlyBookmarked = false,
  onNavigate,
  onNewEntry
}) {
  const {
    bookmarkedTopicIds = [],
    topicStepChecks = {},
    toggleBookmarkTopic,
    toggleTopicStep,
    t
  } = useCivic();

  const [selectedTopicId, setSelectedTopicId] = useState(initialTopicId);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [onlyBookmarked, setOnlyBookmarked] = useState(initialOnlyBookmarked);

  const selectedTopic = useMemo(
    () => EXPLORE_TOPICS.find((t) => t.id === selectedTopicId) || null,
    [selectedTopicId]
  );

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXPLORE_TOPICS.filter((topic) => {
      if (category !== 'all' && topic.category !== category) return false;
      if (onlyBookmarked && !bookmarkedTopicIds.includes(topic.id)) return false;
      if (!q) return true;
      return (
        topic.title.toLowerCase().includes(q) ||
        topic.summary.toLowerCase().includes(q) ||
        topic.tag.toLowerCase().includes(q) ||
        topic.description.toLowerCase().includes(q)
      );
    });
  }, [query, category, onlyBookmarked, bookmarkedTopicIds]);

  const openTopic = (topicId) => {
    setSelectedTopicId(topicId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // =========================================================================
  // Detailed Civic Information Page
  // =========================================================================
  if (selectedTopic) {
    const isSaved = bookmarkedTopicIds.includes(selectedTopic.id);
    const checkedSteps = topicStepChecks[selectedTopic.id] || [];
    const progressPct = Math.round((checkedSteps.length / selectedTopic.steps.length) * 100);
    const relatedServices = GOV_SERVICES.filter((s) =>
      (selectedTopic.relatedServiceIds || []).includes(s.id)
    );
    const relatedTopics = (selectedTopic.relatedTopicIds || [])
      .map((id) => EXPLORE_TOPICS.find((t) => t.id === id))
      .filter(Boolean);
    const fallbackRelated =
      relatedTopics.length > 0
        ? relatedTopics
        : EXPLORE_TOPICS.filter((t) => t.id !== selectedTopic.id).slice(0, 3);

    return (
      <div className="screen-stage">
        <div className="row-between" style={{ marginBottom: 14, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setSelectedTopicId(null)}
          >
            <ArrowLeft size={15} /> Back to Explore
          </button>

          <button
            type="button"
            className={`btn btn-sm ${isSaved ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => toggleBookmarkTopic(selectedTopic.id)}
          >
            <Bookmark size={15} fill={isSaved ? 'currentColor' : 'none'} />
            {isSaved ? 'Bookmarked' : 'Bookmark Page'}
          </button>
        </div>

        {/* Hero Card with Custom Illustration */}
        <section className="topic-detail-hero">
          <div className="topic-detail-hero-copy">
            <div className="row-wrap">
              <span className="ward-pill">{selectedTopic.tag}</span>
              <span className="ward-pill" style={{ background: 'rgba(255,255,255,0.1)' }}>
                <Clock size={12} /> {selectedTopic.readTime}
              </span>
              <span className="ward-pill" style={{ background: 'rgba(56,189,248,0.22)' }}>
                <Sparkles size={12} /> {selectedTopic.impact}
              </span>
            </div>
            <h1 className="topic-detail-title">{selectedTopic.title}</h1>
            <p className="topic-detail-summary">{selectedTopic.summary}</p>
            <div className="row-wrap" style={{ marginTop: 6 }}>
              <button
                type="button"
                className="btn"
                style={{ background: '#FFFFFF', color: '#0B2545' }}
                onClick={() => onNavigate(selectedTopic.ctaScreen, selectedTopic.ctaSubTab)}
              >
                {selectedTopic.ctaLabel} <ArrowUpRight size={15} />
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
                  onNewEntry({
                    title: `Guide Notes: ${selectedTopic.title}`,
                    category: selectedTopic.category === 'voting' ? 'voting' : 'policy-note',
                    tags: ['explore', selectedTopic.category],
                    notes: `${selectedTopic.introduction || selectedTopic.summary}\n\nKey takeaway:\n`,
                    checklist: selectedTopic.steps.map((step, i) => ({
                      id: `tp-${Date.now()}-${i}`,
                      text: step,
                      done: checkedSteps.includes(i)
                    }))
                  })
                }
              >
                <BookPlus size={15} /> Log in Journal
              </button>
            </div>
          </div>

          <div className="topic-detail-art">
            <TopicIllustration kind={selectedTopic.illustration} />
          </div>
        </section>

        {/* Key Facts Row */}
        <section className="fact-grid section-block">
          {selectedTopic.keyFacts.map((fact) => (
            <div key={fact.label} className="card fact-card">
              <div className="fact-value">{fact.value}</div>
              <div className="fact-label">{fact.label}</div>
            </div>
          ))}
        </section>

        <div className="detail-grid">
          <div className="stack-md">
            {/* Introduction */}
            <section className="card stack-sm">
              <h2 className="section-title">
                <BookOpen size={17} color="var(--primary)" /> Introduction
              </h2>
              <p style={{ fontSize: '0.94rem', lineHeight: 1.68, color: 'var(--ink-secondary)' }}>
                {selectedTopic.introduction || selectedTopic.summary}
              </p>
            </section>

            {/* Importance */}
            <section className="card stack-sm">
              <h2 className="section-title">
                <Lightbulb size={17} color="var(--primary)" /> Why This Matters
              </h2>
              <p style={{ fontSize: '0.92rem', lineHeight: 1.62, color: 'var(--ink-secondary)' }}>
                {selectedTopic.description}
              </p>
              {selectedTopic.importancePoints?.length > 0 && (
                <ul className="info-list">
                  {selectedTopic.importancePoints.map((pt) => (
                    <li key={pt}>
                      <span className="info-list-dot" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* Eligibility & Requirements */}
            {(selectedTopic.eligibility?.length > 0 || selectedTopic.requirements?.length > 0) && (
              <section className="grid-2">
                <div className="card stack-sm">
                  <h3 className="section-title" style={{ fontSize: '0.98rem' }}>
                    <ShieldCheck size={17} color="var(--primary)" /> Eligibility
                  </h3>
                  <ul className="info-check-list">
                    {(selectedTopic.eligibility || []).map((item) => (
                      <li key={item}>
                        <Check size={14} color="var(--success)" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="card stack-sm">
                  <h3 className="section-title" style={{ fontSize: '0.98rem' }}>
                    <ClipboardList size={17} color="var(--primary)" /> Requirements
                  </h3>
                  <ul className="info-check-list">
                    {(selectedTopic.requirements || []).map((item) => (
                      <li key={item}>
                        <Check size={14} color="var(--primary)" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {/* Actionable Participation Checklist */}
            <section className="card stack-sm">
              <div className="row-between">
                <h2 className="section-title">Actionable Participation Checklist</h2>
                <span className="badge badge-teal">
                  {checkedSteps.length}/{selectedTopic.steps.length} done ({progressPct}%)
                </span>
              </div>
              <ProgressBar value={checkedSteps.length} max={selectedTopic.steps.length} />
              <div className="check-list" style={{ marginTop: 6 }}>
                {selectedTopic.steps.map((step, idx) => {
                  const done = checkedSteps.includes(idx);
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={`check-row ${done ? 'checked' : ''}`}
                      onClick={() => toggleTopicStep(selectedTopic.id, idx)}
                    >
                      <span className="check-box">{done && <Check size={12} strokeWidth={3} />}</span>
                      <span className="check-text">
                        <strong>Step {idx + 1}:</strong> {step}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Sidebar: Official Government References + Related Services */}
          <aside className="stack-md">
            {selectedTopic.references?.length > 0 && (
              <section className="card stack-sm">
                <h2 className="section-title" style={{ fontSize: '0.96rem' }}>
                  <ExternalLink size={16} color="var(--primary)" /> Official Gov References
                </h2>
                <div className="stack-sm">
                  {selectedTopic.references.map((ref) => (
                    <a
                      key={ref.url}
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ref-card"
                    >
                      <div className="row-between" style={{ alignItems: 'flex-start', gap: 8 }}>
                        <strong style={{ fontSize: '0.85rem', color: 'var(--ink)' }}>
                          {ref.title}
                        </strong>
                        <ExternalLink size={14} color="var(--primary)" style={{ flexShrink: 0, marginTop: 2 }} />
                      </div>
                      <span className="muted" style={{ fontSize: '0.76rem', lineHeight: 1.42 }}>
                        {ref.desc}
                      </span>
                    </a>
                  ))}
                </div>
              </section>
            )}

            {relatedServices.length > 0 && (
              <section className="card stack-sm">
                <div className="row-between">
                  <h2 className="section-title" style={{ fontSize: '0.96rem' }}>
                    <Building2 size={16} color="var(--primary)" /> Related City Services
                  </h2>
                  <button
                    type="button"
                    className="link-btn"
                    onClick={() => onNavigate('services', 'directory')}
                  >
                    All
                  </button>
                </div>
                {relatedServices.map((svc) => (
                  <button
                    key={svc.id}
                    type="button"
                    className="related-row"
                    onClick={() => onNavigate('services', 'directory')}
                  >
                    <div style={{ minWidth: 0, textAlign: 'left' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--ink)' }}>
                        {svc.name}
                      </div>
                      <div className="muted" style={{ fontSize: '0.74rem' }}>
                        {svc.department} · {svc.processingTime}
                      </div>
                    </div>
                    <ChevronRight size={15} color="var(--primary)" />
                  </button>
                ))}
              </section>
            )}

            <section className="card stack-sm">
              <div className="row-between">
                <h2 className="section-title" style={{ fontSize: '0.96rem' }}>
                  <Bookmark size={16} color="var(--primary)" /> Saved Guides
                </h2>
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => {
                    setSelectedTopicId(null);
                    setOnlyBookmarked(true);
                  }}
                >
                  View ({bookmarkedTopicIds.length})
                </button>
              </div>
              <p className="muted" style={{ fontSize: '0.78rem', lineHeight: 1.45 }}>
                Bookmark this page to keep eligibility rules, requirements, and official government links handy offline.
              </p>
              <button
                type="button"
                className={`btn btn-sm btn-block ${isSaved ? 'btn-secondary' : 'btn-primary'}`}
                onClick={() => toggleBookmarkTopic(selectedTopic.id)}
              >
                <Bookmark size={14} fill={isSaved ? 'currentColor' : 'none'} />
                {isSaved ? 'Saved in Bookmarks' : 'Save to Bookmarks'}
              </button>
            </section>
          </aside>
        </div>

        {/* Related Topics Grid */}
        <section className="section-block" style={{ marginTop: 22 }}>
          <div className="section-head">
            <h2 className="section-title">Related Civic Topics</h2>
            <button type="button" className="link-btn" onClick={() => setSelectedTopicId(null)}>
              All Guides <ChevronRight size={15} />
            </button>
          </div>
          <div className="explore-grid">
            {fallbackRelated.map((topic) => {
              const saved = bookmarkedTopicIds.includes(topic.id);
              return (
                <article key={topic.id} className="explore-card">
                  <button
                    type="button"
                    className="explore-art-btn"
                    onClick={() => openTopic(topic.id)}
                  >
                    <TopicIllustration kind={topic.illustration} compact />
                    <span className="explore-art-pill">{topic.tag}</span>
                  </button>
                  <button
                    type="button"
                    className={`explore-bookmark-btn ${saved ? 'saved' : ''}`}
                    onClick={() => toggleBookmarkTopic(topic.id)}
                    aria-label={saved ? 'Remove bookmark' : 'Bookmark guide'}
                  >
                    <Bookmark size={15} fill={saved ? 'currentColor' : 'none'} />
                  </button>
                  <div className="explore-card-body">
                    <button
                      type="button"
                      style={{ textAlign: 'left' }}
                      onClick={() => openTopic(topic.id)}
                    >
                      <h3 className="explore-card-title">{topic.title}</h3>
                    </button>
                    <p className="explore-card-desc">{topic.summary}</p>
                    <div className="explore-card-footer">
                      <span className="muted" style={{ fontSize: '0.75rem' }}>
                        {topic.readTime}
                      </span>
                      <button
                        type="button"
                        className="link-btn"
                        onClick={() => openTopic(topic.id)}
                      >
                        Read Page <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // Interactive Explore Hub
  // =========================================================================
  return (
    <div>
      <PageHeader
        eyebrow={t('screens.exploreEyebrow')}
        title={t('screens.exploreTitle')}
        subtitle={t('screens.exploreSubtitle')}
        actions={
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setOnlyBookmarked((v) => !v)}
          >
            <Bookmark size={15} fill={onlyBookmarked ? 'currentColor' : 'none'} />
            Bookmarked ({bookmarkedTopicIds.length})
          </button>
        }
      />

      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder="Search civic guides, voting, FOIA, 311, transit..."
      />

      {/* Category Filter Pills */}
      <div className="chip-row">
        {EXPLORE_CATEGORIES.map((c) => {
          const count =
            c.id === 'all'
              ? EXPLORE_TOPICS.length
              : EXPLORE_TOPICS.filter((t) => t.category === c.id).length;
          return (
            <button
              key={c.id}
              type="button"
              className={`chip ${category === c.id && !onlyBookmarked ? 'active' : ''}`}
              onClick={() => {
                setCategory(c.id);
                setOnlyBookmarked(false);
              }}
            >
              {c.label} ({count})
            </button>
          );
        })}
        <button
          type="button"
          className={`chip ${onlyBookmarked ? 'active' : ''}`}
          onClick={() => setOnlyBookmarked((v) => !v)}
        >
          ★ Bookmarked ({bookmarkedTopicIds.length})
        </button>
      </div>

      {filteredTopics.length === 0 ? (
        <EmptyState
          icon={Compass}
          title={onlyBookmarked ? 'No bookmarked guides yet' : 'No matching civic guides'}
          description={
            onlyBookmarked
              ? 'Tap the bookmark icon on any topic card to save it here for quick reading.'
              : 'Try a different keyword or reset your category filter.'
          }
          action={
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setQuery('');
                setCategory('all');
                setOnlyBookmarked(false);
              }}
            >
              Show All Guides
            </button>
          }
        />
      ) : (
        <div className="explore-grid">
          {filteredTopics.map((topic) => {
            const isSaved = bookmarkedTopicIds.includes(topic.id);
            const checkedCount = (topicStepChecks[topic.id] || []).length;
            const totalSteps = topic.steps.length;
            return (
              <article key={topic.id} className="explore-card">
                <button
                  type="button"
                  className="explore-art-btn"
                  onClick={() => openTopic(topic.id)}
                  aria-label={`Open guide: ${topic.title}`}
                >
                  <TopicIllustration kind={topic.illustration} compact />
                  <span className="explore-art-pill">{topic.tag}</span>
                </button>

                <button
                  type="button"
                  className={`explore-bookmark-btn ${isSaved ? 'saved' : ''}`}
                  onClick={() => toggleBookmarkTopic(topic.id)}
                  aria-label={isSaved ? 'Remove bookmark' : 'Bookmark guide'}
                >
                  <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} />
                </button>

                <div className="explore-card-body">
                  <div className="row-between" style={{ gap: 6 }}>
                    <span className="muted" style={{ fontSize: '0.74rem', fontWeight: 600 }}>
                      <Clock size={12} style={{ verticalAlign: '-1px', marginRight: 4 }} />
                      {topic.readTime}
                    </span>
                    <span className="badge badge-navy">{topic.impact}</span>
                  </div>

                  <button
                    type="button"
                    style={{ textAlign: 'left' }}
                    onClick={() => openTopic(topic.id)}
                  >
                    <h3 className="explore-card-title">{topic.title}</h3>
                  </button>

                  <p className="explore-card-desc">{topic.summary}</p>

                  {checkedCount > 0 && (
                    <div>
                      <div className="row-between" style={{ marginBottom: 4, fontSize: '0.72rem' }}>
                        <span className="muted" style={{ fontWeight: 600 }}>
                          Checklist progress
                        </span>
                        <span style={{ fontWeight: 700, color: 'var(--primary)' }}>
                          {checkedCount}/{totalSteps}
                        </span>
                      </div>
                      <ProgressBar value={checkedCount} max={totalSteps} height={6} />
                    </div>
                  )}

                  <div className="explore-card-footer">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => openTopic(topic.id)}
                    >
                      Open Guide <ChevronRight size={14} />
                    </button>
                    <button
                      type="button"
                      className="link-btn"
                      onClick={() => onNavigate(topic.ctaScreen, topic.ctaSubTab)}
                    >
                      {topic.ctaLabel}
                    </button>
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
