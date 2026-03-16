
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

// ── Icons ─────────────────────────────────────────────
const IconHome: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3
         m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const IconFolder: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
  </svg>
);

const IconPlus: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
);

const IconBell: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
);

const IconUser: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

// ── Types ─────────────────────────────────────────────
interface BottomBarProps {
  onNewProject?: () => void; // optional — opens create modal from parent
}

const BottomBar: React.FC<BottomBarProps> = ({ onNewProject }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) return null; // hide when not logged in

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex flex-col items-center justify-center gap-1 flex-1 py-2 text-xs font-medium transition-colors
     ${isActive ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`;

  return (
    <>
      {/* Spacer so page content isn't hidden behind the bar */}
      <div className="h-16 sm:hidden" />

      <nav className="
        fixed bottom-0 left-0 right-0 z-50
        bg-white border-t border-gray-200
        flex items-stretch
        sm:hidden
        safe-area-inset-bottom
      ">
        {/* Dashboard */}
        <NavLink to="/dashboard" className={navLinkClass} end>
          {({ isActive }) => (
            <>
              <IconHome className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
              <span>Home</span>
            </>
          )}
        </NavLink>

        {/* Projects */}
        <NavLink to="/dashboard" className={navLinkClass}>
          {({ isActive }) => (
            <>
              <IconFolder className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
              <span>Projects</span>
            </>
          )}
        </NavLink>

        {/* Center FAB — New Project */}
        <button
          onClick={onNewProject}
          className="
            flex flex-col items-center justify-center flex-1 py-2
            text-xs font-medium text-white
          "
        >
          <div className="
            w-12 h-12 -mt-5 rounded-2xl bg-blue-600
            flex items-center justify-center
            shadow-lg shadow-blue-200
            active:scale-95 transition-transform
          ">
            <IconPlus className="w-6 h-6 text-white" />
          </div>
          <span className="text-gray-400 mt-1">New</span>
        </button>

        {/* Notifications (placeholder) */}
        <button
          className="flex flex-col items-center justify-center gap-1 flex-1 py-2 text-xs font-medium text-gray-400 hover:text-gray-600 transition-colors"
        >
          <IconBell className="w-5 h-5" />
          <span>Alerts</span>
        </button>

        {/* Profile */}
        <button
          onClick={() => navigate('/dashboard')}
          className="flex flex-col items-center justify-center gap-1 flex-1 py-2 text-xs font-medium text-gray-400 hover:text-gray-600 transition-colors"
        >
          {user?.name ? (
            <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
              <span className="text-xs font-semibold text-blue-600">
                {user.name.charAt(0).toUpperCase()}
              </span>
            </div>
          ) : (
            <IconUser className="w-5 h-5" />
          )}
          <span>Profile</span>
        </button>
      </nav>
    </>
  );
};

export default BottomBar;
