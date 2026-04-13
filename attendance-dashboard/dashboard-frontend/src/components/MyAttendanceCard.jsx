import React, { useState, useEffect } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { fetchMyAttendance } from '../api.js';

ChartJS.register(ArcElement, Tooltip);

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

  const segments = [
    { label: 'On Time',      value: data.on_time,         color: '#16a34a' },
    { label: 'WFH',          value: data.work_from_home,  color: '#f59e0b' },
    { label: 'Late',         value: data.late_attendance, color: '#ef4444' },
    { label: 'Absent',       value: data.absent,          color: '#1e293b' },
  ];

  const donutData = {
    datasets: [{
      data: segments.map((s) => s.value),
      backgroundColor: segments.map((s) => s.color),
      borderWidth: 0,
      hoverOffset: 2,
    }],
  };

  const donutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { enabled: true } },
    cutout: '72%',
  };

  return (
    <div className="card flex flex-col gap-2">
      <div className="flex items-center justify-between mb-1">
        <h2 className="text-base font-semibold text-gray-800">My Attendance</h2>
        <a href="#" className="text-xs text-blue-500 font-medium hover:underline">View Stats</a>
      </div>

      <div className="flex items-center gap-4">
        {/* Donut chart with center text */}
        <div className="relative w-28 h-28 shrink-0">
          <Doughnut data={donutData} options={donutOptions} />
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <p className="text-sm font-bold text-gray-800 leading-tight">{data.total}</p>
            <div className="w-8 h-px bg-gray-300 my-0.5" />
            <p className="text-xs text-gray-400 leading-tight">{data.out_of}</p>
          </div>
        </div>

        {/* Legend grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 flex-1">
          {segments.map((s) => (
            <div key={s.label} className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
              <div>
                <p className="text-[10px] text-gray-400 leading-none">{s.label}</p>
                <p className="text-xs font-bold text-gray-700">{s.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Better than row */}
      <div className="flex items-center gap-1.5 mt-1 pt-2 border-t border-gray-100">
        <svg className="w-4 h-4 text-green-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
        <p className="text-xs text-gray-500">
          Better than <span className="font-semibold text-gray-700">{data.better_than}</span> of employees
        </p>
      </div>
    </div>
  );
}
