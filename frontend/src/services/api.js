import axios from 'axios';

const resolveApiBaseUrl = (rawUrl) => {
  const trimmed = (rawUrl || '').trim().replace(/\/+$/, '');
  if (!trimmed) {
    return 'http://localhost:5000/api';
  }
  return trimmed.endsWith('/api') ? trimmed : `${trimmed}/api`;
};

const api = axios.create({
  baseURL: resolveApiBaseUrl(import.meta.env.VITE_API_URL),
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Normalizes Axios errors into a consistent shape:
 * { message: string, fieldErrors: Record<string, string>, status: number | null }
 */
export const parseApiError = (error, fallbackMessage = 'Something went wrong. Please try again.') => {
  const response = error?.response;
  const data = response?.data;

  const fieldErrors = {};
  if (Array.isArray(data?.errors)) {
    data.errors.forEach((item) => {
      if (item.field && item.message && !fieldErrors[item.field]) {
        fieldErrors[item.field] = item.message;
      }
    });
  }

  return {
    message: data?.message || (error?.request ? 'Unable to reach the server. Please check your connection.' : fallbackMessage),
    fieldErrors,
    status: response?.status ?? null,
  };
};

export default api;
