import React, { useMemo, useState } from 'react';
import {
  ClipboardCheck,
  ShieldCheck,
  FileText,
  Check,
  Plus,
  Trash2,
  RotateCcw,
  CheckCheck,
  BookPlus,
  Clock,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useCivic } from '../context/CivicContext';
import { REQUIREMENT_CATEGORIES, REQUIREMENT_KITS } from '../data/civicData';
import { PageHeader, SearchBar, ProgressBar, EmptyState } from '../components/common';

export default function RequirementsScreen({ onNewEntry }) {
  const {
    requirementChecks = {},
    customRequirements = {},
    toggleRequirementItem,
    markAllRequirementKit,
    resetRequirementKit,
    addCustomRequirement,
    removeCustomRequirement,
    t
  } = useCivic();

  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState(['req-passport', 'req-voter']);
  const [drafts, setDrafts] = useState({});

  const getAllItems = (kit) => [...kit.documents, ...(customRequirements[kit.id] || [])];

  // Overall progress across every requirement kit
  const totals = useMemo(() => {
    let totalItems = 0;
    let completedItems = 0;
    let readyKits = 0;

    REQUIREMENT_KITS.forEach((kit) => {
      const items = [...kit.documents, ...(customRequirements[kit.id] || [])];
      const checked = (requirementChecks[kit.id] || []).filter((id) =>
        items.some((item) => item.id === id)
      ).length;
      totalItems += items.length;
      completedItems += checked;
      if (items.length > 0 && checked === items.length) readyKits += 1;
    });

    const pct = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
    return { totalItems, completedItems, remaining: totalItems - completedItems, readyKits, pct };
  }, [requirementChecks, customRequirements]);

  const filteredKits = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REQUIREMENT_KITS.filter((kit) => {
      if (category !== 'all' && kit.category !== category) return false;
      if (!q) return true;
      return (
        kit.title.toLowerCase().includes(q) ||
        kit.department.toLowerCase().includes(q) ||
        kit.eligibility.some((e) => e.toLowerCase().includes(q)) ||
        kit.documents.some((d) => d.label.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  const toggleExpand = (kitId) => {
    setExpandedIds((prev) =>
      prev.includes(kitId) ? prev.filter((id) => id !== kitId) : [...prev, kitId]
    );
  };

  const handleAddCustom = (kitId) => {
    const text = (drafts[kitId] || '').trim();
    if (!text) return;
    addCustomRequirement(kitId, text);
    setDrafts((prev) => ({ ...prev, [kitId]: '' }));
    if (!expandedIds.includes(kitId)) {
      setExpandedIds((prev) => [...prev, kitId]);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow={t('screens.requirementsEyebrow')}
        title={t('screens.requirementsTitle')}
        subtitle={t('screens.requirementsSubtitle')}
      />

      {/* Overall Readiness Summary Banner */}
      <section className="hero-card req-summary-card">
        <div className="hero-top">
          <span className="ward-pill">
            <ClipboardCheck size={13} /> Saved Locally &amp; Auto-Synced
          </span>
          <span className="ward-pill" style={{ background: 'rgba(56,189,248,0.22)' }}>
            {totals.pct}% Overall Ready
          </span>
        </div>

        <div className="req-hero-stats">
          <div>
            <div className="hero-stat-value">{totals.completedItems}/{totals.totalItems}</div>
            <div className="hero-stat-label">Requirements Completed</div>
          </div>
          <div>
            <div className="hero-stat-value">{totals.remaining}</div>
            <div className="hero-stat-label">Remaining Items</div>
          </div>
          <div>
            <div className="hero-stat-value">{totals.readyKits}/{REQUIREMENT_KITS.length}</div>
            <div className="hero-stat-label">Kits 100% Ready</div>
          </div>
        </div>

        <div style={{ position: 'relative', zIndex: 1, marginTop: 16 }}>
          <div className="progress-track" style={{ height: 10, background: 'rgba(255,255,255,0.2)' }}>
            <div
              className="progress-fill"
              style={{
                width: `${totals.pct}%`,
                background: 'linear-gradient(90deg, #7DD3FC 0%, #FFFFFF 100%)'
              }}
            />
          </div>
        </div>
      </section>

      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder="Search passport, Real ID, voter ID, permit, utility relief, FOIA..."
      />

      {/* Category Filter Pills */}
      <div className="chip-row">
        {REQUIREMENT_CATEGORIES.map((c) => {
          const count =
            c.id === 'all'
              ? REQUIREMENT_KITS.length
              : REQUIREMENT_KITS.filter((k) => k.category === c.id).length;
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

      {/* Requirement Kits */}
      {filteredKits.length === 0 ? (
        <EmptyState
          icon={ClipboardCheck}
          title="No matching requirement kits"
          description="Try clearing your search term or switching to All Kits."
          action={
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setQuery('');
                setCategory('all');
              }}
            >
              Show All Kits
            </button>
          }
        />
      ) : (
        <div className="stack-md">
          {filteredKits.map((kit) => {
            const items = getAllItems(kit);
            const checkedIds = (requirementChecks[kit.id] || []).filter((id) =>
              items.some((item) => item.id === id)
            );
            const requiredItems = items.filter((item) => item.required);
            const requiredDone = requiredItems.filter((item) => checkedIds.includes(item.id)).length;
            const pct = items.length > 0 ? Math.round((checkedIds.length / items.length) * 100) : 0;
            const isComplete = items.length > 0 && checkedIds.length === items.length;
            const isExpanded = expandedIds.includes(kit.id);

            return (
              <article
                key={kit.id}
                className={`card req-kit-card ${isComplete ? 'req-kit-complete' : ''}`}
              >
                {/* Header Summary */}
                <button
                  type="button"
                  className="req-kit-head"
                  onClick={() => toggleExpand(kit.id)}
                  aria-expanded={isExpanded}
                >
                  <div style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
                    <div className="row-wrap" style={{ marginBottom: 6 }}>
                      <span className="badge badge-navy">{kit.department}</span>
                      <span className={`badge ${isComplete ? 'badge-success' : 'badge-teal'}`}>
                        {isComplete ? 'Ready ✓' : `${checkedIds.length}/${items.length} Done`}
                      </span>
                      <span className="badge badge-neutral">{kit.fee}</span>
                    </div>
                    <h2 className="req-kit-title">{kit.title}</h2>
                    <div className="entry-meta" style={{ marginTop: 4 }}>
                      <span className="entry-meta-item">
                        <Clock size={13} /> {kit.processingTime}
                      </span>
                      <span className="entry-meta-item">
                        <FileText size={13} /> Required docs: {requiredDone}/{requiredItems.length}
                      </span>
                    </div>
                  </div>

                  <div className="req-kit-right">
                    <span className="req-pct">{pct}%</span>
                    <span className="icon-btn" style={{ width: 34, height: 34 }}>
                      {isExpanded ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                    </span>
                  </div>
                </button>

                <div style={{ marginTop: 10 }}>
                  <ProgressBar value={checkedIds.length} max={items.length} />
                </div>

                {/* Expanded Body: Eligibility + Interactive Document Checklist */}
                {isExpanded && (
                  <div className="req-kit-body">
                    {/* Eligibility Criteria */}
                    <div className="req-eligibility-box">
                      <div className="req-subhead">
                        <ShieldCheck size={16} color="var(--primary)" /> Eligibility Criteria
                      </div>
                      <ul className="info-check-list">
                        {kit.eligibility.map((rule) => (
                          <li key={rule}>
                            <Check size={14} color="var(--success)" />
                            <span>{rule}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Necessary Documents Interactive Checklist */}
                    <div>
                      <div className="row-between" style={{ marginBottom: 8, flexWrap: 'wrap' }}>
                        <div className="req-subhead" style={{ marginBottom: 0 }}>
                          <FileText size={16} color="var(--primary)" /> Necessary Documents Checklist
                        </div>
                        <div className="row-wrap" style={{ gap: 6 }}>
                          {!isComplete && (
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm"
                              onClick={() =>
                                markAllRequirementKit(
                                  kit.id,
                                  items.map((i) => i.id)
                                )
                              }
                            >
                              <CheckCheck size={14} /> Check All
                            </button>
                          )}
                          {checkedIds.length > 0 && (
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={() => resetRequirementKit(kit.id)}
                            >
                              <RotateCcw size={13} /> Reset
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="check-list">
                        {items.map((item) => {
                          const done = checkedIds.includes(item.id);
                          return (
                            <div
                              key={item.id}
                              className={`check-row ${done ? 'checked' : ''}`}
                              role="checkbox"
                              aria-checked={done}
                              tabIndex={0}
                              onClick={() => toggleRequirementItem(kit.id, item.id)}
                              onKeyDown={(e) => {
                                if (e.key === ' ' || e.key === 'Enter') {
                                  e.preventDefault();
                                  toggleRequirementItem(kit.id, item.id);
                                }
                              }}
                            >
                              <span className="check-box">
                                {done && <Check size={12} strokeWidth={3} />}
                              </span>
                              <span className="check-text" style={{ flex: 1 }}>
                                {item.label}
                              </span>
                              <span
                                className={`badge ${
                                  item.custom
                                    ? 'badge-warm'
                                    : item.required
                                    ? 'badge-navy'
                                    : 'badge-neutral'
                                }`}
                                style={{ fontSize: '0.66rem', flexShrink: 0 }}
                              >
                                {item.custom ? 'Custom' : item.required ? 'Required' : 'Optional'}
                              </span>
                              {item.custom && (
                                <button
                                  type="button"
                                  className="btn-ghost"
                                  style={{ padding: 4, borderRadius: 6 }}
                                  aria-label="Remove custom item"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    removeCustomRequirement(kit.id, item.id);
                                  }}
                                >
                                  <Trash2 size={14} />
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {/* Add Custom Requirement Item */}
                      <div className="row-wrap" style={{ flexWrap: 'nowrap', marginTop: 10 }}>
                        <input
                          className="input"
                          style={{ height: 38, fontSize: '0.84rem' }}
                          placeholder="Add personal reminder or extra document..."
                          value={drafts[kit.id] || ''}
                          onChange={(e) =>
                            setDrafts((prev) => ({ ...prev, [kit.id]: e.target.value }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddCustom(kit.id);
                            }
                          }}
                        />
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          style={{ height: 38 }}
                          onClick={() => handleAddCustom(kit.id)}
                        >
                          <Plus size={15} /> Add
                        </button>
                      </div>
                    </div>

                    {/* Footer Action */}
                    <div className="row-between" style={{ paddingTop: 6, borderTop: '1px solid var(--border)', flexWrap: 'wrap' }}>
                      <span className="muted" style={{ fontSize: '0.78rem' }}>
                        Progress saved automatically on this device
                      </span>
                      {onNewEntry && (
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() =>
                            onNewEntry({
                              title: `Requirements Prep: ${kit.title}`,
                              category: kit.category === 'voting' ? 'voting' : 'policy-note',
                              tags: ['requirements', kit.category],
                              notes: `Department: ${kit.department}\nFee: ${kit.fee}\nProcessing: ${kit.processingTime}\nProgress: ${checkedIds.length}/${items.length} completed`,
                              checklist: items.map((item) => ({
                                id: `rn-${Date.now()}-${item.id}`,
                                text: item.label,
                                done: checkedIds.includes(item.id)
                              }))
                            })
                          }
                        >
                          <BookPlus size={14} /> Log Checklist in Journal
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
