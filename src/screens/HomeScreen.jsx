import React, { useMemo, useState } from 'react';
import {
  MapPin,
  PenSquare,
  AlertTriangle,
  Building2,
  Users,
  ChevronRight,
  Bookmark,
  Calendar,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Search,
  X,
  Compass,
  BookOpen,
  Landmark,
  Vote,
  FileText,
  Megaphone
} from 'lucide-react';
import { useCivic } from '../context/CivicContext';
import {
  CIVIC_DEADLINES,
  CIVIC_EVENTS,
  GOV_SERVICES,
  FEATURED_TOPICS,
  formatShortDate,
  getCategoryMeta,
  daysUntil
} from '../data/civicData';

const TOPIC_ICONS = {
  landmark: Landmark,
  alert: AlertTriangle,
  vote: Vote,
  file: FileText,
  users: Users,
  megaphone: Megaphone
};

function getGreetingPrefix(t) {
  const hour = new Date().getHours();
  if (hour < 12) return t('home.morning');
  if (hour < 18) return t('home.afternoon');
  return t('home.evening');
}

export default function HomeScreen({ onNavigate, onNewEntry, onEditEntry, onOpenReport }) {
  const { profile, entries, requests, rsvpedEventIds, savedServiceIds, bookmarkedTopicIds = [], bookmarkedExampleIds = [], t } = useCivic();
  const [searchQuery, setSearchQuery] = useState('');

  const openRequests = requests.filter((r) => r.status !== 'Resolved');
  const completedTasks = entries.reduce(
    (sum, e) => sum + (e.checklist || []).filter((c) => c.done).length,
    0
  );
  const bookmarkedEntries = entries.filter((e) => e.bookmarked);
  const savedTotal = savedServiceIds.length + bookmarkedEntries.length + bookmarkedTopicIds.length + bookmarkedExampleIds.length;
  const firstName = (profile.name || 'Neighbor').split(' ')[0];
  const recentEntries = entries.slice(0, 3);
  const upcomingRsvps = CIVIC_EVENTS.filter((e) => rsvpedEventIds.includes(e.id)).slice(0, 2);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;

    const matchedTopics = FEATURED_TOPICS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.tag.toLowerCase().includes(q)
    ).slice(0, 3);

    const matchedEntries = entries
      .filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          (e.notes || '').toLowerCase().includes(q) ||
          (e.tags || []).some((tag) => tag.toLowerCase().includes(q))
      )
      .slice(0, 3);

    const matchedServices = GOV_SERVICES.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.department.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q)
    ).slice(0, 3);

    const total = matchedTopics.length + matchedEntries.length + matchedServices.length;
    return { matchedTopics, matchedEntries, matchedServices, total };
  }, [searchQuery, entries]);

  return (
    <div>
      {/* Hero Civic Welcome + Search Banner */}
      <section className="hero-card">
        <div className="hero-top">
          <span className="ward-pill">
            <MapPin size={13} />
            {profile.ward} · {profile.city}
          </span>
          <span className="ward-pill" style={{ background: 'rgba(255,255,255,0.1)' }}>
            {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </span>
        </div>

        <h1 className="hero-greeting">
          {getGreetingPrefix(t)}, {firstName}!
        </h1>
        <p className="hero-copy">
          {t('home.heroSubtitle')}
        </p>

        {/* Integrated Dashboard Search Bar */}
        <div className="hero-search-wrap">
          <div className="hero-search">
            <Search size={18} className="hero-search-icon" />
            <input
              type="search"
              className="hero-search-input"
              placeholder={t('home.searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search CivNote dashboard"
            />
            {searchQuery && (
              <button
                type="button"
                className="hero-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {searchResults && (
            <div className="search-results-panel" role="region" aria-label="Search results">
              {searchResults.total === 0 ? (
                <div className="search-empty">
                  No matches for &ldquo;{searchQuery}&rdquo;. Try searching <strong>budget</strong>,{' '}
                  <strong>passport</strong>, or <strong>streetlight</strong>.
                </div>
              ) : (
                <div className="stack-sm">
                  {searchResults.matchedTopics.length > 0 && (
                    <div>
                      <div className="search-group-label">Civic Topics</div>
                      {searchResults.matchedTopics.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          className="search-result-row"
                          onClick={() => {
                            setSearchQuery('');
                            onNavigate(t.targetScreen, t.targetSubTab);
                          }}
                        >
                          <span className="badge badge-teal">{t.tag}</span>
                          <span className="search-result-title">{t.title}</span>
                          <ChevronRight size={15} />
                        </button>
                      ))}
                    </div>
                  )}

                  {searchResults.matchedEntries.length > 0 && (
                    <div>
                      <div className="search-group-label">Journal Entries</div>
                      {searchResults.matchedEntries.map((entry) => (
                        <button
                          key={entry.id}
                          type="button"
                          className="search-result-row"
                          onClick={() => {
                            setSearchQuery('');
                            onEditEntry(entry);
                          }}
                        >
                          <span className="badge badge-navy">Note</span>
                          <span className="search-result-title">{entry.title}</span>
                          <ChevronRight size={15} />
                        </button>
                      ))}
                    </div>
                  )}

                  {searchResults.matchedServices.length > 0 && (
                    <div>
                      <div className="search-group-label">Government Services</div>
                      {searchResults.matchedServices.map((svc) => (
                        <button
                          key={svc.id}
                          type="button"
                          className="search-result-row"
                          onClick={() => {
                            setSearchQuery('');
                            onNavigate('services', 'directory');
                          }}
                        >
                          <span className="badge badge-warm">Service</span>
                          <span className="search-result-title">{svc.name}</span>
                          <ChevronRight size={15} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div style={{ marginTop: 10, paddingTop: 8, borderTop: '1px solid var(--border)', textAlign: 'right' }}>
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => {
                    const q = searchQuery.trim();
                    setSearchQuery('');
                    onNavigate('search', q);
                  }}
                >
                  Open Full Search for &ldquo;{searchQuery.trim()}&rdquo; <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="hero-stats">
          <button type="button" className="hero-stat hero-stat-btn" onClick={() => onNavigate('journal')}>
            <div className="hero-stat-value">{entries.length}</div>
            <div className="hero-stat-label">{t('home.statEntries')}</div>
          </button>
          <button
            type="button"
            className="hero-stat hero-stat-btn"
            onClick={() => onNavigate('services', 'requests')}
          >
            <div className="hero-stat-value">{openRequests.length}</div>
            <div className="hero-stat-label">{t('home.statTickets')}</div>
          </button>
          <button
            type="button"
            className="hero-stat hero-stat-btn"
            onClick={() => onNavigate('profile')}
          >
            <div className="hero-stat-value">{completedTasks}</div>
            <div className="hero-stat-label">{t('home.statActions')}</div>
          </button>
          <button
            type="button"
            className="hero-stat hero-stat-btn"
            onClick={() => onNavigate('services', 'saved')}
          >
            <div className="hero-stat-value">{savedServiceIds.length}</div>
            <div className="hero-stat-label">{t('home.statServices')}</div>
          </button>
        </div>
      </section>

      {/* Primary Hub Cards: Explore, Journal & Saved */}
      <section className="section-block">
        <div className="section-head">
          <h2 className="section-title">{t('home.workspaceTitle')}</h2>
        </div>
        <div className="hub-grid">
          <article className="hub-card hub-card-explore">
            <div className="hub-card-top">
              <div className="hub-icon hub-icon-explore">
                <Compass size={22} />
              </div>
              <span className="badge badge-teal">{GOV_SERVICES.length} {t('home.servicesBtn')}</span>
            </div>
            <h3 className="hub-card-title">{t('home.exploreTitle')}</h3>
            <p className="hub-card-desc">{t('home.exploreDesc')}</p>
            <div className="hub-card-actions">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onNavigate('explore')}
              >
                {t('home.exploreCta')} <ArrowUpRight size={14} />
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onNavigate('services', 'directory')}
              >
                {t('home.servicesBtn')}
              </button>
            </div>
          </article>

          <article className="hub-card hub-card-journal">
            <div className="hub-card-top">
              <div className="hub-icon hub-icon-journal">
                <BookOpen size={22} />
              </div>
              <span className="badge badge-navy">{entries.length}</span>
            </div>
            <h3 className="hub-card-title">{t('home.journalTitle')}</h3>
            <p className="hub-card-desc">{t('home.journalDesc')}</p>
            <div className="hub-card-actions">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onNavigate('journal')}
              >
                {t('home.journalCta')} <ArrowUpRight size={14} />
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onNewEntry()}
              >
                + {t('actions.add')}
              </button>
            </div>
          </article>

          <article className="hub-card hub-card-saved">
            <div className="hub-card-top">
              <div className="hub-icon hub-icon-saved">
                <Bookmark size={22} />
              </div>
              <span className="badge badge-warm">{savedTotal}</span>
            </div>
            <h3 className="hub-card-title">{t('home.savedTitle')}</h3>
            <p className="hub-card-desc">
              {bookmarkedTopicIds.length} guides · {savedServiceIds.length} services · {bookmarkedEntries.length} notes
            </p>
            <div className="hub-card-actions">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onNavigate('saved')}
              >
                {t('home.savedGuidesCta')} <ArrowUpRight size={14} />
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onNavigate('services', 'saved')}
              >
                {t('home.servicesBtn')} ({savedServiceIds.length})
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* Featured Civic Participation Topics */}
      <section className="section-block">
        <div className="section-head">
          <h2 className="section-title">{t('home.featuredTitle')}</h2>
          <div className="row-wrap" style={{ gap: 12 }}>
            <button type="button" className="link-btn" onClick={() => onNavigate('examples')}>
              {t('home.examplesLink')} <ChevronRight size={15} />
            </button>
            <button type="button" className="link-btn" onClick={() => onNavigate('guidance')}>
              {t('home.guidanceLink')} <ChevronRight size={15} />
            </button>
            <button type="button" className="link-btn" onClick={() => onNavigate('explore')}>
              {t('home.browseAll')} <ChevronRight size={15} />
            </button>
          </div>
        </div>
        <div className="topics-grid">
          {FEATURED_TOPICS.map((topic) => {
            const Icon = TOPIC_ICONS[topic.icon] || Landmark;
            return (
              <button
                key={topic.id}
                type="button"
                className="topic-card"
                onClick={() => onNavigate(topic.targetScreen, topic.targetSubTab)}
              >
                <div className="topic-card-top">
                  <div className="topic-icon" style={{ background: topic.gradient }}>
                    <Icon size={20} color="#FFFFFF" />
                  </div>
                  <span className="badge badge-teal">{topic.tag}</span>
                </div>
                <h3 className="topic-title">{topic.title}</h3>
                <p className="topic-desc">{topic.description}</p>
                <div className="topic-footer">
                  <span className="topic-stat">{topic.stat}</span>
                  <span className="topic-cta">
                    Open <ChevronRight size={14} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Quick Actions */}
      <section className="section-block">
        <div className="section-head">
          <h2 className="section-title">Quick Actions</h2>
        </div>
        <div className="quick-grid">
          <button type="button" className="quick-tile" onClick={() => onNewEntry()}>
            <div
              className="quick-icon"
              style={{
                background: 'linear-gradient(135deg, #0B2545 0%, #1565C0 100%)',
                color: '#FFFFFF',
                boxShadow: '0 6px 14px rgba(11, 37, 69, 0.2)'
              }}
            >
              <PenSquare size={20} />
            </div>
            <div>
              <div className="quick-label">New Entry</div>
              <div className="quick-desc">Log a civic note</div>
            </div>
          </button>

          <button type="button" className="quick-tile" onClick={onOpenReport}>
            <div
              className="quick-icon"
              style={{
                background: 'linear-gradient(135deg, #0284C7 0%, #38BDF8 100%)',
                color: '#FFFFFF',
                boxShadow: '0 6px 14px rgba(2, 132, 199, 0.24)'
              }}
            >
              <AlertTriangle size={20} />
            </div>
            <div>
              <div className="quick-label">Report 311</div>
              <div className="quick-desc">Log street issue</div>
            </div>
          </button>

          <button type="button" className="quick-tile" onClick={() => onNavigate('requirements')}>
            <div
              className="quick-icon"
              style={{
                background: 'linear-gradient(135deg, #1E40AF 0%, #60A5FA 100%)',
                color: '#FFFFFF',
                boxShadow: '0 6px 14px rgba(30, 64, 175, 0.2)'
              }}
            >
              <Building2 size={20} />
            </div>
            <div>
              <div className="quick-label">Requirements</div>
              <div className="quick-desc">Docs &amp; checklists</div>
            </div>
          </button>

          <button type="button" className="quick-tile" onClick={() => onNavigate('engage', 'reps')}>
            <div
              className="quick-icon"
              style={{
                background: 'linear-gradient(135deg, #0369A1 0%, #2DD4BF 100%)',
                color: '#FFFFFF',
                boxShadow: '0 6px 14px rgba(3, 105, 161, 0.22)'
              }}
            >
              <Users size={20} />
            </div>
            <div>
              <div className="quick-label">Find Rep</div>
              <div className="quick-desc">Write an official</div>
            </div>
          </button>
        </div>
      </section>

      <div className="grid-2">
        {/* Upcoming Civic Deadlines */}
        <section className="section-block">
          <div className="section-head">
            <h2 className="section-title">
              <Clock size={17} color="var(--primary)" />
              Civic Deadlines
            </h2>
            <button type="button" className="link-btn" onClick={() => onNavigate('engage', 'voter')}>
              Voter Toolkit <ChevronRight size={15} />
            </button>
          </div>
          <div className="stack-sm">
            {CIVIC_DEADLINES.map((dl) => {
              const dt = new Date(dl.date + 'T00:00:00');
              const remaining = daysUntil(dl.date);
              return (
                <div key={dl.id} className="deadline-item">
                  <div className="deadline-date">
                    <strong>{dt.getDate()}</strong>
                    <span>{dt.toLocaleDateString('en-US', { month: 'short' })}</span>
                  </div>
                  <div className="deadline-body">
                    <div className="deadline-title">{dl.title}</div>
                    <div className="deadline-meta">
                      {dl.type} · {remaining > 0 ? `${remaining} days left` : 'Due soon'}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      if (dl.type === 'Public Comment') {
                        onNewEntry({
                          title: `Public Comment: ${dl.title}`,
                          category: 'public-comment',
                          outcome: 'follow-up',
                          tags: ['comment', 'deadline']
                        });
                      } else if (dl.type === 'Election') {
                        onNavigate('engage', 'voter');
                      } else {
                        onNavigate('services', 'directory');
                      }
                    }}
                  >
                    {dl.actionLabel}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Active 311 Service Requests */}
        <section className="section-block">
          <div className="section-head">
            <h2 className="section-title">
              <CheckCircle2 size={17} color="var(--primary)" />
              Active 311 Requests
            </h2>
            <button type="button" className="link-btn" onClick={() => onNavigate('services', 'requests')}>
              Track All <ChevronRight size={15} />
            </button>
          </div>
          <div className="stack-sm">
            {requests.slice(0, 3).map((req) => {
              const badgeClass =
                req.status === 'Resolved'
                  ? 'badge-success'
                  : req.status === 'In Progress'
                  ? 'badge-warm'
                  : 'badge-navy';
              return (
                <button
                  key={req.id}
                  type="button"
                  className="card card-interactive"
                  style={{ textAlign: 'left', padding: 14 }}
                  onClick={() => onNavigate('services', 'requests')}
                >
                  <div className="row-between" style={{ marginBottom: 4 }}>
                    <span className="muted" style={{ fontWeight: 700 }}>
                      #{req.id}
                    </span>
                    <span className={`badge ${badgeClass}`}>{req.status}</span>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 2 }}>{req.category}</div>
                  <div className="muted">{req.location}</div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Upcoming RSVP Meetings */}
      {upcomingRsvps.length > 0 && (
        <section className="section-block">
          <div className="section-head">
            <h2 className="section-title">
              <Calendar size={17} color="var(--civic-navy)" />
              Your RSVP Schedule
            </h2>
            <button type="button" className="link-btn" onClick={() => onNavigate('engage', 'events')}>
              All Events <ChevronRight size={15} />
            </button>
          </div>
          <div className="grid-2">
            {upcomingRsvps.map((ev) => (
              <div key={ev.id} className="card card-interactive">
                <div className="row-between" style={{ marginBottom: 6 }}>
                  <span className="badge badge-teal">{ev.type}</span>
                  <span className="muted">{formatShortDate(ev.date)}</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 4 }}>{ev.title}</div>
                <div className="muted" style={{ marginBottom: 12 }}>
                  {ev.time} · {ev.location}
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() =>
                    onNewEntry({
                      title: `Meeting Notes: ${ev.title}`,
                      category: ev.type === 'Community Service' ? 'community-service' : 'town-hall',
                      location: ev.location,
                      date: ev.date,
                      tags: ['meeting', 'rsvp']
                    })
                  }
                >
                  Prepare Journal Note <ArrowUpRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Recent Journal Entries */}
      <section className="section-block">
        <div className="section-head">
          <h2 className="section-title">Recent Journal Entries</h2>
          <button type="button" className="link-btn" onClick={() => onNavigate('journal')}>
            Open Journal <ChevronRight size={15} />
          </button>
        </div>
        <div className="grid-2">
          {recentEntries.map((entry) => {
            const meta = getCategoryMeta(entry.category);
            return (
              <button
                key={entry.id}
                type="button"
                className="card card-interactive entry-card"
                style={{ textAlign: 'left' }}
                onClick={() => onEditEntry(entry)}
              >
                <div className="row-between" style={{ width: '100%' }}>
                  <span className="badge" style={{ color: meta.color, background: meta.bg }}>
                    {meta.label}
                  </span>
                  <div className="row-wrap" style={{ gap: 6 }}>
                    {entry.bookmarked && (
                      <Bookmark size={14} color="var(--primary)" fill="var(--primary)" />
                    )}
                    <span className="muted">{formatShortDate(entry.date)}</span>
                  </div>
                </div>
                <h3 className="entry-title">{entry.title}</h3>
                <p className="entry-excerpt">{entry.notes}</p>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
