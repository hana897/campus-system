import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 20000,
});

// Request Interceptor: Attach security auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('soc_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Uniform error handler
apiClient.interceptors.response.use(
  (response) => response,
  (error: any) => {
    if (error.response?.status === 401 && !String(error.config?.url || '').includes('/auth/login/')) {
      localStorage.removeItem('soc_token');
      window.dispatchEvent(new Event('scsams:unauthorized'));
    }
    const status: number = error.response?.status || 500;
    const serverMessage = error.response?.data?.message || error.response?.data?.error;
    const fallbackMessage = error.code === 'ECONNABORTED'
      ? 'Security service timed out. Please try again.'
      : error.response
        ? `Security service error (${error.response.status}). Please try again.`
        : 'Security service did not respond. Check terminal connection.';
    const customError = Object.assign(new Error(serverMessage || fallbackMessage), { status });
    return Promise.reject(customError);
  }
);
