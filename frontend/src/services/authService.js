// In frontend/src/services/authService.js
import axios from 'axios';
import { API_BASE_URL } from './apiConfig';

// Set up the base URL for all API requests
const API_URL = `${API_BASE_URL}/auth/`;

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests if it exists
api.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user?.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Login user
const login = async (userData) => {
  const response = await api.post('login', userData);
  if (response.data) {
    localStorage.setItem('user', JSON.stringify(response.data));
  }
  return response.data;
};

// Logout user
const logout = () => {
  localStorage.removeItem('user');
};

// Register user
const register = async (userData) => {
  const response = await api.post('register', userData);
  if (response.data) {
    localStorage.setItem('user', JSON.stringify(response.data));
  }
  return response.data;
};

// Get current user profile
const getCurrentUser = async () => {
  const response = await api.get('me');
  return response.data;
};

// Request password reset
const requestPasswordReset = async (email) => {
  const response = await api.post('forgot-password', { email });
  return response.data;
};

// Reset password with token
const resetPassword = async (token, newPassword) => {
  const response = await api.post('reset-password', { token, newPassword });
  return response.data;
};

// Validate reset token
const validateResetToken = async (token) => {
  const response = await api.get(`reset-password/${token}`);
  return response.data;
};

// Validate invite token
const validateInvite = async (token) => {
  const response = await api.get(`invite/${token}`);
  return response.data;
};

const authService = {
  login,
  logout,
  register,
  getCurrentUser,
  requestPasswordReset,
  resetPassword,
  validateResetToken,
  validateInvite
};

export default authService;