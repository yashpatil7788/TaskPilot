// In frontend/src/services/leaveService.js
import axios from 'axios';
import { API_BASE_URL } from './apiConfig';

const API_URL = `${API_BASE_URL}/leaves/`;

// Function to get the auth token from localStorage
const getAuthHeader = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user && user.token) {
    return { Authorization: `Bearer ${user.token}` };
  } else {
    return {};
  }
};

// Apply for leave (REQ-401)
const applyLeave = (leaveData) => {
  return axios.post(API_URL, leaveData, { headers: getAuthHeader() });
};

// Get my leave history (REQ-408)
const getMyLeaves = () => {
  return axios.get(API_URL + 'my', { headers: getAuthHeader() });
};

// --- Admin/HR Functions ---

// Get all leaves
const getAllLeaves = () => {
  return axios.get(API_URL, { headers: getAuthHeader() });
};

// Update leave status (REQ-405)
const updateLeaveStatus = (id, statusData) => {
  return axios.put(API_URL + id, statusData, { headers: getAuthHeader() });
};

const leaveService = {
  applyLeave,
  getMyLeaves,
  getAllLeaves,
  updateLeaveStatus,
};

export default leaveService;