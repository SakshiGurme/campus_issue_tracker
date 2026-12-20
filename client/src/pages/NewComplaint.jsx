import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const CATEGORIES = ['hostel', 'lab', 'wifi', 'classroom', 'canteen', 'other'];

const CATEGORY_ICONS = { hostel: '🏠', lab: '🔬', wifi: '📶', classroom: '🏫', canteen: '🍽️', other: '📌' };

export default function NewComplaint() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('wifi');
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.post('/complaints', { title, description, category, location });
      navigate('/my-complaints');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit complaint');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-card" style={{ maxWidth: 560 }}>
      <div className="form-header">
        <div className="form-icon">📝</div>
        <h1>New Complaint</h1>
        <p className="subtitle">Describe the issue and we'll route it to the right team</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="title">Issue title</label>
          <input id="title" type="text" placeholder="Brief summary of the issue"
            value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>

        <div className="field">
          <label htmlFor="description">Description</label>
          <textarea id="description" placeholder="Describe the issue in detail..."
            value={description} onChange={(e) => setDescription(e.target.value)} required />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div className="field">
            <label htmlFor="category">Category</label>
            <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {CATEGORY_ICONS[item]} {item.charAt(0).toUpperCase() + item.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="location">Location</label>
            <input id="location" type="text" placeholder="e.g. Block A, Room 204"
              value={location} onChange={(e) => setLocation(e.target.value)} required />
          </div>
        </div>

        {error && <p className="error-msg" role="alert">⚠️ {error}</p>}

        <button type="submit" disabled={loading} style={{ width: '100%', padding: '13px' }}>
          {loading ? 'Submitting...' : '🚀 Submit Complaint'}
        </button>
      </form>
    </div>
  );
}
