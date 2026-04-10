import React from 'react';
import { Moon, Sun, Shield, Bell } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function SettingsPage() {
  const { darkMode, toggleDarkMode, role, toggleRole } = useApp();
  return (
    <div className="p-4 sm:p-6 space-y-5 max-w-2xl">
      <div>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Manage your preferences</p>
      </div>
      <div className="card divide-y divide-gray-100 dark:divide-gray-800">
        {[
          { icon: darkMode ? Sun : Moon, label: 'Dark Mode', desc: 'Toggle between light and dark theme', action: (
            <button onClick={toggleDarkMode} className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${darkMode ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-700'}`}>
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${darkMode ? 'translate-x-5' : ''}`} />
            </button>
          )},
          { icon: Shield, label: 'Role', desc: `Currently: ${role}`, action: (
            <button onClick={toggleRole} className="btn-secondary text-xs">Switch to {role === 'Admin' ? 'Employee' : 'Admin'}</button>
          )},
          { icon: Bell, label: 'Notifications', desc: 'Email alerts for leave status changes', action: (
            <button className="relative w-11 h-6 rounded-full bg-blue-600">
              <span className="absolute top-0.5 right-0.5 w-5 h-5 bg-white rounded-full shadow" />
            </button>
          )},
        ].map(({ icon: Icon, label, desc, action }) => (
          <div key={label} className="flex items-center gap-4 px-5 py-4">
            <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-xl"><Icon size={16} className="text-gray-600 dark:text-gray-400" /></div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white">{label}</p>
              <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
            </div>
            {action}
          </div>
        ))}
      </div>
    </div>
  );
}
