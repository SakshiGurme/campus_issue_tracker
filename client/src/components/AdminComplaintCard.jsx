import { useState } from 'react';
import api from '../api/axios';
import StatusBadge from './StatusBadge';

const STATUSES = ['Reported', 'In Progress', 'Resolved', 'Rejected'];
const CATEGORY_ICONS = { hostel: '🏠', lab: '🔬', wifi: '📶', classroom: '🏫', canteen: '🍽️', other: '📌' };

export default function AdminComplaintCard({ complaint, onUpdated }) {
  const [status, setStatus] = useState(complaint.status);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleUpdate = async () => {
    setError('');
    setSaving(true);
    try {
      await api.patch(`/complaints/${complaint._id}/status`, { status, note });
      setNote('');
      onUpdated();
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3>{complaint.title}</h3>
        <StatusBadge status={complaint.status} />
      </div>

      <p className="card-desc">{complaint.description}</p>

      <div className="card-meta">
        <span className="meta-item">
          <span className="chip">{CATEGORY_ICONS[complaint.category]} {complaint.category}</span>
        </span>
        <span className="meta-item">📍 {complaint.location}</span>
        <span className="meta-item">👤 {complaint.createdBy?.name}</span>
        <span className="meta-item">✉️ {complaint.createdBy?.email}</span>
        <span className="meta-item">🗓️ {new Date(complaint.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
      </div>

      <hr className="divider" />

      <div className="admin-actions">
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <input type="text" placeholder="Add a note (optional)" value={note}
          onChange={(e) => setNote(e.target.value)} />
        <button onClick={handleUpdate} disabled={saving}>
          {saving ? 'Saving...' : '✓ Update'}
        </button>
      </div>

      {error && <p className="error-msg" style={{ marginTop: 10 }}>⚠️ {error}</p>}

      {complaint.statusHistory?.length > 0 && (
        <details style={{ marginTop: 12 }}>
          <summary>Status History ({complaint.statusHistory.length})</summary>
          <ul>
            {complaint.statusHistory.map((h, i) => (
              <li key={i}>
                <strong>{h.status}</strong> — {new Date(h.changedAt).toLocaleString()}
                {h.note && <span style={{ color: '#6366f1' }}> · {h.note}</span>}
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
