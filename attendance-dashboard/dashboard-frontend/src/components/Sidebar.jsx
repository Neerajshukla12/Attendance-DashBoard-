import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { MdDashboard, MdCalendarMonth, MdMessage, MdHelp } from 'react-icons/md';
import { BsPeopleFill, BsCarFrontFill, BsBriefcaseFill } from 'react-icons/bs';

const items = [
  { icon: MdDashboard, label: 'Dashboard', path: '/' },
  { icon: BsPeopleFill, label: 'Org.', path: '/org' },
  { icon: MdCalendarMonth, label: 'Calender', path: '/calendar' },
  { icon: BsCarFrontFill, label: 'Parkings', path: '/parking' },
  { icon: BsBriefcaseFill, label: 'Recruit', path: '/recruit' },
  { icon: MdMessage, label: 'Messages', path: '/messages' },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className="w-16 bg-white border-r border-gray-100 flex flex-col items-center py-3 shrink-0 h-screen sticky top-0 z-30">
      {/* Logo */}
      <div
        className="w-10 h-10 mb-2 cursor-pointer flex items-center justify-center"
        onClick={() => navigate('/')}
      >
        <svg viewBox="0 0 40 40" className="w-10 h-10">
          <polygon points="20,2 38,12 38,28 20,38 2,28 2,12" fill="#16a34a" opacity="0.15"/>
          <polygon points="20,6 34,14 34,26 20,34 6,26 6,14" fill="none" stroke="#16a34a" strokeWidth="2"/>
          <text x="20" y="25" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#16a34a">L</text>
        </svg>
      </div>
      <span className="text-xs font-bold text-green-700 mb-4">LexCorp</span>

      <div className="flex flex-col gap-1 flex-1 w-full px-1">
        {items.map(({ icon: Icon, label, path }) => {
          const active = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`sidebar-icon ${active ? 'sidebar-icon-active' : ''}`}
            >
              <Icon size={20} className={active ? 'text-blue-600' : ''} />
              <span className="text-[10px] leading-tight">{label}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-1 w-full px-1 mb-2">
        <button className="sidebar-icon">
          <MdHelp size={20} />
          <span className="text-[10px]">Help</span>
        </button>
        <button className="sidebar-icon">
          <div className="w-4 h-4 rounded-full border-2 border-gray-400 flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-gray-400" />
          </div>
        </button>
      </div>
    </aside>
  );
}
