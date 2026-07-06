import axios from 'axios';

const API_BASE = 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true
});

let csrfTokenFetched = false;

export const fetchCsrfToken = async () => {
  if (csrfTokenFetched) return;
  try {
    const { data } = await api.get('/csrf-token');
    api.defaults.headers.common['x-csrf-token'] = data.csrfToken;
    csrfTokenFetched = true;
  } catch (error) {
    console.error('Failed to fetch CSRF token', error);
  }
};

// Auth APIs
export const loginUser = async (credentials) => {
  await fetchCsrfToken();
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

export const registerUser = async (credentials) => {
  await fetchCsrfToken();
  const response = await api.post('/auth/register', credentials);
  return response.data;
};

export const logoutUser = async () => {
  await fetchCsrfToken();
  const response = await api.post('/auth/logout');
  return response.data;
};

export const getMe = async () => {
  await fetchCsrfToken();
  const response = await api.get('/auth/me');
  return response.data;
};

// Habit APIs
export const getHabits = async () => {
  await fetchCsrfToken();
  const response = await api.get(`/habits?t=${Date.now()}`);
  return response.data;
};

export const createHabit = async (habitData) => {
  await fetchCsrfToken();
  const response = await api.post('/habits', habitData);
  return response.data;
};

export const logHabit = async (habitId, logData) => {
  await fetchCsrfToken();
  const response = await api.post(`/habits/${habitId}/log`, logData);
  return response.data;
};

export const deleteHabit = async (habitId) => {
  await fetchCsrfToken();
  const response = await api.delete(`/habits/${habitId}`);
  return response.data;
};

export const getBadges = async () => {
  await fetchCsrfToken();
  const response = await api.get('/auth/badges');
  return response.data;
};

export const getHabitById = async (habitId) => {
  await fetchCsrfToken();
  const response = await api.get(`/habits/${habitId}`);
  return response.data;
};

export default api;
