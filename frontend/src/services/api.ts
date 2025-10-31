import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle 401 responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      throw error;
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const login = async (email: string, password: string) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};

export const register = async (userData: {
  username: string;
  email: string;
  password: string;
  full_name?: string;
  phone?: string;
  address?: string;
}) => {
  const response = await api.post('/auth/register', userData);
  return response.data;
};

// Profile APIs
export const getProfile = async () => {
  const response = await api.get('/profile');
  return response.data;
};

export const updateProfile = async (data: {
  full_name?: string;
  phone?: string;
  address?: string;
}) => {
  const response = await api.put('/profile', data);
  return response.data;
};

export const changePassword = async (current_password: string, new_password: string) => {
  const response = await api.post('/profile/change-password', {
    current_password,
    new_password,
  });
  return response.data;
};

// User Management APIs
export const getAllUsers = async () => {
  const response = await api.get('/users');
  return response.data;
};

export const getUserById = async (id: number) => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};

export const createUser = async (userData: {
  username: string;
  email: string;
  password: string;
  full_name?: string;
  phone?: string;
  address?: string;
}) => {
  const response = await api.post('/users', userData);
  return response.data;
};

export const updateUser = async (id: number, userData: {
  username?: string;
  email?: string;
  full_name?: string;
  phone?: string;
  address?: string;
}) => {
  const response = await api.put(`/users/${id}`, userData);
  return response.data;
};

export const deleteUser = async (id: number) => {
  const response = await api.delete(`/users/${id}`);
  return response.data;
};

