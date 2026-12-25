import axios from 'axios';
import { API_BASE_URL } from './apiConfig';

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

// Create a new invite
const createInvite = async (email) => {
  try {
    return await api.post('invite', { email });
  } catch (error) {
    throw error;
  }
};

// Get all invites (admin only)
const getInvites = async () => {
  try {
    return await api.get('invite');
  } catch (error) {
    throw error;
  }
};

// Validate an invite token
const validateInvite = async (token) => {
  try {
    return await api.get(`invite/${encodeURIComponent(token)}`);
  } catch (error) {
    throw error;
  }
};

const inviteService = {
  createInvite,
  getInvites,
  validateInvite
};

export default inviteService;