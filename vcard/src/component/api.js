// src/api.js
import axios from 'axios';

// Use environment variable for flexibility
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3002';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Add a request interceptor to include the token
api.interceptors.request.use(
    config => {
        const token = sessionStorage.getItem('token');
        if (token) {
            config.headers['Authorization'] = token;
        }
        return config;
    },
    error => {
        return Promise.reject(error);
    }
);

export default api;
