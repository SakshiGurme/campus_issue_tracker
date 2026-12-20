import { Link, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import NewComplaint from './pages/NewComplaint';
import MyComplaints from './pages/MyComplaints';

function StudentDashboard() {
  return (
    <div>
      <h1>Student Dashboard</h1>
      <Link to="/new-complaint">New Complaint</Link>
      <br />
      <Link to="/my-complaints">My Complaints</Link>
    </div>
  );
}

function AdminDashboard() {
  return <h1>Admin Dashboard</h1>;
}

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute role="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/new-complaint"
          element={
            <ProtectedRoute role="student">
              <NewComplaint />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-complaints"
          element={
            <ProtectedRoute role="student">
              <MyComplaints />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<h1>Page not found</h1>} />
      </Routes>
    </>
  );
}