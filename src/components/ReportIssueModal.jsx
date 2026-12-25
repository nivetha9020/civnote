import React, { useState, useEffect } from 'react';
import { Camera, Send, Check } from 'lucide-react';
import Modal from './Modal';
import { ISSUE_CATEGORIES } from '../data/civicData';

export default function ReportIssueModal({ open, defaultCategory, onClose, onSubmit }) {
  const [category, setCategory] = useState(ISSUE_CATEGORIES[0]);
  const [location, setLocation] = useState('');
  const [urgency, setUrgency] = useState('Medium');
  const [description, setDescription] = useState('');
  const [photo, setPhoto] = useState(null);
  const [photoError, setPhotoError] = useState('');
  const [alsoJournal, setAlsoJournal] = useState(true);

  useEffect(() => {
    if (!open) return;
    setCategory(defaultCategory || ISSUE_CATEGORIES[0]);
    setLocation('');
    setUrgency('Medium');
    setDescription('');
    setPhoto(null);
    setPhotoError('');
    setAlsoJournal(true);
  }, [open, defaultCategory]);

  const handlePhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1_800_000) {
      setPhotoError('Please select an image smaller than 1.8 MB.');
      return;
    }
    setPhotoError('');
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!location.trim() || !description.trim()) return;
    const deptMap = {
      'Pothole / Road Damage': 'Public Works — Streets',
      'Streetlight Outage': 'Public Works — Electrical',
      'Missed Trash / Recycling': 'Sanitation & Recycling',
      'Sidewalk / Crosswalk Safety': 'Transportation & Mobility',
      'Park / Tree Maintenance': 'Parks & Forestry',
      'Water / Drainage Issue': 'Municipal Utilities Authority',
      'Noise / Code Concern': 'Code Enforcement',
      'Public Transit Stop': 'Harborview Transit Authority'
    };
    onSubmit(
      {
        category,
        location: location.trim(),
        urgency,
        description: description.trim(),
        department: deptMap[category] || 'Municipal 311 Dispatch',
        photo
      },
      alsoJournal
    );
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Report a 311 Civic Issue"
      footer={
        <>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="report-form" className="btn btn-primary">
            <Send size={15} /> Submit Report
          </button>
        </>
      }
    >
      <p className="muted" style={{ marginBottom: 14, lineHeight: 1.45 }}>
        Generate a trackable municipal service ticket locally in CivNote and keep progress updates alongside your civic journal.
      </p>
      <form id="report-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="r-cat">Issue Type</label>
          <select id="r-cat" className="select" value={category} onChange={(e) => setCategory(e.target.value)}>
            {ISSUE_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="r-loc">Location / Nearest Intersection *</label>
            <input
              id="r-loc"
              className="input"
              placeholder="e.g., Oak Ave & 5th St"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="r-urg">Priority Level</label>
            <select id="r-urg" className="select" value={urgency} onChange={(e) => setUrgency(e.target.value)}>
              <option value="Low">Low — Routine maintenance</option>
              <option value="Medium">Medium — Needs attention</option>
              <option value="High">High — Safety hazard</option>
            </select>
          </div>
        </div>

        <div className="field">
          <label htmlFor="r-desc">Describe the Issue *</label>
          <textarea
            id="r-desc"
            className="textarea"
            rows={4}
            placeholder="Include helpful details such as pole numbers, severity, or time observed..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label>Photo Evidence (optional)</label>
          {photo ? (
            <div className="stack-sm">
              <img src={photo} alt="Issue preview" className="photo-preview" />
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ alignSelf: 'flex-start' }}
                onClick={() => setPhoto(null)}
              >
                Remove Photo
              </button>
            </div>
          ) : (
            <label className="upload-box">
              <Camera size={17} />
              <span>Attach a photo of the issue</span>
              <input type="file" accept="image/*" hidden onChange={handlePhoto} />
            </label>
          )}
          {photoError && (
            <span style={{ fontSize: '0.78rem', color: 'var(--danger)', marginTop: 4 }}>{photoError}</span>
          )}
        </div>

        <button
          type="button"
          className={`check-row ${alsoJournal ? 'checked' : ''}`}
          style={{ width: '100%' }}
          onClick={() => setAlsoJournal((v) => !v)}
        >
          <span className="check-box">{alsoJournal && <Check size={12} strokeWidth={3} />}</span>
          <span className="check-text">Automatically log this report inside my Civic Journal</span>
        </button>
      </form>
    </Modal>
  );
}
