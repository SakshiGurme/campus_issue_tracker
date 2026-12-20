import { useState } from 'react';
import api from '../api/axios';
import StatusBadge from './StatusBadge';

const STATUSES = ['Reported', 'In Progress', 'Resolved', 'Rejected'];

function AdminComplaintCard({ complaint, onUpdated }) {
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
    <div style={{ border: '1px solid #ccc', padding: '12px', margin: '12px 0' }}>
      <h3>{complaint.title}</h3>
      <p>{complaint.description}</p>
      <p>
        {complaint.category} | {complaint.location}
      </p>
      <p>
        By: {complaint.createdBy?.name} ({complaint.createdBy?.email})
      </p>
      <p>Reported on: {new Date(complaint.createdAt).toLocaleDateString()}</p>
      <StatusBadge status={complaint.status} />

      <div style={{ marginTop: '10px' }}>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Note (optional)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <button onClick={handleUpdate} disabled={saving}>
          {saving ? 'Saving...' : 'Update'}
        </button>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <details style={{ marginTop: '8px' }}>
        <summary>History</summary>
        <ul>
          {complaint.statusHistory?.map((h, i) => (
            <li key={i}>
              {h.status} - {new Date(h.changedAt).toLocaleString()}
              {h.note ? ` - ${h.note}` : ''}
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}

export default AdminComplaintCard;