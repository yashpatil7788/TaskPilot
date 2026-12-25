import axios from 'axios';
import { API_BASE_URL } from './apiConfig';

const API_URL = `${API_BASE_URL}/payroll/`;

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

// Get all payrolls (admin only)
const getAllPayrolls = async (filters = {}) => {
    const params = new URLSearchParams(filters);
    return await api.get(`all?${params}`);
};

// Get employee's own payroll records
const getMyPayroll = async (filters = {}) => {
    const params = new URLSearchParams(filters);
    return await api.get(`my?${params}`);
};

// Create new payroll record (admin only)
const createPayroll = async (payrollData) => {
    return await api.post('', payrollData);
};

// Update payroll status (admin only)
const updatePayrollStatus = async (payrollId, status) => {
    return await api.patch(`${payrollId}/status`, { status });
};

// Get payroll statistics (admin only)
const getPayrollStats = async (filters = {}) => {
    const params = new URLSearchParams(filters);
    return await api.get(`stats?${params}`);
};

const payrollService = {
    getAllPayrolls,
    getMyPayroll,
    createPayroll,
    updatePayrollStatus,
    getPayrollStats
};

export default payrollService;