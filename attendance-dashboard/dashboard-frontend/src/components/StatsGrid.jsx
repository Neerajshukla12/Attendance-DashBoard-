import React, { useState, useEffect } from 'react';
import { MdAccessTime, MdLogin, MdLogout, MdCheckCircle } from 'react-icons/md';
import { fetchAttendanceStats } from '../api.js';

const STATS_CONFIG = [
  { key: 'avg_hours',       label: 'Avg. Working Hours', sub: 'per day',    Icon: MdAccessTime, color: 'bg-blue-100 text-blue-600' },
  { key: 'avg_checkin',     label: 'Avg. Check-In Time', sub: 'this month', Icon: MdLogin,      color: 'bg-green-100 text-green-600' },
  { key: 'on_time_arrival', label: 'On-Time Arrival',    sub: 'this month', Icon: MdCheckCircle,color: 'bg-purple-100 text-purple-600' },
  { key: 'avg_checkout',    label: 'Avg. Checkout Time', sub: 'this month', Icon: MdLogout,     color: 'bg-orange-100 text-orange-600' },
];

export default function StatsGrid() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchAttendanceStats()
      .then(setStats)
      .catch(() => setStats({ avg_hours: '7h 17mins', avg_checkin: '10:33 AM', on_time_arrival: '98.56%', avg_checkout: '6:45 PM' }));
  }, []);

  return (
    <div className="grid grid-cols-2 gap-3 h-full">
      {STATS_CONFIG.map(({ key, label, sub, Icon, color }, i) => (
        stats ? (
          <div key={i} className="card flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${color}`}>
              <Icon size={20} />
            </div>
            <div>
              <p className="text-[11px] text-gray-400 leading-tight">{label}</p>
              <p className="text-base font-bold text-gray-800 leading-tight">{stats[key]}</p>
              <p className="text-[10px] text-gray-400">{sub}</p>
            </div>
          </div>
        ) : (
          <div key={i} className="card h-20 animate-pulse bg-gray-100" />
        )
      ))}
    </div>
  );
}
