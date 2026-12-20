import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.post('/auth/register', { name, email, password });
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-card">
      <div className="form-header">
        <div className="form-icon">✨</div>
        <h1>Create account</h1>
        <p className="subtitle">Join CampResolve to report campus issues</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="name">Full name</label>
          <input id="name" type="text" placeholder="Your full name"
            value={name} onChange={(e) => setName(e.target.value)} required />
        </div>

        <div className="field">
          <label htmlFor="email">Email address</label>
          <input id="email" type="email" placeholder="you@university.edu"
            value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" placeholder="Min. 6 characters"
            value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>

        {error && <p className="error-msg" role="alert">⚠️ {error}</p>}

        <button type="submit" disabled={loading} style={{ width: '100%', padding: '13px' }}>
          {loading ? 'Creating account...' : 'Create Account →'}
        </button>
      </form>

      <p className="form-footer" style={{ marginTop: '20px' }}>
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    </div>
  );
}
