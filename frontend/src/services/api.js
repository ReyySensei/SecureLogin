import axios from 'axios';

const API = axios.create({
    baseURL: 'http://127.0.0.1:8000/api/users',
    withCredentials: false,
});

// Add JWT token to every request
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
});

// Handle expired tokens automatically
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
        }
        return Promise.reject(error);
    }
);

export const registerUser = async (userData) => {
    const response = await API.post('/register/', userData);
    return response.data;
};

export const loginUser = async (credentials) => {
    const response = await API.post('/login/', credentials);
    if (response.data.access) {
        localStorage.setItem('access_token', response.data.access);
        localStorage.setItem('refresh_token', response.data.refresh);
    }
    return response.data;
};

export const logoutUser = async () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    return { message: 'Logged out' };
};

export const getDashboard = async () => {
    const response = await API.get('/dashboard/');
    return response.data;
};