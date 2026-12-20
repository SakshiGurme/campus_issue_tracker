import { useEffect, useState } from 'react';
import api from '../api/axios';
import StatusBadge from '../components/StatusBadge';

const CATEGORY_ICONS = { hostel: '🏠', lab: '🔬', wifi: '📶', classroom: '🏫', canteen: '🍽️', other: '📌' };

export default function MyComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/complaints/mine')
      .then((res) => setComplaints(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load complaints'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="loading">
      <div className="spinner" />
      Loading your complaints...
    </div>
  );

  if (error) return <p className="error-msg">⚠️ {error}</p>;

  return (
    <div>
      <h1 className="page-title">My Complaints</h1>
      <p className="page-subtitle">{complaints.length} complaint{complaints.length !== 1 ? 's' : ''} submitted</p>

      {complaints.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3>No complaints yet</h3>
          <p>You haven't submitted any complaints. Tap "New Complaint" to get started.</p>
        </div>
      ) : (
        complaints.map((c) => (
          <div key={c._id} className="card">
            <div className="card-header">
              <h3>{c.title}</h3>
              <StatusBadge status={c.status} />
            </div>
            <p className="card-desc">{c.description}</p>
            <div className="card-meta">
              <span className="meta-item">
                <span className="chip">{CATEGORY_ICONS[c.category]} {c.category}</span>
              </span>
              <span className="meta-item">📍 {c.location}</span>
              <span className="meta-item">🗓️ {new Date(c.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
