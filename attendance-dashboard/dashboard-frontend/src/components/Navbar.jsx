import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FiSearch, FiMail, FiBell, FiMenu } from 'react-icons/fi';
import { useUser } from '../context/UserContext.jsx';

const navItems = [
  { label: 'Dashboard', path: '/' },
  { label: 'Leave', path: '/leave' },
  { label: 'Attendance', path: '/attendance' },
  { label: 'Performance', path: '/performance' },
];

export default function Navbar({ onHamburgerClick }) {
  const navigate = useNavigate();
  const location = useLocation();
  const user = useUser();

  return (
    <header className="h-14 bg-white border-b border-gray-100 flex items-center px-4 gap-4 sticky top-0 z-20 shrink-0">
      {/* Hamburger — mobile only */}
      <button
        onClick={onHamburgerClick}
        className="md:hidden p-1.5 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition"
        aria-label="Open menu"
      >
        <FiMenu size={22} />
      </button>

      {/* Nav links — desktop only */}
      <nav className="hidden md:flex items-center gap-1">
        {navItems.map(({ label, path }) => {
          const active = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`nav-btn ${active ? 'nav-active' : 'nav-inactive'}`}
            >
              {label}
            </button>
          );
        })}
      </nav>

      <div className="flex-1 max-w-xs ml-4 relative hidden md:block">
        <FiSearch size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search anything..."
          className="w-full pl-8 pr-4 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-300 bg-gray-50"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-300">⌘ F</span>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <button className="relative p-1.5 text-gray-500 hover:text-gray-700">
          <FiMail size={18} />
          <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        <button className="relative p-1.5 text-gray-500 hover:text-gray-700">
          <FiBell size={18} />
          <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
            {user?.avatar || '?'}
          </div>
          <span className="text-sm font-medium text-gray-700 hidden sm:block">
            {user?.name || 'Loading…'}
          </span>
          <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </header>
  );
}
