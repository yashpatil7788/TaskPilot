// In frontend/src/services/attendanceService.js
import axios from 'axios';
import { API_BASE_URL } from './apiConfig';

const API_URL = `${API_BASE_URL}/attendance/`;

// Function to get the auth token
const getAuthHeader = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user && user.token) {
    return { Authorization: `Bearer ${user.token}` };
  } else {
    return {};
  }
};

// Clock In
const clockIn = () => {
  return axios.post(API_URL + 'clockin', {}, { headers: getAuthHeader() });
};

// Clock Out
const clockOut = () => {
  return axios.post(API_URL + 'clockout', {}, { headers: getAuthHeader() });
};

// Get My Attendance History
const getMyAttendance = () => {
  return axios.get(API_URL + 'my', { headers: getAuthHeader() });
};

// Get Today's Attendance Status
const getTodayAttendance = () => {
  return axios.get(API_URL + 'today', { headers: getAuthHeader() });
};


const attendanceService = {
  clockIn,
  clockOut,
  getMyAttendance,
  getTodayAttendance,
};

export default attendanceService;