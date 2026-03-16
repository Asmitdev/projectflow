
import axiosInstance from './axiosInstance';
import type { ApiResponse, Task, TaskFormData } from '../types';

export const taskApi = {
  getByProject: (projectId: string, status?: string) =>
    axiosInstance.get<ApiResponse<Task[]>>(`/tasks/project/${projectId}`, {
      params: status ? { status } : {},
    }),

  create: (projectId: string, data: TaskFormData) =>
    axiosInstance.post<ApiResponse<Task>>(`/tasks/project/${projectId}`, data),

  update: (id: string, data: Partial<TaskFormData>) =>
    axiosInstance.put<ApiResponse<Task>>(`/tasks/${id}`, data),

  delete: (id: string) =>
    axiosInstance.delete<{ success: boolean; message: string }>(`/tasks/${id}`),
};