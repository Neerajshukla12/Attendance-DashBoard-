import React, { useState, useRef, useEffect } from 'react';
import { Menu, Bell, Sun, Moon, ChevronDown, LogOut, User, Shield, Settings } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Navbar() {
  const { darkMode, toggleDarkMode, role, toggleRole, setSidebarOpen } = useApp();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const notifications = [
    { id: 1, text: 'Lucas Brown applied for leave', time: '2m ago', type: 'info' },
    { id: 2, text: "Chloe Davis's leave is pending approval", time: '1h ago', type: 'warning' },
    { id: 3, text: "Noah Thompson's leave was approved", time: '3h ago', type: 'success' },
    { id: 4, text: 'Olivia Martinez leave was rejected', time: '1d ago', type: 'error' },
  ];

  return (
    <header className="h-16 bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800 flex items-center px-4 lg:px-6 gap-4 flex-shrink-0">
      <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors">
        <Menu size={20} />
      </button>
      <div className="hidden sm:block">
        <h1 className="text-base font-semibold text-gray-900 dark:text-white">HR Dashboard</h1>
        <p className="text-xs text-gray-500 dark:text-gray-400">Welcome back, Sarah 👋</p>
      </div>
      <div className="flex items-center gap-2 ml-auto">
        <button onClick={toggleDarkMode} className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors" title="Toggle dark mode">
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button onClick={toggleRole} className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${role === 'Admin' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400' : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'}`}>
          <Shield size={12} />{role}
        </button>
        <div className="relative" ref={notifRef}>
          <button onClick={() => { setNotifOpen(p => !p); setProfileOpen(false); }} className="relative p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors">
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-950" />
          </button>
          {notifOpen && (
            <div className="absolute right-0 top-12 w-80 card shadow-xl z-50 py-2">
              <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-900 dark:text-white">Notifications</span>
                <span className="badge bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">{notifications.length}</span>
              </div>
              <div className="max-h-72 overflow-y-auto">
                {notifications.map(n => (
                  <div key={n.id} className="px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 flex gap-3 cursor-pointer transition-colors">
                    <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${n.type === 'success' ? 'bg-green-500' : n.type === 'warning' ? 'bg-yellow-500' : n.type === 'error' ? 'bg-red-500' : 'bg-blue-500'}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-700 dark:text-gray-300 leading-snug">{n.text}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2 border-t border-gray-100 dark:border-gray-800">
                <button className="text-xs text-blue-600 dark:text-blue-400 font-medium hover:underline">Mark all as read</button>
              </div>
            </div>
          )}
        </div>
        <div className="relative" ref={profileRef}>
          <button onClick={() => { setProfileOpen(p => !p); setNotifOpen(false); }} className="flex items-center gap-2 pl-2 pr-1 py-1 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">SJ</div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-semibold text-gray-900 dark:text-white leading-none">Sarah Johnson</p>
              <p className="text-xs text-gray-400 mt-0.5">{role}</p>
            </div>
            <ChevronDown size={14} className="text-gray-400 hidden sm:block" />
          </button>
          {profileOpen && (
            <div className="absolute right-0 top-12 w-52 card shadow-xl z-50 py-2">
              <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Sarah Johnson</p>
                <p className="text-xs text-gray-400">sarah@company.com</p>
              </div>
              <div className="py-1">
                {[{ icon: User, label: 'My Profile' }, { icon: Settings, label: 'Settings' }].map(({ icon: Icon, label }) => (
                  <button key={label} className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <Icon size={15} />{label}
                  </button>
                ))}
              </div>
              <div className="border-t border-gray-100 dark:border-gray-800 py-1">
                <button className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                  <LogOut size={15} />Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
