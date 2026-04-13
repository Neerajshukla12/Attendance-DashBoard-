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
        setData({ present: 18, absent: 3, leave: 1, total: 22, pct: 82 })
      );
  }, []);

  if (!data) return <div className="card h-36 animate-pulse bg-gray-100" />;

  return (
    <div className="card">
      <h2 className="text-sm font-semibold text-gray-700 mb-3">My Attendance</h2>
      <div className="flex items-center gap-5">
        <div className="w-20 h-20 shrink-0">
          <CircularProgressbar
            value={data.pct}
            text={`${data.pct}%`}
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
            <p className="text-gray-400">Present</p>
            <p className="font-bold text-gray-800">{data.present}</p>
          </div>
          <div>
            <p className="text-gray-400">Absent</p>
            <p className="font-bold text-gray-800">{data.absent}</p>
          </div>
          <div>
            <p className="text-gray-400">On Leave</p>
            <p className="font-bold text-gray-800">{data.leave}</p>
          </div>
          <div>
            <p className="text-gray-400">Total Days</p>
            <p className="font-bold text-gray-800">{data.total}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
