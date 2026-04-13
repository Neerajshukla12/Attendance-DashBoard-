import React, { useState, useEffect } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { fetchMyAttendance } from '../api.js';

ChartJS.register(ArcElement, Tooltip);

const SEGMENTS = [
  { key: 'on_time',         label: 'on time',           color: '#16a34a' },
  { key: 'work_from_home',  label: 'work from home',    color: '#f59e0b' },
  { key: 'late_attendance', label: 'late attendance',   color: '#ef4444' },
  { key: 'absent',          label: 'absent',            color: '#1e293b' },
];

export default function MyAttendanceCard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchMyAttendance()
      .then(setData)
      .catch(() =>
        setData({ on_time: 1031, work_from_home: 191, late_attendance: 212, absent: 66, total: 1434, out_of: 1500, better_than: '91.3%' })
      );
  }, []);

  if (!data) return <div className="card h-44 animate-pulse bg-gray-100" />;

  const donutData = {
    datasets: [{
      data: SEGMENTS.map((s) => data[s.key] || 0),
      backgroundColor: SEGMENTS.map((s) => s.color),
      borderWidth: 0,
      hoverOffset: 2,
    }],
  };

  const donutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { enabled: true } },
    cutout: '70%',
  };

  return (
    <div className="card flex flex-col gap-2">
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <h2 className="text-base font-semibold text-gray-800">My Attendance</h2>
        <a href="#" className="text-xs text-blue-500 font-medium hover:underline">View Stats</a>
      </div>

      {/* Body: legend LEFT, donut RIGHT */}
      <div className="flex items-center gap-3">
        {/* Legend — vertical list */}
        <div className="flex-1 space-y-2">
          {SEGMENTS.map((s) => (
            <div key={s.key} className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
              <span className="text-xs text-gray-700">
                <span className="font-semibold">{data[s.key]}</span>
                <span className="text-gray-400 ml-1">{s.label}</span>
              </span>
            </div>
          ))}
        </div>

        {/* Donut with center text */}
        <div className="relative w-24 h-24 shrink-0">
          <Doughnut data={donutData} options={donutOptions} />
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <p className="text-base font-bold text-gray-800 leading-tight">{data.total}</p>
            <p className="text-[10px] text-gray-400 leading-tight">/{data.out_of}</p>
          </div>
        </div>
      </div>

      {/* Better than row */}
      <div className="flex items-center gap-1.5 pt-2 border-t border-gray-100">
        <svg className="w-4 h-4 text-green-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
        <p className="text-xs text-gray-500">
          Better than <span className="font-semibold text-gray-700">{data.better_than}</span> employee
        </p>
      </div>
    </div>
  );
}
