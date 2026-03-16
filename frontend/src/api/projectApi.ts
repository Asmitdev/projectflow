
import axiosInstance from './axiosInstance';
import type { ApiResponse, PaginatedResponse, Project, ProjectFormData } from '../types';

interface GetProjectsParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}

export const projectApi = {
  getAll: (params: GetProjectsParams = {}) =>
    axiosInstance.get<PaginatedResponse<Project>>('/projects', { params }),

  getOne: (id: string) =>
    axiosInstance.get<ApiResponse<Project>>(`/projects/${id}`),

  create: (data: ProjectFormData) =>
    axiosInstance.post<ApiResponse<Project>>('/projects', data),

  update: (id: string, data: Partial<ProjectFormData>) =>
    axiosInstance.put<ApiResponse<Project>>(`/projects/${id}`, data),

  delete: (id: string) =>
    axiosInstance.delete<{ success: boolean; message: string }>(`/projects/${id}`),
};
