import axios from 'axios';
import { BASE_URL } from '../constants/api';
import { tokenStorage } from '../utils/tokenStorage';

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// REQUEST INTERCEPTOR — attach token to every request
axiosInstance.interceptors.request.use(
  async (config) => {
    const token = await tokenStorage.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// RESPONSE INTERCEPTOR — handle global errors
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.message ||
      error?.message ||
      'Something went wrong';

    // You can dispatch logout here if 401
    if (error?.response?.status === 401) {
      // Token expired → will handle in authSlice
      console.warn('Unauthorized - token may be expired');
    }

    return Promise.reject({ message, status: error?.response?.status });
  }
);

export default axiosInstance;