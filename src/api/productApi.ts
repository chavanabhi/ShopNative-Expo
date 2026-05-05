import axiosInstance from './axiosInstance';
import { ENDPOINTS } from '../constants/api';

export const fetchProductsApi = async (
  category: string = '',
  query: string = ''
) => {
  const response = await axiosInstance.get(ENDPOINTS.PRODUCTS, {
    params: { category, q: query },
  });
  return response.data;
};

export const fetchProductByIdApi = async (id: string) => {
  const response = await axiosInstance.get(ENDPOINTS.PRODUCT_DETAIL(id));
  return response.data;
};

export const fetchCategoriesApi = async () => {
  const response = await axiosInstance.get(ENDPOINTS.CATEGORIES);
  return response.data;
};