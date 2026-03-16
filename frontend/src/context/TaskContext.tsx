import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { taskApi } from '../api/taskApi';
import type { Task, TaskFormData } from '../types';

// ── State ────────────────────────────────────────────
interface TaskState {
  tasks:     Task[];
  isLoading: boolean;
  error:     string | null;
}

type TaskAction =
  | { type: 'REQUEST' }
  | { type: 'FETCH_SUCCESS';  payload: Task[] }
  | { type: 'CREATE_SUCCESS'; payload: Task }
  | { type: 'UPDATE_SUCCESS'; payload: Task }
  | { type: 'DELETE_SUCCESS'; payload: string }
  | { type: 'FAILURE';        payload: string }
  | { type: 'CLEAR' }
  | { type: 'CLEAR_ERROR' };

const initialState: TaskState = { tasks: [], isLoading: false, error: null };

function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case 'REQUEST':
      return { ...state, isLoading: true, error: null };
    case 'FETCH_SUCCESS':
      return { ...state, isLoading: false, tasks: action.payload };
    case 'CREATE_SUCCESS':
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case 'UPDATE_SUCCESS':
      return { ...state, tasks: state.tasks.map(t => t._id === action.payload._id ? action.payload : t) };
    case 'DELETE_SUCCESS':
      return { ...state, tasks: state.tasks.filter(t => t._id !== action.payload) };
    case 'FAILURE':
      return { ...state, isLoading: false, error: action.payload };
    case 'CLEAR':
      return initialState;
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
}

// ── Context type ─────────────────────────────────────
interface TaskContextType extends TaskState {
  fetchTasks:   (projectId: string, status?: string) => Promise<void>;
  createTask:   (projectId: string, data: TaskFormData) => Promise<void>;
  updateTask:   (id: string, data: Partial<TaskFormData>) => Promise<void>;
  deleteTask:   (id: string) => Promise<void>;
  clearTasks:   () => void;
  clearError:   () => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

// ── Provider ─────────────────────────────────────────
export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const fetchTasks = useCallback(async (projectId: string, status?: string) => {
    dispatch({ type: 'REQUEST' });
    try {
      const res = await taskApi.getByProject(projectId, status);
      dispatch({ type: 'FETCH_SUCCESS', payload: res.data.data });
    } catch (err: any) {
      dispatch({ type: 'FAILURE', payload: err.response?.data?.message || 'Failed to fetch tasks' });
    }
  }, []);

  const createTask = useCallback(async (projectId: string, data: TaskFormData) => {
    const res = await taskApi.create(projectId, data);
    dispatch({ type: 'CREATE_SUCCESS', payload: res.data.data });
  }, []);

  const updateTask = useCallback(async (id: string, data: Partial<TaskFormData>) => {
    const res = await taskApi.update(id, data);
    dispatch({ type: 'UPDATE_SUCCESS', payload: res.data.data });
  }, []);

  const deleteTask = useCallback(async (id: string) => {
    await taskApi.delete(id);
    dispatch({ type: 'DELETE_SUCCESS', payload: id });
  }, []);

  const clearTasks = useCallback(() => dispatch({ type: 'CLEAR' }),       []);
  const clearError = useCallback(() => dispatch({ type: 'CLEAR_ERROR' }), []);

  return (
    <TaskContext.Provider value={{ ...state, fetchTasks, createTask, updateTask, deleteTask, clearTasks, clearError }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = (): TaskContextType => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be used inside <TaskProvider>');
  return ctx;
};