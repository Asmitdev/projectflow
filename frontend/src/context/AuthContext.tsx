import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { authApi } from '../api/authApi';
import type { User, LoginFormData } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
}

type AuthAction =
  | { type: 'REQUEST' }
  | { type: 'SUCCESS'; payload: { user: User; token: string } }
  | { type: 'FAILURE'; payload: string }
  | { type: 'LOGOUT' }
  | { type: 'CLEAR_ERROR' };

// ── Reducer ──────────────────────────────────────────
function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'REQUEST':
      return { ...state, isLoading: true, error: null };
    case 'SUCCESS':
      return { isLoading: false, error: null, user: action.payload.user, token: action.payload.token };
    case 'FAILURE':
      return { ...state, isLoading: false, error: action.payload };
    case 'LOGOUT':
      return { user: null, token: null, isLoading: false, error: null };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
}

// ── Context type ─────────────────────────────────────
interface AuthContextType extends AuthState {
  register: (name: string, email: string, password: string) => Promise<void>;
  login: (data: LoginFormData) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

// ── Create context ───────────────────────────────────
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ── Restore persisted session ─────────────────────────
const storedToken = localStorage.getItem('pf_token');
const storedUser  = localStorage.getItem('pf_user');

const initialState: AuthState = {
  user:      storedUser  ? JSON.parse(storedUser)  : null,
  token:     storedToken ?? null,
  isLoading: false,
  error:     null,
};

// ── Provider ─────────────────────────────────────────
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const register = useCallback(async (name: string, email: string, password: string) => {
    dispatch({ type: 'REQUEST' });
    try {
      const res = await authApi.register({ name, email, password });
      const { user, token } = res.data;
      localStorage.setItem('pf_token', token);
      localStorage.setItem('pf_user', JSON.stringify(user));
      dispatch({ type: 'SUCCESS', payload: { user, token } });
    } catch (err: any) {
      dispatch({ type: 'FAILURE', payload: err.response?.data?.message || 'Registration failed' });
    }
  }, []);

  const login = useCallback(async (data: LoginFormData) => {
    dispatch({ type: 'REQUEST' });
    try {
      const res = await authApi.login(data);
      const { user, token } = res.data;
      localStorage.setItem('pf_token', token);
      localStorage.setItem('pf_user', JSON.stringify(user));
      dispatch({ type: 'SUCCESS', payload: { user, token } });
    } catch (err: any) {
      dispatch({ type: 'FAILURE', payload: err.response?.data?.message || 'Invalid email or password' });
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('pf_token');
    localStorage.removeItem('pf_user');
    dispatch({ type: 'LOGOUT' });
  }, []);

  const clearError = useCallback(() => dispatch({ type: 'CLEAR_ERROR' }), []);

  return (
    <AuthContext.Provider value={{ ...state, register, login, logout, clearError }}>
      {children}
    </AuthContext.Provider>
  );
};

// ── Hook ─────────────────────────────────────────────
export const useAuth = (): AuthContextType => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
};