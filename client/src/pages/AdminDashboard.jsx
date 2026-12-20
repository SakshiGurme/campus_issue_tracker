import { useEffect, useState } from 'react';
import api from '../api/axios';
import AdminComplaintCard from '../components/AdminComplaintCard';

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (statusFilter) params.status = statusFilter;
    if (categoryFilter) params.category = categoryFilter;

    api.get('/complaints', { params })
      .then((res) => { setComplaints(res.data); setError(''); })
      .catch((err) => setError(err.response?.data?.message || 'Failed to load complaints'))
      .finally(() => setLoading(false));
  }, [statusFilter, categoryFilter, refresh]);

  return (
    <div>
      <h1 className="page-title">Admin Dashboard</h1>
      <p className="page-subtitle">Review and manage all campus complaints</p>

      <div className="filters">
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All statuses</option>
          <option value="Reported">Reported</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
          <option value="Rejected">Rejected</option>
        </select>

        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="">All categories</option>
          {['hostel','lab','wifi','classroom','canteen','other'].map((c) => (
            <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
          ))}
        </select>

        {(statusFilter || categoryFilter) && (
          <button className="btn-secondary" onClick={() => { setStatusFilter(''); setCategoryFilter(''); }}>
            Clear filters
          </button>
        )}
      </div>

      {loading && <div className="loading"><div className="spinner" /> Loading complaints...</div>}
      {error && <p className="error-msg">⚠️ {error}</p>}

      {!loading && !error && complaints.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>No complaints found</h3>
          <p>Try adjusting your filters.</p>
        </div>
      )}

      {complaints.map((c) => (
        <AdminComplaintCard key={c._id} complaint={c} onUpdated={() => setRefresh((r) => r + 1)} />
      ))}
    </div>
  );
}
