import React, { useMemo, useState } from 'react';
import {
  Building2,
  Bookmark,
  Clock,
  Phone,
  MapPin,
  Check,
  AlertTriangle,
  BookPlus,
  ChevronRight,
  MessageSquarePlus,
  ArrowLeft,
  Users,
  FileBadge2,
  Home,
  Bus,
  HeartPulse,
  Briefcase,
  Calendar,
  ArrowUpRight,
  Megaphone,
  Send
} from 'lucide-react';
import { useCivic } from '../context/CivicContext';
import {
  GOV_SERVICES,
  GOV_SERVICE_CATEGORIES,
  ISSUE_CATEGORIES,
  CIVIC_EVENTS,
  formatShortDate
} from '../data/civicData';
import Modal from '../components/Modal';
import { SearchBar, PageHeader, ProgressBar, EmptyState } from '../components/common';

const STATUS_STEPS = ['Submitted', 'Assigned', 'In Progress', 'Resolved'];

const CAT_ICONS = {
  alert: AlertTriangle,
  users: Users,
  id: FileBadge2,
  home: Home,
  bus: Bus,
  heart: HeartPulse,
  briefcase: Briefcase
};

export default function ServicesScreen({
  initialTab = 'directory',
  onOpenReport,
  onNavigate,
  onNewEntry
}) {
  const {
    savedServiceIds,
    serviceDocChecks,
    toggleSaveService,
    toggleServiceDoc,
    requests,
    advanceRequestStatus,
    rsvpedEventIds,
    toggleRsvp,
    t
  } = useCivic();

  const initialCategoryId =
    initialTab === 'requests' || initialTab === 'grievances'
      ? 'grievances'
      : initialTab === 'meetings'
      ? 'meetings'
      : GOV_SERVICE_CATEGORIES.some((c) => c.id === initialTab)
      ? initialTab
      : null;

  const [selectedCategoryId, setSelectedCategoryId] = useState(initialCategoryId);
  const [tab, setTab] = useState(
    initialTab === 'requests' ? 'requests' : initialTab === 'meetings' ? 'meetings' : 'directory'
  );
  const [query, setQuery] = useState('');
  const [onlySaved, setOnlySaved] = useState(initialTab === 'saved');
  const [activeService, setActiveService] = useState(null);
  const [noteDrafts, setNoteDrafts] = useState({});

  const selectedCategory = useMemo(
    () => GOV_SERVICE_CATEGORIES.find((c) => c.id === selectedCategoryId) || null,
    [selectedCategoryId]
  );

  const openRequestsCount = requests.filter((r) => r.status !== 'Resolved').length;

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GOV_SERVICES.filter((svc) => {
      if (onlySaved && !savedServiceIds.includes(svc.id)) return false;
      if (!q) return true;
      return (
        svc.name.toLowerCase().includes(q) ||
        svc.department.toLowerCase().includes(q) ||
        svc.summary.toLowerCase().includes(q)
      );
    });
  }, [query, onlySaved, savedServiceIds]);

  const openCategoryPage = (categoryId) => {
    setSelectedCategoryId(categoryId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submitFollowUpNote = (ticketId) => {
    const text = (noteDrafts[ticketId] || '').trim();
    if (!text) return;
    advanceRequestStatus(ticketId, text);
    setNoteDrafts((prev) => ({ ...prev, [ticketId]: '' }));
  };

  const renderServiceCard = (svc) => {
    const saved = savedServiceIds.includes(svc.id);
    const checked = (serviceDocChecks[svc.id] || []).length;
    const total = svc.documents.length;
    const pct = Math.round((checked / total) * 100);
    return (
      <article key={svc.id} className="card card-interactive stack-sm">
        <div className="row-between">
          <span className="badge badge-navy">{svc.department}</span>
          <button
            type="button"
            className="icon-btn"
            style={{ width: 32, height: 32 }}
            onClick={() => toggleSaveService(svc.id)}
            aria-label={saved ? 'Remove saved service' : 'Save service'}
          >
            <Bookmark
              size={15}
              color={saved ? 'var(--primary)' : 'var(--ink-muted)'}
              fill={saved ? 'var(--primary)' : 'none'}
            />
          </button>
        </div>

        <div>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 4 }}>{svc.name}</h3>
          <p className="muted" style={{ lineHeight: 1.48 }}>
            {svc.summary}
          </p>
        </div>

        <div className="row-wrap muted" style={{ fontSize: '0.76rem' }}>
          <span className="entry-meta-item">
            <Clock size={13} /> {svc.processingTime}
          </span>
          <span className="badge badge-success">{svc.fee}</span>
        </div>

        <div>
          <div className="row-between" style={{ marginBottom: 5 }}>
            <span className="muted" style={{ fontSize: '0.75rem', fontWeight: 600 }}>
              Document prep checklist
            </span>
            <span className="muted" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
              {checked}/{total} ready
            </span>
          </div>
          <ProgressBar value={pct} max={100} />
        </div>

        <div className="row-between" style={{ paddingTop: 6 }}>
          <span className="muted" style={{ fontSize: '0.75rem' }}>
            {svc.onlineAvailable ? 'Online & In-Person' : 'In-Person Only'}
          </span>
          <button type="button" className="link-btn" onClick={() => setActiveService(svc)}>
            Open Checklist <ChevronRight size={15} />
          </button>
        </div>
      </article>
    );
  };

  const renderRequestCard = (req) => {
    const currentIdx = STATUS_STEPS.indexOf(req.status);
    const urgencyClass =
      req.urgency === 'High'
        ? 'badge-danger'
        : req.urgency === 'Medium'
        ? 'badge-warning'
        : 'badge-neutral';
    return (
      <article key={req.id} className="card stack-sm">
        <div className="row-between" style={{ flexWrap: 'wrap' }}>
          <div className="row-wrap">
            <span style={{ fontWeight: 800, fontSize: '0.9rem', color: 'var(--primary)' }}>
              #{req.id}
            </span>
            <span className={`badge ${urgencyClass}`}>{req.urgency} Priority</span>
            <span className="badge badge-neutral">{req.department}</span>
          </div>
          <span className="muted">Updated {formatShortDate(req.updatedAt)}</span>
        </div>

        <div>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{req.category}</h3>
          <div className="entry-meta" style={{ marginTop: 3 }}>
            <span className="entry-meta-item">
              <MapPin size={13} /> {req.location}
            </span>
          </div>
        </div>

        <p className="muted" style={{ lineHeight: 1.5, color: 'var(--ink-secondary)' }}>
          {req.description}
        </p>

        {req.photo && <img src={req.photo} alt={req.category} className="photo-preview" />}

        <div className="stepper">
          {STATUS_STEPS.map((step, i) => {
            const cls =
              req.status === 'Resolved' || i < currentIdx
                ? 'done'
                : i === currentIdx
                ? 'current'
                : '';
            return (
              <div key={step} className={`step-node ${cls}`}>
                <div className="step-bar" />
                <span className="step-label">{step}</span>
              </div>
            );
          })}
        </div>

        <div
          className="stack-sm"
          style={{ background: 'var(--surface-muted)', padding: 12, borderRadius: 12 }}
        >
          <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--ink-secondary)' }}>
            Status Log
          </span>
          {req.updates.map((u, idx) => (
            <div key={idx} className="row-between" style={{ alignItems: 'flex-start', gap: 10 }}>
              <span style={{ fontSize: '0.82rem', color: 'var(--ink)' }}>{u.text}</span>
              <span className="muted" style={{ fontSize: '0.72rem', whiteSpace: 'nowrap' }}>
                {formatShortDate(u.date)}
              </span>
            </div>
          ))}
        </div>

        <div className="row-wrap" style={{ justifyContent: 'space-between', marginTop: 4 }}>
          <div className="row-wrap" style={{ flex: 1, minWidth: 220, flexWrap: 'nowrap' }}>
            <input
              className="input"
              style={{ height: 36, fontSize: '0.82rem' }}
              placeholder="Add follow-up note..."
              value={noteDrafts[req.id] || ''}
              onChange={(e) => setNoteDrafts((p) => ({ ...p, [req.id]: e.target.value }))}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  submitFollowUpNote(req.id);
                }
              }}
            />
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => submitFollowUpNote(req.id)}
            >
              <MessageSquarePlus size={14} /> Note
            </button>
          </div>
          {req.status !== 'Resolved' && (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => advanceRequestStatus(req.id)}
            >
              Mark {STATUS_STEPS[currentIdx + 1]}
            </button>
          )}
        </div>
      </article>
    );
  };

  const renderMeetingCard = (ev) => {
    const isGoing = rsvpedEventIds.includes(ev.id);
    return (
      <article key={ev.id} className="card card-interactive stack-sm">
        <div className="row-between">
          <span className="badge badge-teal">{ev.type}</span>
          <span className="muted" style={{ fontWeight: 600 }}>
            {ev.rsvpCount + (isGoing ? 1 : 0)} attending
          </span>
        </div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem', fontWeight: 700 }}>
          {ev.title}
        </h3>
        <div className="entry-meta">
          <span className="entry-meta-item">
            <Calendar size={13} /> {formatShortDate(ev.date)}
          </span>
          <span className="entry-meta-item">
            <Clock size={13} /> {ev.time}
          </span>
        </div>
        <div className="entry-meta">
          <span className="entry-meta-item">
            <MapPin size={13} /> {ev.location}
          </span>
        </div>
        <p className="muted" style={{ color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
          {ev.summary}
        </p>
        <div style={{ background: 'var(--surface-muted)', padding: '9px 12px', borderRadius: 10 }}>
          <div
            style={{
              fontSize: '0.73rem',
              fontWeight: 700,
              marginBottom: 4,
              color: 'var(--ink-secondary)'
            }}
          >
            Published Agenda
          </div>
          <ul
            style={{
              margin: 0,
              paddingLeft: 16,
              fontSize: '0.8rem',
              color: 'var(--ink-secondary)'
            }}
          >
            {ev.agenda.map((a, i) => (
              <li key={i} style={{ marginBottom: 2 }}>
                {a}
              </li>
            ))}
          </ul>
        </div>
        <div className="row-wrap" style={{ marginTop: 4 }}>
          <button
            type="button"
            className={`btn btn-sm ${isGoing ? 'btn-secondary' : 'btn-primary'}`}
            onClick={() => toggleRsvp(ev.id)}
          >
            {isGoing ? (
              <>
                <Check size={14} /> RSVP Confirmed
              </>
            ) : (
              'RSVP to Attend'
            )}
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() =>
              onNewEntry({
                title: `Public Meeting Notes: ${ev.title}`,
                category: ev.type === 'Community Service' ? 'community-service' : 'town-hall',
                location: ev.location,
                date: ev.date,
                tags: ['public-meeting', 'participation'],
                notes: `Host: ${ev.host}\nSummary: ${ev.summary}\n\nTestimony / Takeaways:\n`
              })
            }
          >
            <BookPlus size={14} /> Log Testimony
          </button>
        </div>
      </article>
    );
  };

  // =========================================================================
  // Detailed Category Page
  // =========================================================================
  if (selectedCategory) {
    const CatIcon = CAT_ICONS[selectedCategory.icon] || Building2;
    const categoryServices = GOV_SERVICES.filter((s) => s.category === selectedCategory.id);
    const otherCategories = GOV_SERVICE_CATEGORIES.filter((c) => c.id !== selectedCategory.id);

    return (
      <div className="screen-stage">
        <div className="row-between" style={{ marginBottom: 14, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setSelectedCategoryId(null);
              setTab('directory');
            }}
          >
            <ArrowLeft size={15} /> All Service Categories
          </button>

          {selectedCategory.id === 'grievances' ? (
            <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenReport()}>
              <Send size={14} /> File New Grievance
            </button>
          ) : selectedCategory.id === 'meetings' ? (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() =>
                onNewEntry({
                  title: 'Public Testimony Draft',
                  category: 'public-comment',
                  outcome: 'follow-up',
                  tags: ['testimony', 'public-meeting']
                })
              }
            >
              <BookPlus size={14} /> Draft Testimony
            </button>
          ) : (
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => onOpenReport()}>
              <AlertTriangle size={14} /> Report 311 Issue
            </button>
          )}
        </div>

        {/* Category Hero Banner */}
        <section className="svc-cat-hero" style={{ background: selectedCategory.gradient }}>
          <div className="svc-cat-hero-icon">
            <CatIcon size={30} color="#FFFFFF" />
          </div>
          <div className="svc-cat-hero-copy">
            <span className="ward-pill">{selectedCategory.tag}</span>
            <h1 className="topic-detail-title">{selectedCategory.title}</h1>
            <p className="topic-detail-summary">{selectedCategory.description}</p>
          </div>
        </section>

        {/* Key Highlights */}
        <section className="fact-grid section-block">
          {selectedCategory.highlights.map((h) => (
            <div key={h.label} className="card fact-card">
              <div className="fact-value">{h.value}</div>
              <div className="fact-label">{h.label}</div>
            </div>
          ))}
        </section>

        {/* Special View: Public Grievances & Civic Issues */}
        {selectedCategory.id === 'grievances' && (
          <>
            <section className="section-block">
              <div className="section-head">
                <h2 className="section-title">Quick-File a Civic Issue</h2>
                <span className="muted">Tap a category to start a 311 ticket</span>
              </div>
              <div className="issue-pill-grid">
                {ISSUE_CATEGORIES.map((issue) => (
                  <button
                    key={issue}
                    type="button"
                    className="issue-tile"
                    onClick={() => onOpenReport(issue)}
                  >
                    <AlertTriangle size={16} color="var(--primary)" />
                    <span>{issue}</span>
                    <ChevronRight size={14} color="var(--ink-muted)" />
                  </button>
                ))}
              </div>
            </section>

            <section className="section-block">
              <div className="section-head">
                <h2 className="section-title">
                  Your Submitted Grievances ({requests.length})
                </h2>
                <span className="badge badge-warm">{openRequestsCount} active</span>
              </div>
              <div className="stack-md">{requests.map(renderRequestCard)}</div>
            </section>
          </>
        )}

        {/* Special View: Public Meetings & Citizen Participation */}
        {selectedCategory.id === 'meetings' && (
          <>
            <section className="section-block">
              <div className="section-head">
                <h2 className="section-title">Upcoming Public Meetings &amp; Hearings</h2>
                <span className="badge badge-teal">{rsvpedEventIds.length} RSVP&rsquo;d</span>
              </div>
              <div className="grid-2">{CIVIC_EVENTS.map(renderMeetingCard)}</div>
            </section>

            <section className="card section-block">
              <div className="row-between" style={{ flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <h3 className="section-title" style={{ marginBottom: 4 }}>
                    <Megaphone size={17} color="var(--primary)" /> Want More Ways to Participate?
                  </h3>
                  <p className="muted">
                    Message your Ward 4 representative, vote in local polls, or endorse active neighborhood petitions.
                  </p>
                </div>
                <div className="row-wrap">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onNavigate?.('engage', 'reps')}
                  >
                    Contact Officials <ArrowUpRight size={14} />
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onNavigate?.('engage', 'voice')}
                  >
                    Polls &amp; Petitions
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {/* Standard Municipal Category Services */}
        {selectedCategory.id !== 'grievances' && selectedCategory.id !== 'meetings' && (
          <section className="section-block">
            <div className="section-head">
              <h2 className="section-title">
                Services in {selectedCategory.shortLabel} ({categoryServices.length})
              </h2>
            </div>
            <div className="grid-2">{categoryServices.map(renderServiceCard)}</div>
          </section>
        )}

        {/* Switch to Other Categories */}
        <section className="section-block">
          <div className="section-head">
            <h2 className="section-title">Explore Other Government Categories</h2>
          </div>
          <div className="chip-row">
            {otherCategories.map((c) => (
              <button
                key={c.id}
                type="button"
                className="chip"
                onClick={() => openCategoryPage(c.id)}
              >
                {c.shortLabel}
              </button>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // Main Government Services Hub
  // =========================================================================
  return (
    <div>
      <PageHeader
        eyebrow={t('screens.servicesEyebrow')}
        title={t('screens.servicesTitle')}
        subtitle={t('screens.servicesSubtitle')}
        actions={
          <button type="button" className="btn btn-primary" onClick={() => onOpenReport()}>
            <AlertTriangle size={16} /> Report Grievance
          </button>
        }
      />

      {/* Segmented Switch */}
      <div className="segmented">
        <button
          type="button"
          className={`segmented-btn ${tab === 'directory' ? 'active' : ''}`}
          onClick={() => setTab('directory')}
        >
          <Building2 size={15} /> Services ({GOV_SERVICES.length})
        </button>
        <button
          type="button"
          className={`segmented-btn ${tab === 'requests' ? 'active' : ''}`}
          onClick={() => setTab('requests')}
        >
          <AlertTriangle size={15} /> Grievances ({requests.length})
        </button>
        <button
          type="button"
          className={`segmented-btn ${tab === 'meetings' ? 'active' : ''}`}
          onClick={() => setTab('meetings')}
        >
          <Users size={15} /> Meetings ({CIVIC_EVENTS.length})
        </button>
        {onNavigate && (
          <button
            type="button"
            className="segmented-btn"
            onClick={() => onNavigate('requirements')}
          >
            <Check size={15} /> Requirements
          </button>
        )}
      </div>

      {tab === 'directory' && (
        <>
          {/* Featured Service Category Cards (incl. Public Grievances & Public Meetings) */}
          <section className="section-block">
            <div className="section-head">
              <h2 className="section-title">Browse Service Categories</h2>
              <span className="muted">Open any card for a detailed category page</span>
            </div>
            <div className="svc-cat-grid">
              {GOV_SERVICE_CATEGORIES.map((cat) => {
                const Icon = CAT_ICONS[cat.icon] || Building2;
                const countLabel =
                  cat.id === 'grievances'
                    ? `${openRequestsCount} active tickets`
                    : cat.id === 'meetings'
                    ? `${CIVIC_EVENTS.length} upcoming`
                    : `${GOV_SERVICES.filter((s) => s.category === cat.id).length} services`;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`svc-cat-card ${
                      cat.id === 'grievances' || cat.id === 'meetings' ? 'svc-cat-card-featured' : ''
                    }`}
                    onClick={() => openCategoryPage(cat.id)}
                  >
                    <div className="row-between" style={{ width: '100%' }}>
                      <div className="svc-cat-icon" style={{ background: cat.gradient }}>
                        <Icon size={22} color="#FFFFFF" />
                      </div>
                      <span className="badge badge-teal">{cat.tag}</span>
                    </div>
                    <h3 className="svc-cat-title">{cat.title}</h3>
                    <p className="svc-cat-summary">{cat.summary}</p>
                    <div className="topic-footer" style={{ width: '100%' }}>
                      <span className="topic-stat">{countLabel}</span>
                      <span className="topic-cta">
                        Open Page <ChevronRight size={14} />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Searchable All Municipal Services List */}
          <section className="section-block">
            <div className="section-head">
              <h2 className="section-title">
                {onlySaved ? 'Saved Municipal Services' : 'All Municipal Services'}
              </h2>
              <button
                type="button"
                className={`chip ${onlySaved ? 'active' : ''}`}
                onClick={() => setOnlySaved((v) => !v)}
              >
                Saved ({savedServiceIds.length})
              </button>
            </div>

            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Search permits, library, water bill, Real ID, FOIA..."
            />

            {filteredServices.length === 0 ? (
              <EmptyState
                icon={Building2}
                title={onlySaved ? 'No saved services yet' : 'No matching services found'}
                description={
                  onlySaved
                    ? 'Bookmark any municipal service card to keep its checklist right here.'
                    : 'Try another search term or explore a category page above.'
                }
                action={
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      setQuery('');
                      setOnlySaved(false);
                    }}
                  >
                    Show All Services
                  </button>
                }
              />
            ) : (
              <div className="grid-2">{filteredServices.map(renderServiceCard)}</div>
            )}
          </section>
        </>
      )}

      {tab === 'requests' && (
        <div className="stack-md">
          <div className="card" style={{ background: 'linear-gradient(135deg, #0B2545 0%, #0284C7 100%)', color: '#FFFFFF', border: 'none' }}>
            <div className="row-between" style={{ flexWrap: 'wrap', gap: 12 }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.22rem', fontWeight: 700, marginBottom: 4 }}>
                  Public Grievances &amp; 311 Tracker
                </h2>
                <p style={{ fontSize: '0.86rem', color: 'rgba(235,245,255,0.88)' }}>
                  Report neighborhood issues, attach photo evidence, and monitor resolution progress step by step.
                </p>
              </div>
              <div className="row-wrap">
                <button
                  type="button"
                  className="btn btn-sm"
                  style={{ background: '#FFFFFF', color: '#0B2545' }}
                  onClick={() => onOpenReport()}
                >
                  <Send size={14} /> File Grievance
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  style={{ background: 'rgba(255,255,255,0.16)', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.28)' }}
                  onClick={() => openCategoryPage('grievances')}
                >
                  Full Category Page
                </button>
              </div>
            </div>
          </div>

          {requests.map(renderRequestCard)}
        </div>
      )}

      {tab === 'meetings' && (
        <div className="stack-md">
          <div className="card" style={{ background: 'linear-gradient(135deg, #1565C0 0%, #38BDF8 100%)', color: '#FFFFFF', border: 'none' }}>
            <div className="row-between" style={{ flexWrap: 'wrap', gap: 12 }}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.22rem', fontWeight: 700, marginBottom: 4 }}>
                  Public Meetings &amp; Citizen Participation
                </h2>
                <p style={{ fontSize: '0.86rem', color: 'rgba(240,249,255,0.9)' }}>
                  Join council hearings, ward town halls, and school listening sessions—RSVP and capture testimony notes.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-sm"
                style={{ background: '#FFFFFF', color: '#0B2545' }}
                onClick={() => openCategoryPage('meetings')}
              >
                Full Category Page
              </button>
            </div>
          </div>

          <div className="grid-2">{CIVIC_EVENTS.map(renderMeetingCard)}</div>
        </div>
      )}

      {/* Service Detail & Interactive Document Checklist Modal */}
      <Modal
        open={Boolean(activeService)}
        onClose={() => setActiveService(null)}
        title={activeService?.name || ''}
        footer={
          activeService && (
            <>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => toggleSaveService(activeService.id)}
              >
                <Bookmark
                  size={15}
                  fill={savedServiceIds.includes(activeService.id) ? 'currentColor' : 'none'}
                />
                {savedServiceIds.includes(activeService.id) ? 'Saved' : 'Save Service'}
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  onNewEntry({
                    title: `Service Prep: ${activeService.name}`,
                    category: 'policy-note',
                    location: activeService.location,
                    relatedServiceId: activeService.id,
                    tags: ['gov-service', activeService.category],
                    notes: `Department: ${activeService.department}\nPhone: ${activeService.phone}\nFee: ${activeService.fee}\nProcessing time: ${activeService.processingTime}`,
                    checklist: activeService.documents.map((doc, i) => ({
                      id: `sd-${Date.now()}-${i}`,
                      text: doc,
                      done: (serviceDocChecks[activeService.id] || []).includes(doc)
                    }))
                  });
                  setActiveService(null);
                }}
              >
                <BookPlus size={15} /> Log Checklist in Journal
              </button>
            </>
          )
        }
      >
        {activeService && (
          <div className="stack-md">
            <div className="row-wrap">
              <span className="badge badge-navy">{activeService.department}</span>
              <span className="badge badge-teal">{activeService.fee}</span>
            </div>
            <p style={{ fontSize: '0.92rem', lineHeight: 1.55, color: 'var(--ink-secondary)' }}>
              {activeService.summary}
            </p>

            <div className="card" style={{ background: 'var(--surface-muted)', border: 'none' }}>
              <div className="stack-sm" style={{ fontSize: '0.84rem' }}>
                <div className="entry-meta-item">
                  <Clock size={14} color="var(--primary)" /> <strong>Processing:</strong>{' '}
                  {activeService.processingTime}
                </div>
                <div className="entry-meta-item">
                  <Clock size={14} color="var(--primary)" /> <strong>Hours:</strong>{' '}
                  {activeService.hours}
                </div>
                <div className="entry-meta-item">
                  <MapPin size={14} color="var(--primary)" /> <strong>Location:</strong>{' '}
                  {activeService.location}
                </div>
                <div className="entry-meta-item">
                  <Phone size={14} color="var(--primary)" /> <strong>Phone:</strong>{' '}
                  {activeService.phone}
                </div>
              </div>
            </div>

            <div>
              <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: 8 }}>
                Interactive Required Documents Checklist
              </h4>
              <div className="check-list">
                {activeService.documents.map((doc) => {
                  const checked = (serviceDocChecks[activeService.id] || []).includes(doc);
                  return (
                    <button
                      key={doc}
                      type="button"
                      className={`check-row ${checked ? 'checked' : ''}`}
                      onClick={() => toggleServiceDoc(activeService.id, doc)}
                    >
                      <span className="check-box">
                        {checked && <Check size={12} strokeWidth={3} />}
                      </span>
                      <span className="check-text">{doc}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
