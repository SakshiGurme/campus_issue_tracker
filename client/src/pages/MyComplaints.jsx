import { useEffect, useState } from 'react';
import api from '../api/axios';
import StatusBadge from '../components/StatusBadge';

function MyComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const res = await api.get('/complaints/mine');
        setComplaints(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load complaints');
      } finally {
        setLoading(false);
      }
    };
    fetchComplaints();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>My Complaints</h1>

      {complaints.length === 0 ? (
        <p>No complaints yet.</p>
      ) : (
        complaints.map((c) => (
          <div key={c._id} style={{ border: '1px solid #ccc', padding: '12px', margin: '12px 0' }}>
            <h3>{c.title}</h3>
            <p>{c.description}</p>
            <p>Category: {c.category} | Location: {c.location}</p>
            <p>Reported on: {new Date(c.createdAt).toLocaleDateString()}</p>
            <StatusBadge status={c.status} />
          </div>
        ))
      )}
    </div>
  );
}

export default MyComplaints;