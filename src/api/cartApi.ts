import axiosInstance from './axiosInstance';
import { ENDPOINTS } from '../constants/api';

export const fetchCartApi = async () => {
  const response = await axiosInstance.get(ENDPOINTS.CART);
  return response.data;
};

export const addToCartApi = async (productId: string, quantity: number) => {
  const response = await axiosInstance.post(ENDPOINTS.CART, {
    productId,
    quantity,
  });
  return response.data;
};

export const updateCartItemApi = async (id: string, quantity: number) => {
  const response = await axiosInstance.put(`${ENDPOINTS.CART}/${id}`, {
    quantity,
  });
  return response.data;
};

export const removeCartItemApi = async (id: string) => {
  const response = await axiosInstance.delete(`${ENDPOINTS.CART}/${id}`);
  return response.data;
};