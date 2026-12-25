import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Check, Camera, Star, Bookmark } from 'lucide-react';
import Modal from './Modal';
import { JOURNAL_CATEGORIES, OUTCOME_OPTIONS, GOV_SERVICES } from '../data/civicData';

const EMPTY_FORM = {
  title: '',
  date: new Date().toISOString().slice(0, 10),
  category: 'town-hall',
  location: '',
  outcome: 'note',
  impact: 3,
  relatedServiceId: '',
  tagsText: '',
  notes: '',
  checklist: [],
  bookmarked: false,
  photo: null
};

export default function JournalModal({ open, initialData, onClose, onSave, onDelete }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [newCheck, setNewCheck] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [photoError, setPhotoError] = useState('');

  const isEditing = Boolean(initialData?.id);

  useEffect(() => {
    if (!open) return;
    setConfirmDelete(false);
    setPhotoError('');
    setNewCheck('');
    if (initialData) {
      setForm({
        ...EMPTY_FORM,
        ...initialData,
        date: initialData.date || new Date().toISOString().slice(0, 10),
        tagsText: (initialData.tags || []).join(', '),
        checklist: initialData.checklist ? initialData.checklist.map((c) => ({ ...c })) : []
      });
    } else {
      setForm({ ...EMPTY_FORM, date: new Date().toISOString().slice(0, 10) });
    }
  }, [open, initialData]);

  const handlePhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1_800_000) {
      setPhotoError('Please select an image smaller than 1.8 MB.');
      return;
    }
    setPhotoError('');
    const reader = new FileReader();
    reader.onload = () => setForm((prev) => ({ ...prev, photo: reader.result }));
    reader.readAsDataURL(file);
  };

  const addChecklistItem = () => {
    const text = newCheck.trim();
    if (!text) return;
    setForm((prev) => ({
      ...prev,
      checklist: [...prev.checklist, { id: `c-${Date.now()}`, text, done: false }]
    }));
    setNewCheck('');
  };

  const toggleCheck = (id) => {
    setForm((prev) => ({
      ...prev,
      checklist: prev.checklist.map((c) => (c.id === id ? { ...c, done: !c.done } : c))
    }));
  };

  const removeCheck = (id) => {
    setForm((prev) => ({
      ...prev,
      checklist: prev.checklist.filter((c) => c.id !== id)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const tags = form.tagsText
      .split(',')
      .map((t) => t.trim().toLowerCase().replace(/^#/, ''))
      .filter(Boolean);
    onSave({
      ...(isEditing ? { id: initialData.id } : {}),
      title: form.title.trim(),
      date: form.date,
      category: form.category,
      location: form.location.trim(),
      outcome: form.outcome,
      impact: Number(form.impact) || 3,
      relatedServiceId: form.relatedServiceId || null,
      ticketId: initialData?.ticketId || null,
      tags,
      notes: form.notes.trim(),
      checklist: form.checklist,
      bookmarked: form.bookmarked,
      photo: form.photo
    });
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? 'Edit Journal Entry' : 'New Civic Journal Entry'}
      footer={
        <>
          {isEditing && !confirmDelete && (
            <button
              type="button"
              className="btn btn-danger"
              style={{ marginRight: 'auto' }}
              onClick={() => setConfirmDelete(true)}
            >
              <Trash2 size={15} /> Delete
            </button>
          )}
          {isEditing && confirmDelete && (
            <div className="row-wrap" style={{ marginRight: 'auto' }}>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => {
                  onDelete(initialData.id);
                  onClose();
                }}
              >
                Confirm Delete
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setConfirmDelete(false)}>
                Cancel
              </button>
            </div>
          )}
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="journal-form" className="btn btn-primary">
            {isEditing ? 'Save Changes' : 'Save Entry'}
          </button>
        </>
      }
    >
      <form id="journal-form" onSubmit={handleSubmit}>
        <div className="field">
          <div className="row-between">
            <label htmlFor="j-title">Entry Title *</label>
            <button
              type="button"
              className="link-btn"
              onClick={() => setForm((prev) => ({ ...prev, bookmarked: !prev.bookmarked }))}
            >
              <Bookmark size={14} fill={form.bookmarked ? 'currentColor' : 'none'} />
              {form.bookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>
          </div>
          <input
            id="j-title"
            className="input"
            placeholder="e.g., City Council hearing notes on bike lanes"
            value={form.title}
            onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
            required
          />
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="j-category">Category</label>
            <select
              id="j-category"
              className="select"
              value={form.category}
              onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
            >
              {JOURNAL_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="j-date">Date</label>
            <input
              id="j-date"
              type="date"
              className="input"
              value={form.date}
              onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
            />
          </div>
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="j-location">Location / Venue</label>
            <input
              id="j-location"
              className="input"
              placeholder="e.g., Civic Center Annex, Room 204"
              value={form.location}
              onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
            />
          </div>

          <div className="field">
            <label htmlFor="j-outcome">Status / Outcome</label>
            <select
              id="j-outcome"
              className="select"
              value={form.outcome}
              onChange={(e) => setForm((prev) => ({ ...prev, outcome: e.target.value }))}
            >
              {OUTCOME_OPTIONS.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="field-row">
          <div className="field">
            <label>Civic Impact Level</label>
            <div className="row-wrap" style={{ gap: 6, height: 42 }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`icon-btn`}
                  style={{
                    width: 36,
                    height: 36,
                    borderColor: form.impact >= n ? 'var(--accent-warm)' : 'var(--border)',
                    background: form.impact >= n ? 'var(--accent-warm-soft)' : 'var(--surface)',
                    color: form.impact >= n ? 'var(--accent-warm)' : 'var(--ink-muted)'
                  }}
                  onClick={() => setForm((prev) => ({ ...prev, impact: n }))}
                  aria-label={`Set impact ${n} of 5`}
                >
                  <Star size={15} fill={form.impact >= n ? 'currentColor' : 'none'} />
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label htmlFor="j-svc">Link Government Service</label>
            <select
              id="j-svc"
              className="select"
              value={form.relatedServiceId || ''}
              onChange={(e) => setForm((prev) => ({ ...prev, relatedServiceId: e.target.value }))}
            >
              <option value="">None</option>
              {GOV_SERVICES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="field">
          <label htmlFor="j-notes">Description &amp; Reflections</label>
          <textarea
            id="j-notes"
            className="textarea"
            rows={4}
            placeholder="Capture what happened, who spoke, commitments made, or next questions to investigate..."
            value={form.notes}
            onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
          />
        </div>

        <div className="field">
          <label>Follow-up Action Items</label>
          <div className="row-wrap" style={{ flexWrap: 'nowrap', marginBottom: 8 }}>
            <input
              className="input"
              placeholder="Add an action item..."
              value={newCheck}
              onChange={(e) => setNewCheck(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addChecklistItem();
                }
              }}
            />
            <button type="button" className="btn btn-secondary" onClick={addChecklistItem}>
              <Plus size={16} /> Add
            </button>
          </div>
          {form.checklist.length > 0 && (
            <div className="check-list">
              {form.checklist.map((item) => (
                <div key={item.id} className={`check-row ${item.done ? 'checked' : ''}`}>
                  <button
                    type="button"
                    className="check-box"
                    onClick={() => toggleCheck(item.id)}
                    aria-label="Toggle item"
                  >
                    {item.done && <Check size={12} strokeWidth={3} />}
                  </button>
                  <span className="check-text" style={{ flex: 1 }} onClick={() => toggleCheck(item.id)}>
                    {item.text}
                  </span>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ padding: 4, borderRadius: 6 }}
                    onClick={() => removeCheck(item.id)}
                    aria-label="Remove item"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="field">
          <label htmlFor="j-tags">Tags (comma separated)</label>
          <input
            id="j-tags"
            className="input"
            placeholder="budget, ward-4, transit, library"
            value={form.tagsText}
            onChange={(e) => setForm((prev) => ({ ...prev, tagsText: e.target.value }))}
          />
        </div>

        <div className="field" style={{ marginBottom: 0 }}>
          <label>Photo Attachment (optional, saved locally)</label>
          {form.photo ? (
            <div className="stack-sm">
              <img src={form.photo} alt="Attached note" className="photo-preview" />
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ alignSelf: 'flex-start' }}
                onClick={() => setForm((prev) => ({ ...prev, photo: null }))}
              >
                Remove Photo
              </button>
            </div>
          ) : (
            <label className="upload-box">
              <Camera size={17} />
              <span>Upload flyer, handout, or street photo</span>
              <input type="file" accept="image/*" hidden onChange={handlePhoto} />
            </label>
          )}
          {photoError && (
            <span style={{ fontSize: '0.78rem', color: 'var(--danger)', marginTop: 4 }}>{photoError}</span>
          )}
        </div>
      </form>
    </Modal>
  );
}
