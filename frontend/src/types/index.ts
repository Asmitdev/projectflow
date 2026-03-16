export interface User {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
}

export type ProjectStatus = 'active' | 'completed';
export type TaskStatus    = 'todo' | 'in-progress' | 'done';

export interface Project {
  _id: string;
  title: string;
  description: string;
  status: ProjectStatus;
  owner: string;
  taskCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  _id: string;
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string | null;
  project: string;
  owner: string;
  createdAt: string;
  updatedAt: string;
}

// ── Form data ────────────────────────────────────────
export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface ProjectFormData {
  title: string;
  description: string;
  status: ProjectStatus;
}

export interface TaskFormData {
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string;
}

// ── API shapes ───────────────────────────────────────
export interface AuthResponse {
  success: boolean;
  token: string;
  user: User;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
}