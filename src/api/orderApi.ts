import axiosInstance from './axiosInstance';
import { ENDPOINTS } from '../constants/api';

export const fetchMyOrdersApi = async () => {
  const response = await axiosInstance.get(ENDPOINTS.MY_ORDERS);
  return response.data;
};

export const placeOrderApi = async (payload: {
  items: any[];
  address: string;
}) => {
  const response = await axiosInstance.post(ENDPOINTS.ORDERS, payload);
  return response.data;
};