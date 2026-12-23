import axios from 'axios';
import { API_BASE_URL } from './apiConfig';

const API_URL = `${API_BASE_URL}/search/`;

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

// Global search across multiple entities
const globalSearch = async (query) => {
    try {
        const response = await api.get(`global?q=${encodeURIComponent(query)}`);
        return response.data;
    } catch (error) {
        console.error('Search error:', error);
        return { users: [], tasks: [] };
    }
};

// Search users
const searchUsers = async (query) => {
    try {
        const response = await api.get(`users?q=${encodeURIComponent(query)}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};

// Search tasks
const searchTasks = async (query) => {
    try {
        const response = await api.get(`tasks?q=${encodeURIComponent(query)}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};

const searchService = {
    globalSearch,
    searchUsers,
    searchTasks
};

export default searchService;