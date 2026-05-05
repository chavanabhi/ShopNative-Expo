import axiosInstance from './axiosInstance';
import { ENDPOINTS } from '../constants/api';

export const fetchUserApi = async () => {
  const response = await axiosInstance.get(ENDPOINTS.ME);
  return response.data;
};

export const updateUserApi = async (payload: {
  name?: string;
  email?: string;
  avatar?: string;
}) => {
  const response = await axiosInstance.put(ENDPOINTS.ME, payload);
  return response.data;
};