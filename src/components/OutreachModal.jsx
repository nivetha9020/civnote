import React, { useEffect, useState } from 'react';
import { Copy, Mail, BookPlus } from 'lucide-react';
import Modal from './Modal';
import { OUTREACH_TEMPLATES } from '../data/civicData';

export default function OutreachModal({ open, rep, profile, onClose, onLogJournal, onCopyToast }) {
  const [templateId, setTemplateId] = useState('support');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    if (!open || !rep) return;
    const tpl = OUTREACH_TEMPLATES.find((t) => t.id === templateId) || OUTREACH_TEMPLATES[0];
    setSubject(tpl.subject);
    setBody(
      tpl.body
        .replace(/\[Rep Name\]/g, rep.name)
        .replace(/\[Neighborhood\]/g, profile.neighborhood)
        .replace(/\[Ward\]/g, profile.ward)
        .replace(/\[Your Name\]/g, profile.name)
    );
  }, [open, rep, templateId, profile]);

  if (!rep) return null;

  const handleCopy = () => {
    const text = `To: ${rep.email}\nSubject: ${subject}\n\n${body}`;
    navigator.clipboard?.writeText(text).catch(() => {});
    onCopyToast?.('Message copied to clipboard');
  };

  const handleMailto = () => {
    const url = `mailto:${encodeURIComponent(rep.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(url, '_blank');
  };

  const handleLog = () => {
    onLogJournal({
      title: `Outreach to ${rep.name}: ${subject.replace(/\[.*?\]/g, '').trim() || rep.role}`,
      date: new Date().toISOString().slice(0, 10),
      category: 'rep-outreach',
      location: rep.office,
      outcome: 'pending',
      impact: 4,
      tags: ['outreach', rep.level.toLowerCase()],
      notes: `Sent message to ${rep.name} (${rep.email}).\n\nSubject: ${subject}\n\n${body}`,
      checklist: [{ id: `oc-${Date.now()}`, text: `Check for reply from ${rep.name}'s office`, done: false }]
    });
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`Contact ${rep.name}`}
      footer={
        <>
          <button type="button" className="btn btn-secondary" onClick={handleCopy}>
            <Copy size={15} /> Copy
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleMailto}>
            <Mail size={15} /> Open Email
          </button>
          <button type="button" className="btn btn-primary" onClick={handleLog}>
            <BookPlus size={15} /> Log in Journal
          </button>
        </>
      }
    >
      <div className="row-wrap" style={{ marginBottom: 14 }}>
        <div className="rep-avatar" style={{ width: 40, height: 40, fontSize: '0.84rem' }}>
          {rep.initials}
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{rep.role}</div>
          <div className="muted">{rep.email} · {rep.phone}</div>
        </div>
      </div>

      <div className="field">
        <label>Message Template</label>
        <div className="chip-row" style={{ marginBottom: 0 }}>
          {OUTREACH_TEMPLATES.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`chip ${templateId === t.id ? 'active' : ''}`}
              onClick={() => setTemplateId(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="field">
        <label htmlFor="o-subj">Subject</label>
        <input
          id="o-subj"
          className="input"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
      </div>

      <div className="field" style={{ marginBottom: 0 }}>
        <label htmlFor="o-body">Message</label>
        <textarea
          id="o-body"
          className="textarea"
          rows={7}
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
      </div>
    </Modal>
  );
}
