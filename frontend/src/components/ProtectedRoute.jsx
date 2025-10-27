// In frontend/src/components/ProtectedRoute.jsx
import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

function ProtectedRoute() {
  const { user } = useContext(AuthContext);

  if (!user) {
    // If no user, redirect to login page
    return <Navigate to="/login" replace />;
  }

  // If user exists, show the child component (e.g., the Dashboard)
  return <Outlet />;
}

export default ProtectedRoute;