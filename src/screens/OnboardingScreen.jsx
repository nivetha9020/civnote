import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Landmark,
  CheckCircle2,
  BookOpen,
  Building2,
  Vote,
  Sparkles
} from 'lucide-react';
import {
  JournalIllustration,
  ServicesIllustration,
  EngageIllustration
} from '../components/onboarding/OnboardingIllustrations';

const SLIDES = [
  {
    id: 'journal',
    eyebrow: 'Welcome to CivNote',
    title: 'Capture Every Civic Moment in One Journal',
    description:
      'Log town halls, public comments, volunteer shifts, and policy research with interactive checklists, tags, photos, and private reflections.',
    Illustration: JournalIllustration,
    icon: BookOpen,
    highlights: [
      'Structured notes & action checklists',
      'Cards & timeline journal views',
      'Export anytime to Markdown or JSON'
    ]
  },
  {
    id: 'services',
    eyebrow: 'Government Services & 311',
    title: 'Navigate City Services & Track Issues Easily',
    description:
      'Browse local departments, prep required documents before you visit, and submit trackable 311 street reports with live status steps.',
    Illustration: ServicesIllustration,
    icon: Building2,
    highlights: [
      '12 municipal service guides & checklists',
      'One-tap 311 issue reporting & tracking',
      'Auto-links tickets to your journal'
    ]
  },
  {
    id: 'engage',
    eyebrow: 'Community & Voting',
    title: 'Connect with Leaders & Prepare Your Vote',
    description:
      'RSVP for neighborhood meetings, message elected officials with ready templates, vote in local polls, and keep personal ballot measure notes.',
    Illustration: EngageIllustration,
    icon: Vote,
    highlights: [
      'RSVP schedule & outreach templates',
      'Live community polls & petitions',
      'Private voter checklist & ballot notes'
    ]
  }
];

export default function OnboardingScreen({ onFinish }) {
  const [step, setStep] = useState(0);
  const touchStartX = useRef(null);

  const isFirst = step === 0;
  const isLast = step === SLIDES.length - 1;
  const slide = SLIDES[step];
  const Illustration = slide.Illustration;
  const Icon = slide.icon;

  const goNext = () => {
    if (isLast) {
      onFinish?.();
    } else {
      setStep((s) => Math.min(SLIDES.length - 1, s + 1));
    }
  };

  const goPrev = () => {
    if (!isFirst) setStep((s) => Math.max(0, s - 1));
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (dx < -48 && !isLast) goNext();
    if (dx > 48 && !isFirst) goPrev();
  };

  return (
    <div
      className="onboarding-shell"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Decorative navy & sky blobs */}
      <div className="ob-bg-blob ob-bg-blob-1" aria-hidden="true" />
      <div className="ob-bg-blob ob-bg-blob-2" aria-hidden="true" />

      <div className="onboarding-card">
        {/* Top bar: Brand + Skip */}
        <header className="ob-header">
          <div className="brand-mark">
            <div className="brand-logo">
              <Landmark size={18} strokeWidth={2.2} />
            </div>
            <div>
              <div className="brand-name">CivNote</div>
              <div className="brand-tagline">Step {step + 1} of {SLIDES.length}</div>
            </div>
          </div>

          <button type="button" className="ob-skip-btn" onClick={onFinish}>
            Skip
          </button>
        </header>

        {/* Animated Slide Content */}
        <div key={slide.id} className="ob-body">
          <div className="ob-visual">
            <Illustration />
          </div>

          <div className="ob-content">
            <span className="ob-eyebrow">
              <Icon size={13} />
              {slide.eyebrow}
            </span>

            <h1 className="ob-title">{slide.title}</h1>
            <p className="ob-desc">{slide.description}</p>

            <ul className="ob-highlights">
              {slide.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} color="var(--primary)" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer: Dots + Previous / Next / Get Started */}
        <footer className="ob-footer">
          <div className="ob-dots" role="tablist" aria-label="Onboarding steps">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === step}
                aria-label={`Go to step ${idx + 1}: ${s.eyebrow}`}
                className={`ob-dot ${idx === step ? 'active' : ''}`}
                onClick={() => setStep(idx)}
              />
            ))}
          </div>

          <div className="ob-actions">
            <button
              type="button"
              className="btn btn-secondary ob-btn-prev"
              onClick={goPrev}
              disabled={isFirst}
              style={{ opacity: isFirst ? 0.45 : 1, pointerEvents: isFirst ? 'none' : 'auto' }}
            >
              <ArrowLeft size={16} /> Previous
            </button>

            <button
              type="button"
              className="btn btn-primary ob-btn-next"
              onClick={goNext}
            >
              {isLast ? (
                <>
                  <Sparkles size={16} /> Get Started
                </>
              ) : (
                <>
                  Next <ArrowRight size={16} />
                </>
              )}
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
