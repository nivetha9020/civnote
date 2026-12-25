import React, { useState } from 'react';
import {
  Calendar,
  MapPin,
  Users,
  Mail,
  Phone,
  Vote,
  Megaphone,
  Check,
  BookPlus,
  Clock,
  FileSignature
} from 'lucide-react';
import { useCivic } from '../context/CivicContext';
import {
  CIVIC_EVENTS,
  REPRESENTATIVES,
  BALLOT_MEASURES,
  VOTER_CHECKLIST_ITEMS,
  formatShortDate
} from '../data/civicData';
import OutreachModal from '../components/OutreachModal';

export default function EngageScreen({ initialTab = 'events', onNewEntry }) {
  const {
    profile,
    rsvpedEventIds,
    toggleRsvp,
    polls,
    pollVotes,
    votePoll,
    petitions,
    signedPetitionIds,
    toggleSignPetition,
    voterChecks,
    toggleVoterCheck,
    ballotNotes,
    updateBallotNote,
    addEntry,
    showToast,
    t
  } = useCivic();

  const [tab, setTab] = useState(initialTab);
  const [repFilter, setRepFilter] = useState('All');
  const [selectedRep, setSelectedRep] = useState(null);

  const visibleReps =
    repFilter === 'All' ? REPRESENTATIVES : REPRESENTATIVES.filter((r) => r.level === repFilter);

  const voterPct = Math.round((voterChecks.length / VOTER_CHECKLIST_ITEMS.length) * 100);

  return (
    <div>
      <div className="page-intro">
        <div className="page-eyebrow">{t('screens.engageEyebrow')}</div>
        <h1 className="page-title">{t('screens.engageTitle')}</h1>
        <p className="page-subtitle">{t('screens.engageSubtitle')}</p>
      </div>

      {/* Sub-navigation */}
      <div className="segmented">
        <button
          type="button"
          className={`segmented-btn ${tab === 'events' ? 'active' : ''}`}
          onClick={() => setTab('events')}
        >
          <Calendar size={15} /> Events
        </button>
        <button
          type="button"
          className={`segmented-btn ${tab === 'reps' ? 'active' : ''}`}
          onClick={() => setTab('reps')}
        >
          <Users size={15} /> Reps
        </button>
        <button
          type="button"
          className={`segmented-btn ${tab === 'voice' ? 'active' : ''}`}
          onClick={() => setTab('voice')}
        >
          <Megaphone size={15} /> Polls & Petitions
        </button>
        <button
          type="button"
          className={`segmented-btn ${tab === 'voter' ? 'active' : ''}`}
          onClick={() => setTab('voter')}
        >
          <Vote size={15} /> Voter Guide
        </button>
      </div>

      {/* EVENTS & MEETINGS */}
      {tab === 'events' && (
        <div className="grid-2">
          {CIVIC_EVENTS.map((ev) => {
            const isGoing = rsvpedEventIds.includes(ev.id);
            return (
              <article key={ev.id} className="card stack-sm">
                <div className="row-between">
                  <span className="badge badge-teal">{ev.type}</span>
                  <span className="muted" style={{ fontWeight: 600 }}>
                    {ev.rsvpCount + (isGoing ? 1 : 0)} attending
                  </span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', fontWeight: 600 }}>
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
                  <div style={{ fontSize: '0.73rem', fontWeight: 700, marginBottom: 4, color: 'var(--ink-secondary)' }}>
                    Agenda Preview
                  </div>
                  <ul style={{ margin: 0, paddingLeft: 16, fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                    {ev.agenda.map((a, i) => (
                      <li key={i} style={{ marginBottom: 2 }}>{a}</li>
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
                        title: `Attended: ${ev.title}`,
                        category: ev.type === 'Community Service' ? 'community-service' : 'town-hall',
                        location: ev.location,
                        date: ev.date,
                        tags: ['event', ev.type.toLowerCase().replace(/\s+/g, '-')],
                        notes: `Host: ${ev.host}\nSummary: ${ev.summary}\n\nMy takeaways:\n`
                      })
                    }
                  >
                    <BookPlus size={14} /> Log Notes
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* REPRESENTATIVES */}
      {tab === 'reps' && (
        <>
          <div className="chip-row">
            {['All', 'Local', 'State'].map((lvl) => (
              <button
                key={lvl}
                type="button"
                className={`chip ${repFilter === lvl ? 'active' : ''}`}
                onClick={() => setRepFilter(lvl)}
              >
                {lvl === 'All' ? 'All Officials' : `${lvl} Level`}
              </button>
            ))}
          </div>

          <div className="grid-2">
            {visibleReps.map((rep) => (
              <article key={rep.id} className="card stack-sm">
                <div className="row-wrap" style={{ alignItems: 'flex-start', flexWrap: 'nowrap' }}>
                  <div className="rep-avatar">{rep.initials}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="row-between">
                      <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{rep.name}</h3>
                      <span className="badge badge-navy">{rep.level}</span>
                    </div>
                    <div className="muted" style={{ marginTop: 2 }}>{rep.role}</div>
                  </div>
                </div>

                <div className="stack-sm" style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                  <div className="entry-meta-item">
                    <MapPin size={13} /> {rep.office}
                  </div>
                  <div className="entry-meta-item">
                    <Clock size={13} /> {rep.hours}
                  </div>
                  <div className="entry-meta-item">
                    <Phone size={13} /> {rep.phone}
                  </div>
                  <div className="entry-meta-item">
                    <Mail size={13} /> {rep.email}
                  </div>
                </div>

                <div className="tag-list">
                  {rep.committees.map((c) => (
                    <span key={c} className="tag">{c}</span>
                  ))}
                </div>

                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ alignSelf: 'flex-start', marginTop: 4 }}
                  onClick={() => setSelectedRep(rep)}
                >
                  <Mail size={14} /> Compose Outreach
                </button>
              </article>
            ))}
          </div>
        </>
      )}

      {/* POLLS & PETITIONS */}
      {tab === 'voice' && (
        <div className="stack-md">
          <div className="section-head" style={{ marginBottom: 4 }}>
            <h2 className="section-title">Community Pulse Polls</h2>
          </div>
          <div className="grid-2">
            {polls.map((poll) => {
              const userChoice = pollVotes[poll.id];
              const totalVotes = poll.options.reduce((s, o) => s + o.votes, 0);
              return (
                <article key={poll.id} className="card stack-sm">
                  <div className="row-between">
                    <span className="badge badge-teal">Local Poll</span>
                    <span className="muted">Closes {formatShortDate(poll.closes)}</span>
                  </div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, lineHeight: 1.35 }}>
                    {poll.question}
                  </h3>
                  <div>
                    {poll.options.map((opt) => {
                      const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
                      const isSelected = userChoice === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          className={`poll-option ${isSelected ? 'selected' : ''}`}
                          disabled={Boolean(userChoice)}
                          onClick={() => votePoll(poll.id, opt.id)}
                        >
                          {userChoice && <div className="poll-bar" style={{ width: `${pct}%` }} />}
                          <div className="poll-content">
                            <span>
                              {isSelected ? '✓ ' : ''}
                              {opt.label}
                            </span>
                            {userChoice && (
                              <span style={{ color: 'var(--primary)', fontWeight: 700 }}>
                                {pct}%
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <span className="muted">
                    {userChoice ? `${totalVotes} total community responses` : 'Tap an option to cast your vote'}
                  </span>
                </article>
              );
            })}
          </div>

          <div className="section-head" style={{ marginTop: 12, marginBottom: 4 }}>
            <h2 className="section-title">Neighborhood Petitions</h2>
          </div>
          <div className="grid-2">
            {petitions.map((pet) => {
              const signed = signedPetitionIds.includes(pet.id);
              const pct = Math.min(100, Math.round((pet.signatures / pet.goal) * 100));
              return (
                <article key={pet.id} className="card stack-sm">
                  <div className="row-between">
                    <span className="badge badge-warm">Petition</span>
                    <span className="muted">Goal: {formatShortDate(pet.deadline)}</span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.12rem', fontWeight: 600 }}>
                    {pet.title}
                  </h3>
                  <div className="muted">Sponsored by {pet.sponsor}</div>
                  <p className="muted" style={{ color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
                    {pet.summary}
                  </p>
                  <div>
                    <div className="row-between" style={{ marginBottom: 5 }}>
                      <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                        {pet.signatures} signatures
                      </span>
                      <span className="muted">{pct}% of {pet.goal} goal</span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${pct}%`, background: 'var(--accent-warm)' }} />
                    </div>
                  </div>
                  <button
                    type="button"
                    className={`btn btn-sm ${signed ? 'btn-secondary' : 'btn-primary'}`}
                    style={{ alignSelf: 'flex-start', marginTop: 4 }}
                    onClick={() => toggleSignPetition(pet.id)}
                  >
                    <FileSignature size={14} /> {signed ? 'Endorsed (Undo)' : 'Endorse Petition'}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* VOTER TOOLKIT */}
      {tab === 'voter' && (
        <div className="stack-md">
          <div className="card stack-sm">
            <div className="row-between" style={{ flexWrap: 'wrap' }}>
              <div>
                <span className="badge badge-navy" style={{ marginBottom: 6 }}>
                  {profile.ward} Polling Precinct
                </span>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 700 }}>
                  Voter Readiness Checklist
                </h2>
                <p className="muted">Riverbend Community Center · 215 River St · Polls open 7:00 AM – 8:00 PM</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }}>{voterPct}%</div>
                <div className="muted">Ready</div>
              </div>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${voterPct}%` }} />
            </div>
            <div className="check-list" style={{ marginTop: 6 }}>
              {VOTER_CHECKLIST_ITEMS.map((item) => {
                const checked = voterChecks.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`check-row ${checked ? 'checked' : ''}`}
                    onClick={() => toggleVoterCheck(item.id)}
                  >
                    <span className="check-box">{checked && <Check size={12} strokeWidth={3} />}</span>
                    <span className="check-text">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="section-head" style={{ marginBottom: 0 }}>
            <h2 className="section-title">Personal Ballot Measure Notes</h2>
            <span className="muted">Saved privately on your device</span>
          </div>

          <div className="grid-2">
            {BALLOT_MEASURES.map((m) => {
              const saved = ballotNotes[m.id] || { stance: 'undecided', myNote: '' };
              return (
                <article key={m.id} className="card stack-sm">
                  <div className="row-between">
                    <span className="badge badge-teal">{m.code}</span>
                    <div className="row-wrap" style={{ gap: 5 }}>
                      {['support', 'undecided', 'oppose'].map((st) => (
                        <button
                          key={st}
                          type="button"
                          className={`chip ${saved.stance === st ? 'active' : ''}`}
                          style={{ padding: '4px 10px', fontSize: '0.73rem', textTransform: 'capitalize' }}
                          onClick={() => updateBallotNote(m.id, { stance: st })}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.12rem', fontWeight: 600 }}>
                    {m.title}
                  </h3>
                  <p className="muted" style={{ color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
                    {m.summary}
                  </p>
                  <div className="card" style={{ padding: 11, background: 'var(--surface-muted)', border: 'none' }}>
                    <div style={{ fontSize: '0.76rem', fontWeight: 700, marginBottom: 3 }}>Fiscal Impact</div>
                    <div className="muted">{m.fiscalNote}</div>
                    <div className="divider" style={{ margin: '8px 0' }} />
                    <div style={{ fontSize: '0.78rem', color: 'var(--success)', marginBottom: 3 }}>
                      <strong>Pros:</strong> {m.defaultPros}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--danger)' }}>
                      <strong>Cons:</strong> {m.defaultCons}
                    </div>
                  </div>
                  <div className="field" style={{ marginBottom: 0 }}>
                    <label htmlFor={`bn-${m.id}`}>My Personal Note</label>
                    <textarea
                      id={`bn-${m.id}`}
                      className="textarea"
                      style={{ minHeight: 74 }}
                      placeholder="Write questions, trade-offs, or how you plan to vote..."
                      value={saved.myNote}
                      onChange={(e) => updateBallotNote(m.id, { myNote: e.target.value })}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Compose Representative Outreach Modal */}
      <OutreachModal
        open={Boolean(selectedRep)}
        rep={selectedRep}
        profile={profile}
        onClose={() => setSelectedRep(null)}
        onLogJournal={addEntry}
        onCopyToast={showToast}
      />
    </div>
  );
}
