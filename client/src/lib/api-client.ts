import axios, { AxiosError } from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const API_BASE_URL = `${BASE_URL}/api/v1`;

// Create main API axios instance (with auth)
export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Create health API axios instance (without auth)
export const healthApi = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Unauthorized - clear token and redirect to signin
      localStorage.removeItem('auth_token');
      window.location.href = '/signin';
    }
    return Promise.reject(error);
  }
);

// Generic HTTP methods
export const httpMethods = {
  /**
   * Generic GET request
   */
  async get<T>(url: string, instance = api): Promise<T> {
    const response = await instance.get<T>(url);
    return response.data;
  },

  /**
   * Generic POST request
   */
  async post<T>(url: string, data?: any, instance = api): Promise<T> {
    const response = await instance.post<T>(url, data);
    return response.data;
  },

  /**
   * Generic PUT request
   */
  async put<T>(url: string, data?: any, instance = api): Promise<T> {
    const response = await instance.put<T>(url, data);
    return response.data;
  },

  /**
   * Generic DELETE request
   */
  async delete<T>(url: string, instance = api): Promise<T> {
    const response = await instance.delete<T>(url);
    return response.data;
  },
};

// Export base URL for use in API class
export { BASE_URL, API_BASE_URL };
