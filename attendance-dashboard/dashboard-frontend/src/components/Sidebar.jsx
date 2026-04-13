import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { MdDashboard, MdCalendarMonth, MdMessage, MdHelp } from 'react-icons/md';
import { BsPeopleFill, BsCarFrontFill, BsBriefcaseFill } from 'react-icons/bs';
import { FiX } from 'react-icons/fi';

const items = [
  { icon: MdDashboard, label: 'Dashboard', path: '/' },
  { icon: BsPeopleFill, label: 'Org.', path: '/org' },
  { icon: MdCalendarMonth, label: 'Calender', path: '/calendar' },
  { icon: BsCarFrontFill, label: 'Parkings', path: '/parking' },
  { icon: BsBriefcaseFill, label: 'Recruit', path: '/recruit' },
  { icon: MdMessage, label: 'Messages', path: '/messages' },
];

export default function Sidebar({ mobileOpen, onClose }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNav = (path) => {
    navigate(path);
    onClose?.();
  };

  return (
    <aside className={`
      fixed md:relative inset-y-0 left-0 z-50
      w-48 md:w-16 bg-white border-r border-gray-100
      flex flex-col py-3 shrink-0 h-screen
      transition-transform duration-200
      ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
    `}>
      {/* Header row: logo + close button (mobile) */}
      <div className="flex items-center justify-between px-2 mb-2">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNav('/')}>
          <svg viewBox="0 0 40 40" className="w-8 h-8 shrink-0">
            <polygon points="20,2 38,12 38,28 20,38 2,28 2,12" fill="#16a34a" opacity="0.15"/>
            <polygon points="20,6 34,14 34,26 20,34 6,26 6,14" fill="none" stroke="#16a34a" strokeWidth="2"/>
            <text x="20" y="25" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#16a34a">L</text>
          </svg>
          <span className="text-sm font-bold text-green-700 md:hidden">LexCorp</span>
        </div>
        <button onClick={onClose} className="md:hidden p-1 text-gray-400 hover:text-gray-600">
          <FiX size={18} />
        </button>
      </div>
      <span className="hidden md:block text-xs font-bold text-green-700 mb-4 text-center">LexCorp</span>

      <div className="flex flex-col gap-1 flex-1 w-full px-1">
        {items.map(({ icon: Icon, label, path }) => {
          const active = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => handleNav(path)}
              className={`sidebar-icon md:flex-col flex-row gap-3 md:gap-1 justify-start md:justify-center px-3 md:px-0 ${active ? 'sidebar-icon-active' : ''}`}
            >
              <Icon size={20} className={active ? 'text-blue-600' : ''} />
              <span className="text-xs md:text-[10px] leading-tight">{label}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-1 w-full px-1 mb-2">
        <button className="sidebar-icon md:flex-col flex-row gap-3 md:gap-1 justify-start md:justify-center px-3 md:px-0">
          <MdHelp size={20} />
          <span className="text-xs md:text-[10px]">Help</span>
        </button>
      </div>
    </aside>
  );
}
