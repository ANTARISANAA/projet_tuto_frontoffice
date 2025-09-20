import axios from 'axios';
import { accessTokenKey } from '../../utils/constants';

export interface ApiError extends Error {
  code: string;
  status: number;
  errors: Record<string, string[]>[];
  response: {
    data: unknown;
  };
}

export const BASE_URL =
  import.meta.env.VITE_APP_API_URL || 'http://localhost:8000/api';

if (!BASE_URL) {
  console.warn(
    'VITE_APP_API_URL is not set, using default: http://localhost:8000/api',
  );
}

export const API = axios.create({
  baseURL: BASE_URL,
});

const responseMiddleware = async (error: ApiError) => {
  return Promise.reject({
    code: error.code,
    status: error.status,
    errors: error.response.data
      ? Object.entries(error.response.data).map(([field, errors]) => ({
          name: field,
          errors,
        }))
      : [],
  });
};

API.interceptors.request.use(
  (config) => {
    // Only set Content-Type if there's data and it's not already set
    if (config.data && !config.headers['Content-Type']) {
      config.headers['Content-Type'] = 'application/json';
    }
    const token = localStorage.getItem(accessTokenKey);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },

  (error) => Promise.reject(error instanceof Error ? error : new Error(error)),
);

API.interceptors.response.use((response) => response.data, responseMiddleware);
