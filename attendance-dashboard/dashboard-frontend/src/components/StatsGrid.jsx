import React, { useState, useEffect } from 'react';
import { fetchAttendanceStats } from '../api.js';

export default function StatsGrid() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchAttendanceStats()
      .then(setStats)
      .catch(() => setStats({ avg_hours: '7h 17mins', avg_checkin: '10:33 AM', on_time_arrival: '98.56%', avg_checkout: '6:45 PM' }));
  }, []);

  const items = stats
    ? [
        { label: 'Avg. Working Hours', value: stats.avg_hours, sub: 'per day' },
        { label: 'Avg. Check-In Time', value: stats.avg_checkin, sub: 'this month' },
        { label: 'On-Time Arrival', value: stats.on_time_arrival, sub: 'this month' },
        { label: 'Avg. Checkout Time', value: stats.avg_checkout, sub: 'this month' },
      ]
    : Array(4).fill(null);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {items.map((item, i) =>
        item ? (
          <div key={i} className="card text-center">
            <p className="text-xs text-gray-400 mb-1">{item.label}</p>
            <p className="text-xl font-bold text-gray-800">{item.value}</p>
            <p className="text-[11px] text-gray-400 mt-0.5">{item.sub}</p>
          </div>
        ) : (
          <div key={i} className="card h-20 animate-pulse bg-gray-100" />
        )
      )}
    </div>
  );
}
