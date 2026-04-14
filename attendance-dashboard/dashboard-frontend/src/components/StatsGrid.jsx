import React, { useState, useEffect } from 'react';
import { MdAccessTime, MdLogin, MdLogout, MdCheckCircle } from 'react-icons/md';
import { fetchAttendanceStats } from '../api.js';

const STATS_CONFIG = [
  { key: 'avg_hours',       label: 'Average hours',     Icon: MdAccessTime,  iconBg: 'bg-blue-100',   iconColor: 'text-blue-500'   },
  { key: 'avg_checkin',     label: 'Average check-in',  Icon: MdLogin,       iconBg: 'bg-blue-100',   iconColor: 'text-blue-500'   },
  { key: 'on_time_arrival', label: 'On-time arrival',   Icon: MdCheckCircle, iconBg: 'bg-green-100',  iconColor: 'text-green-500'  },
  { key: 'avg_checkout',    label: 'Average check-out', Icon: MdLogout,      iconBg: 'bg-pink-100',   iconColor: 'text-pink-500'   },
];



export default function StatsGrid() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchAttendanceStats()
      .then(setStats)
      .catch(() => setStats({ avg_hours: '7h 17mins', avg_checkin: '10:33 AM', on_time_arrival: '98.56%', avg_checkout: '6:45 PM' }));
  }, []);

  return (
    <div className="grid grid-cols-2 gap-3 w-full h-full">
      {STATS_CONFIG.map(({ key, label, Icon, iconBg, iconColor }, i) => (
        stats ? (
          <div key={i} className="card flex flex-col gap-1 h-full">
            <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${iconBg}`}>
              <Icon size={18} className={iconColor} />
            </div>
            <p className="text-xs text-gray-400 mt-1">{label}</p>
            <p className={`text-2xl font-bold leading-tight ${key === 'on_time_arrival' ? 'text-green-500' : 'text-gray-800'}`}>
              {stats[key]}
            </p>
          </div>
        ) : (
          <div key={i} className="card h-24 animate-pulse bg-gray-100" />
        )
      ))}
    </div>
  );
}
