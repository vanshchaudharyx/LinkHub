import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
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
