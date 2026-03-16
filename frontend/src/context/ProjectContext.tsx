import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { projectApi } from '../api/projectApi';
import type { Project, ProjectFormData } from '../types';

// ── State ────────────────────────────────────────────
interface Pagination { total: number; page: number; limit: number; pages: number; }

interface ProjectState {
  projects:       Project[];
  currentProject: Project | null;
  isLoading:      boolean;
  error:          string | null;
  pagination:     Pagination;
}

type ProjectAction =
  | { type: 'REQUEST' }
  | { type: 'FETCH_LIST_SUCCESS'; payload: { projects: Project[]; pagination: Pagination } }
  | { type: 'FETCH_ONE_SUCCESS';  payload: Project }
  | { type: 'CREATE_SUCCESS';     payload: Project }
  | { type: 'UPDATE_SUCCESS';     payload: Project }
  | { type: 'DELETE_SUCCESS';     payload: string }
  | { type: 'FAILURE';            payload: string }
  | { type: 'CLEAR_CURRENT' }
  | { type: 'CLEAR_ERROR' };

const defaultPagination: Pagination = { total: 0, page: 1, limit: 9, pages: 0 };

const initialState: ProjectState = {
  projects: [], currentProject: null,
  isLoading: false, error: null,
  pagination: defaultPagination,
};

// ── Reducer ──────────────────────────────────────────
function projectReducer(state: ProjectState, action: ProjectAction): ProjectState {
  switch (action.type) {
    case 'REQUEST':
      return { ...state, isLoading: true, error: null };
    case 'FETCH_LIST_SUCCESS':
      return { ...state, isLoading: false, projects: action.payload.projects, pagination: action.payload.pagination };
    case 'FETCH_ONE_SUCCESS':
      return { ...state, isLoading: false, currentProject: action.payload };
    case 'CREATE_SUCCESS':
      return { ...state, projects: [action.payload, ...state.projects], pagination: { ...state.pagination, total: state.pagination.total + 1 } };
    case 'UPDATE_SUCCESS':
      return {
        ...state,
        projects: state.projects.map(p => p._id === action.payload._id ? action.payload : p),
        currentProject: state.currentProject?._id === action.payload._id ? action.payload : state.currentProject,
      };
    case 'DELETE_SUCCESS':
      return {
        ...state,
        projects: state.projects.filter(p => p._id !== action.payload),
        pagination: { ...state.pagination, total: state.pagination.total - 1 },
      };
    case 'FAILURE':
      return { ...state, isLoading: false, error: action.payload };
    case 'CLEAR_CURRENT':
      return { ...state, currentProject: null };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
}

// ── Context type ─────────────────────────────────────
interface ProjectContextType extends ProjectState {
  fetchProjects: (params?: { page?: number; limit?: number; search?: string; status?: string }) => Promise<void>;
  fetchProject:  (id: string) => Promise<void>;
  createProject: (data: ProjectFormData) => Promise<void>;
  updateProject: (id: string, data: Partial<ProjectFormData>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  clearCurrent:  () => void;
  clearError:    () => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

// ── Provider ─────────────────────────────────────────
export const ProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(projectReducer, initialState);

  const fetchProjects = useCallback(async (params = {}) => {
    dispatch({ type: 'REQUEST' });
    try {
      const res = await projectApi.getAll(params);
      dispatch({ type: 'FETCH_LIST_SUCCESS', payload: { projects: res.data.data, pagination: res.data.pagination } });
    } catch (err: any) {
      dispatch({ type: 'FAILURE', payload: err.response?.data?.message || 'Failed to fetch projects' });
    }
  }, []);

  const fetchProject = useCallback(async (id: string) => {
    dispatch({ type: 'REQUEST' });
    try {
      const res = await projectApi.getOne(id);
      dispatch({ type: 'FETCH_ONE_SUCCESS', payload: res.data.data });
    } catch (err: any) {
      dispatch({ type: 'FAILURE', payload: err.response?.data?.message || 'Failed to fetch project' });
    }
  }, []);

  const createProject = useCallback(async (data: ProjectFormData) => {
    const res = await projectApi.create(data);
    dispatch({ type: 'CREATE_SUCCESS', payload: res.data.data });
  }, []);

  const updateProject = useCallback(async (id: string, data: Partial<ProjectFormData>) => {
    const res = await projectApi.update(id, data);
    dispatch({ type: 'UPDATE_SUCCESS', payload: res.data.data });
  }, []);

  const deleteProject = useCallback(async (id: string) => {
    await projectApi.delete(id);
    dispatch({ type: 'DELETE_SUCCESS', payload: id });
  }, []);

  const clearCurrent = useCallback(() => dispatch({ type: 'CLEAR_CURRENT' }), []);
  const clearError   = useCallback(() => dispatch({ type: 'CLEAR_ERROR' }),   []);

  return (
    <ProjectContext.Provider value={{ ...state, fetchProjects, fetchProject, createProject, updateProject, deleteProject, clearCurrent, clearError }}>
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjects = (): ProjectContextType => {
  const ctx = useContext(ProjectContext);
  if (!ctx) throw new Error('useProjects must be used inside <ProjectProvider>');
  return ctx;
};