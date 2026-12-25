import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Lightbulb,
  RotateCcw,
  ArrowUpRight,
  BookPlus,
  ListOrdered
} from 'lucide-react';
import { useCivic } from '../context/CivicContext';
import { CIVIC_GUIDES } from '../data/civicData';
import { PageHeader, ProgressBar } from '../components/common';

export default function GuidanceScreen({ initialGuideId = null, onNavigate, onNewEntry }) {
  const {
    guidanceChecks = {},
    toggleGuidanceStep,
    markGuidanceStepDone,
    resetGuidance,
    t
  } = useCivic();

  const [selectedGuideId, setSelectedGuideId] = useState(initialGuideId || CIVIC_GUIDES[0].id);
  const [stepIndex, setStepIndex] = useState(0);

  const guide = useMemo(
    () => CIVIC_GUIDES.find((g) => g.id === selectedGuideId) || CIVIC_GUIDES[0],
    [selectedGuideId]
  );

  const completedSteps = guidanceChecks[guide.id] || [];
  const totalSteps = guide.steps.length;
  const currentStep = guide.steps[Math.min(stepIndex, totalSteps - 1)];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === totalSteps - 1;
  const isCurrentDone = completedSteps.includes(stepIndex);
  const progressPct = Math.round((completedSteps.length / totalSteps) * 100);
  const allComplete = completedSteps.length === totalSteps;

  const overall = useMemo(() => {
    let total = 0;
    let done = 0;
    CIVIC_GUIDES.forEach((g) => {
      total += g.steps.length;
      done += (guidanceChecks[g.id] || []).length;
    });
    return { total, done, pct: total > 0 ? Math.round((done / total) * 100) : 0 };
  }, [guidanceChecks]);

  const selectGuide = (id) => {
    setSelectedGuideId(id);
    const doneList = guidanceChecks[id] || [];
    const targetGuide = CIVIC_GUIDES.find((g) => g.id === id);
    if (targetGuide) {
      const nextUndone = targetGuide.steps.findIndex((_, idx) => !doneList.includes(idx));
      setStepIndex(nextUndone >= 0 ? nextUndone : 0);
    } else {
      setStepIndex(0);
    }
  };

  const handleNext = () => {
    markGuidanceStepDone(guide.id, stepIndex);
    if (!isLast) {
      setStepIndex((i) => Math.min(totalSteps - 1, i + 1));
    }
  };

  const handlePrev = () => {
    if (!isFirst) {
      setStepIndex((i) => Math.max(0, i - 1));
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow={t('screens.guidanceEyebrow')}
        title={t('screens.guidanceTitle')}
        subtitle={t('screens.guidanceSubtitle')}
        actions={
          <span className="badge badge-teal" style={{ padding: '7px 13px', fontSize: '0.8rem' }}>
            <ListOrdered size={14} /> Overall: {overall.done}/{overall.total} steps ({overall.pct}%)
          </span>
        }
      />

      {/* Guide Selector Cards */}
      <div className="guide-selector-row">
        {CIVIC_GUIDES.map((g) => {
          const doneCount = (guidanceChecks[g.id] || []).length;
          const pct = Math.round((doneCount / g.steps.length) * 100);
          const active = g.id === guide.id;
          return (
            <button
              key={g.id}
              type="button"
              className={`guide-pill-card ${active ? 'active' : ''}`}
              onClick={() => selectGuide(g.id)}
            >
              <div className="row-between" style={{ width: '100%' }}>
                <span className={`badge ${doneCount === g.steps.length ? 'badge-success' : 'badge-teal'}`}>
                  {doneCount === g.steps.length ? 'Completed ✓' : g.tag}
                </span>
                <span className="muted" style={{ fontSize: '0.73rem', fontWeight: 700 }}>
                  {doneCount}/{g.steps.length}
                </span>
              </div>
              <div className="guide-pill-title">{g.title}</div>
              <ProgressBar value={pct} max={100} height={5} />
            </button>
          );
        })}
      </div>

      {/* Main Interactive Stepper Card */}
      <section className="card guidance-stage">
        {/* Progress Header */}
        <div className="row-between" style={{ flexWrap: 'wrap', gap: 10 }}>
          <div>
            <span className="badge badge-navy" style={{ marginBottom: 6 }}>
              {guide.tag} · {guide.duration}
            </span>
            <h2 className="guidance-title">{guide.title}</h2>
            <p className="muted" style={{ marginTop: 3 }}>{guide.summary}</p>
          </div>
          <div className="guidance-progress-badge">
            <strong>{progressPct}%</strong>
            <span>{completedSteps.length}/{totalSteps} done</span>
          </div>
        </div>

        <div style={{ margin: '14px 0 16px' }}>
          <ProgressBar value={completedSteps.length} max={totalSteps} height={9} />
        </div>

        {/* Numbered Step Navigator Pills */}
        <div className="step-pills-row" role="tablist" aria-label="Guide steps">
          {guide.steps.map((s, idx) => {
            const done = completedSteps.includes(idx);
            const active = idx === stepIndex;
            return (
              <button
                key={s.title}
                type="button"
                role="tab"
                aria-selected={active}
                className={`step-pill ${active ? 'active' : ''} ${done ? 'done' : ''}`}
                onClick={() => setStepIndex(idx)}
              >
                <span className="step-pill-num">
                  {done ? <Check size={13} strokeWidth={3} /> : idx + 1}
                </span>
                <span className="step-pill-label">Step {idx + 1}</span>
              </button>
            );
          })}
        </div>

        {/* Active Step Instruction Panel */}
        <article key={`${guide.id}-${stepIndex}`} className="step-panel">
          <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
            <span className="step-number-chip">
              Step {stepIndex + 1} of {totalSteps}
            </span>
            <span className="entry-meta-item muted" style={{ fontWeight: 600 }}>
              <Clock size={13} /> Est. {currentStep.duration}
            </span>
          </div>

          <h3 className="step-panel-title">
            {stepIndex + 1}. {currentStep.title}
          </h3>

          <p className="step-panel-text">{currentStep.explanation}</p>

          <div className="step-tip-box">
            <Lightbulb size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: 1 }} />
            <div>
              <strong style={{ fontSize: '0.82rem', color: 'var(--ink)' }}>Helpful Tip: </strong>
              <span style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                {currentStep.tip}
              </span>
            </div>
          </div>

          {/* Toggle Step Complete */}
          <button
            type="button"
            className={`check-row ${isCurrentDone ? 'checked' : ''}`}
            onClick={() => toggleGuidanceStep(guide.id, stepIndex)}
          >
            <span className="check-box">
              {isCurrentDone && <Check size={12} strokeWidth={3} />}
            </span>
            <span className="check-text" style={{ fontWeight: 600 }}>
              {isCurrentDone
                ? `Step ${stepIndex + 1} marked complete`
                : `Mark Step ${stepIndex + 1} as completed`}
            </span>
          </button>
        </article>

        {/* Completion Banner */}
        {allComplete && (
          <div className="guidance-complete-banner">
            <CheckCircle2 size={20} color="var(--success)" />
            <div style={{ flex: 1 }}>
              <strong style={{ fontSize: '0.9rem' }}>All {totalSteps} steps completed!</strong>
              <div className="muted" style={{ fontSize: '0.8rem' }}>
                You are ready to take action on {guide.title.replace(/^How to\s+/i, '').toLowerCase()}.
              </div>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onNavigate?.(guide.ctaScreen, guide.ctaSubTab)}
            >
              {guide.ctaLabel} <ArrowUpRight size={14} />
            </button>
          </div>
        )}

        {/* Navigation Footer: Previous & Next */}
        <div className="guidance-footer">
          <div className="row-wrap" style={{ gap: 8 }}>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={isFirst}
              style={{ opacity: isFirst ? 0.45 : 1, pointerEvents: isFirst ? 'none' : 'auto' }}
              onClick={handlePrev}
            >
              <ArrowLeft size={16} /> Previous
            </button>

            {completedSteps.length > 0 && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  resetGuidance(guide.id);
                  setStepIndex(0);
                }}
              >
                <RotateCcw size={14} /> Reset
              </button>
            )}
          </div>

          <div className="row-wrap" style={{ gap: 8 }}>
            {onNewEntry && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() =>
                  onNewEntry({
                    title: `Walkthrough Notes: ${guide.title}`,
                    category: 'policy-note',
                    tags: ['guidance', 'step-by-step'],
                    notes: `Completed ${completedSteps.length}/${totalSteps} steps for "${guide.title}".`,
                    checklist: guide.steps.map((s, idx) => ({
                      id: `gd-${Date.now()}-${idx}`,
                      text: `${idx + 1}. ${s.title}`,
                      done: completedSteps.includes(idx)
                    }))
                  })
                }
              >
                <BookPlus size={15} /> Save to Journal
              </button>
            )}

            <button type="button" className="btn btn-primary" onClick={handleNext}>
              {isLast ? (
                allComplete ? (
                  <>
                    Finish <Check size={16} />
                  </>
                ) : (
                  <>
                    Complete Step {totalSteps} <Check size={16} />
                  </>
                )
              ) : (
                <>
                  Next Step <ArrowRight size={16} />
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Complete Numbered Overview List */}
      <section className="card section-block" style={{ marginTop: 18 }}>
        <div className="section-head">
          <h3 className="section-title">All Numbered Instructions</h3>
          <span className="muted">Tap any step to jump there</span>
        </div>
        <div className="stack-sm">
          {guide.steps.map((s, idx) => {
            const done = completedSteps.includes(idx);
            const active = idx === stepIndex;
            return (
              <button
                key={s.title}
                type="button"
                className={`guide-overview-row ${active ? 'active' : ''} ${done ? 'done' : ''}`}
                onClick={() => setStepIndex(idx)}
              >
                <span className="guide-overview-num">
                  {done ? <Check size={13} strokeWidth={3} /> : idx + 1}
                </span>
                <div style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--ink)' }}>
                    {s.title}
                  </div>
                  <div className="muted" style={{ fontSize: '0.78rem' }}>
                    {s.explanation}
                  </div>
                </div>
                <span className={`badge ${done ? 'badge-success' : 'badge-neutral'}`}>
                  {done ? 'Done' : s.duration}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
