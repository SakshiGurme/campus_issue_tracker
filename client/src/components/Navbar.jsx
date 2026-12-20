import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const APP_NAME = 'CampResolve';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const homePath = !user ? '/login' : user.role === 'admin' ? '/admin' : '/dashboard';

  return (
    <nav className="navbar">
      <Link to={homePath} className="brand">{APP_NAME}</Link>

      <div className="links">
        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

        {user?.role === 'student' && (
          <>
            <Link to="/dashboard">Home</Link>
            <Link to="/new-complaint">New Complaint</Link>
            <Link to="/my-complaints">My Complaints</Link>
          </>
        )}

        {user?.role === 'admin' && <Link to="/admin">Dashboard</Link>}

        {user && (
          <>
            <span className="user-name">👤 {user.name}</span>
            <button type="button" className="btn-secondary" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
