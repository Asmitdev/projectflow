
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider, useAuth } from './context/AuthContext';
import { ProjectProvider } from './context/ProjectContext';
import { TaskProvider } from './context/TaskContext';

import Navbar from './components/common/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProjectDetail from './pages/ProjectDetail';

// ── Route guards ─────────────────────────────────────
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { token } = useAuth();
  return token ? <>{children}</> : <Navigate to="/login" replace />;
};

const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { token } = useAuth();
  return token ? <Navigate to="/dashboard" replace /> : <>{children}</>;
};

// ── Inner app (needs useAuth, so must be inside AuthProvider) ─────────────────
const AppRoutes: React.FC = () => {
  const { token } = useAuth();
  return (
    <>
      {token && <Navbar />}
      <Routes>
        <Route path="/" element={<Navigate to={token ? '/dashboard' : '/login'} replace />} />
        <Route path="/login"    element={<PublicRoute><Login /></PublicRoute>} />
        <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
        <Route path="/dashboard"      element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/projects/:id"   element={<ProtectedRoute><ProjectDetail /></ProtectedRoute>} />
        <Route path="*" element={
          <div className="min-h-screen flex items-center justify-center flex-col gap-4">
            <h1 className="text-6xl font-bold text-gray-200">404</h1>
            <p className="text-gray-500">Page not found</p>
            <a href="/dashboard" className="text-blue-600 hover:underline text-sm">
              Go to Dashboard
            </a>
          </div>
        } />
      </Routes>
    </>
  );
};

// ── Root App wrapped with all providers ───────────────
const App: React.FC = () => (
  <BrowserRouter>
    <AuthProvider>
      <ProjectProvider>
        <TaskProvider>
          <AppRoutes />
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            pauseOnHover
            theme="light"
            toastClassName="rounded-xl shadow-lg text-sm"
          />
        </TaskProvider>
      </ProjectProvider>
    </AuthProvider>
  </BrowserRouter>
);

export default App;
