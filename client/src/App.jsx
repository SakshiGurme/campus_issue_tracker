import { Link, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import NewComplaint from './pages/NewComplaint';
import MyComplaints from './pages/MyComplaints';
import AdminDashboard from './pages/AdminDashboard';
import { useAuth } from './context/AuthContext';

function StudentDashboard() {
  const { user } = useAuth();
  return (
    <div>
      <div className="dashboard-hero">
        <h1>👋 Welcome back, {user?.name?.split(' ')[0]}!</h1>
        <p>Report a campus issue or track the status of your existing complaints.</p>
        <div className="dashboard-actions">
          <Link to="/new-complaint">✏️ New Complaint</Link>
          <Link to="/my-complaints">📋 My Complaints</Link>
        </div>
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Page not found</h2>
      <p>The page you're looking for doesn't exist.</p>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/dashboard" element={
            <ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>
          } />
          <Route path="/new-complaint" element={
            <ProtectedRoute role="student"><NewComplaint /></ProtectedRoute>
          } />
          <Route path="/my-complaints" element={
            <ProtectedRoute role="student"><MyComplaints /></ProtectedRoute>
          } />
          <Route path="/admin" element={
            <ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>
          } />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}
