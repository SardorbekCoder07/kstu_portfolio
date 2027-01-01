import axios from 'axios';

const apiBaseURL = import.meta.env.VITE_API_BASE_URL?.trim();

const axiosClient = axios.create({
  // Leave undefined to use same-origin requests when no API URL is configured.
  baseURL: apiBaseURL || undefined,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.request.use(config => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosClient;
