import { useEffect, useState } from 'react';
import api from '../api/axios';
import AdminComplaintCard from '../components/AdminComplaintCard';

function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const fetchComplaints = async () => {
      setLoading(true);
      try {
        const params = {};
        if (statusFilter) params.status = statusFilter;
        if (categoryFilter) params.category = categoryFilter;

        const res = await api.get('/complaints', { params });
        setComplaints(res.data);
        setError('');
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load complaints');
      } finally {
        setLoading(false);
      }
    };
    fetchComplaints();
  }, [statusFilter, categoryFilter, refresh]);

  return (
    <div>
      <h1>Admin Dashboard</h1>

      <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
        <option value="">All statuses</option>
        <option value="Reported">Reported</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
        <option value="Rejected">Rejected</option>
      </select>

      <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
        <option value="">All categories</option>
        <option value="hostel">hostel</option>
        <option value="lab">lab</option>
        <option value="wifi">wifi</option>
        <option value="classroom">classroom</option>
        <option value="canteen">canteen</option>
        <option value="other">other</option>
      </select>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!loading && !error && complaints.length === 0 && <p>No complaints found.</p>}

      {complaints.map((c) => (
        <AdminComplaintCard
          key={c._id}
          complaint={c}
          onUpdated={() => setRefresh((r) => r + 1)}
        />
      ))}
    </div>
  );
}

export default AdminDashboard;