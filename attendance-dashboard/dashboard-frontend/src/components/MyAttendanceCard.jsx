import React, { useState, useEffect } from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { fetchMyAttendance } from '../api.js';

export default function MyAttendanceCard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchMyAttendance()
      .then(setData)
      .catch(() =>
        setData({ on_time: 1031, work_from_home: 191, late_attendance: 212, absent: 66, total: 1434, out_of: 1500, better_than: '91.3%' })
      );
  }, []);

  if (!data) return <div className="card h-36 animate-pulse bg-gray-100" />;

  const pct = data.out_of > 0 ? Math.round((data.total / data.out_of) * 100) : 0;

  return (
    <div className="card">
      <h2 className="text-sm font-semibold text-gray-700 mb-3">My Attendance</h2>
      <div className="flex items-center gap-5">
        <div className="w-20 h-20 shrink-0">
          <CircularProgressbar
            value={pct}
            text={`${pct}%`}
            styles={buildStyles({
              textSize: '22px',
              pathColor: '#16a34a',
              textColor: '#15803d',
              trailColor: '#e5e7eb',
            })}
          />
        </div>
        <div className="flex-1 grid grid-cols-2 gap-y-2 text-xs">
          <div>
            <p className="text-gray-400">On Time</p>
            <p className="font-bold text-gray-800">{data.on_time}</p>
          </div>
          <div>
            <p className="text-gray-400">Absent</p>
            <p className="font-bold text-gray-800">{data.absent}</p>
          </div>
          <div>
            <p className="text-gray-400">WFH</p>
            <p className="font-bold text-gray-800">{data.work_from_home}</p>
          </div>
          <div>
            <p className="text-gray-400">Better Than</p>
            <p className="font-bold text-gray-800">{data.better_than}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
