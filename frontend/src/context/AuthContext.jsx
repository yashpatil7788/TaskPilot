// In frontend/src/context/AuthContext.jsx
import React, { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';

// 1. Create the context
const AuthContext = createContext();

// 2. Create the provider (a component that will wrap your app)
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user')); }
    catch { return null; }
  }); // The logged-in user
  const navigate = useNavigate();

  // 3. Check if user is already logged in (from localStorage) when app loads
  useEffect(() => {
    const loggedInUser = localStorage.getItem('user');
    if (loggedInUser) {
      try { setUser(JSON.parse(loggedInUser)); } catch { localStorage.removeItem('user'); }
    }
  }, []); // The empty array [] means this runs only once on mount

  // 4. Login function
  const login = async (userData) => {
    try {
      const data = await authService.login(userData);
      setUser(data);
      navigate('/dashboard'); // Redirect to dashboard on success!
    } catch (error) {
      console.error('Login failed', error);
      // Let the login page handle showing the error
      throw error;
    }
  };

  // 4b. Register function
  const register = async (userData) => {
    try {
      const data = await authService.register(userData);
      setUser(data);
      navigate('/dashboard');
    } catch (error) {
      console.error('Register failed', error);
      throw error;
    }
  };

  // 5. Logout function
  const logout = () => {
    authService.logout();
    setUser(null);
    navigate('/login'); // Redirect to login on logout
  };

  // 6. Password reset functions
  const forgotPassword = async (email) => {
    try {
      await authService.requestPasswordReset(email);
    } catch (error) {
      console.error('Password reset request failed', error);
      throw error;
    }
  };

  const resetPassword = async (token, newPassword) => {
    try {
      await authService.resetPassword(token, newPassword);
    } catch (error) {
      console.error('Password reset failed', error);
      throw error;
    }
  };

  const validateResetToken = async (token) => {
    try {
      await authService.validateResetToken(token);
      return true;
    } catch (error) {
      console.error('Token validation failed', error);
      return false;
    }
  };

  // 7. Provide the user and functions to the rest of the app
  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      register, 
      logout,
      forgotPassword,
      resetPassword,
      validateResetToken 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;