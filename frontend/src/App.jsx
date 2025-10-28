// In frontend/src/App.jsx
import React from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import AdminInvitesPage from './pages/AdminInvitesPage';
import PayrollPage from './pages/PayrollPage';
import ProtectedRoute from './components/ProtectedRoute';
import Header from './components/Header';
import LeavePage from './pages/LeavePage'; // <-- IMPORT LEAVE PAGE
import AttendancePage from './pages/AttendancePage'; // <-- IMPORT ATTENDANCE PAGE

function App() {
  const location = useLocation();
  
  const showHeader = location.pathname !== '/login' && location.pathname !== '/';

  return (
    <> 
      {showHeader && <Header />} 
      
      <div className="container">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/" element={<LoginPage />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/admin/invites" element={<AdminInvitesPage />} />
            <Route path="/payroll" element={<PayrollPage />} />
            <Route path="/leave" element={<LeavePage />} /> {/* <-- ADD LEAVE ROUTE */}
            <Route path="/attendance" element={<AttendancePage />} /> {/* <-- ADD ATTENDANCE ROUTE */}
          </Route>
        </Routes>
      </div>
    </>
  );
}

export default App;