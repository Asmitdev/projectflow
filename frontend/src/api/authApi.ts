
import axiosInstance from './axiosInstance';
import type { AuthResponse, LoginFormData } from '../types';

export const authApi = {
  register: (data: { name: string; email: string; password: string }) =>
    axiosInstance.post<AuthResponse>('/auth/register', data),

  login: (data: LoginFormData) =>
    axiosInstance.post<AuthResponse>('/auth/login', data),

  getMe: () =>
    axiosInstance.get<{ success: boolean; user: import('../types').User }>('/auth/me'),
};