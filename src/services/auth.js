
import { apiRequest } from './api';

// POST /api/auth/login
export const login = async (email, password) => {
  return apiRequest('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
};

// POST /api/auth/register
export const register = async (userData) => {
  return apiRequest('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({
      ...userData,
      rol: 'USER',
    }),
  });
};

// GET /api/auth/me
export const getCurrentUser = async (token) => {
  return apiRequest('/api/auth/me', {
    method: 'GET',
    token,
  });
};