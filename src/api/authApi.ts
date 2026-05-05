import axiosInstance from './axiosInstance';
import { ENDPOINTS } from '../constants/api';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    avatar?: string;
  };
}

export const loginApi = async (payload: LoginPayload): Promise<AuthResponse> => {
  const response = await axiosInstance.post(ENDPOINTS.LOGIN, payload);
  return response.data;
};

export const registerApi = async (payload: RegisterPayload): Promise<AuthResponse> => {
  const response = await axiosInstance.post(ENDPOINTS.REGISTER, payload);
  return response.data;
};