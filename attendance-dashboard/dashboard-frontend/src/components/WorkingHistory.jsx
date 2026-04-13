import React, { useState, useEffect } from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { fetchWorkingHistory } from '../api.js';

const FILTERS = ['week', 'month', 'all'];

export default function WorkingHistory() {
  const [filter, setFilter] = useState('week');
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchWorkingHistory(filter)
      .then(setRows)
      .catch(() =>
        setRows([
          { date: '10 Apr 2025', check_in: '09:05 AM', check_out: '06:10 PM', hours: 8.5, pct: 94 },
          { date: '09 Apr 2025', check_in: '09:20 AM', check_out: '06:30 PM', hours: 8.2, pct: 91 },
          { date: '08 Apr 2025', check_in: '09:00 AM', check_out: '06:00 PM', hours: 9.0, pct: 100 },
          { date: '07 Apr 2025', check_in: '—', check_out: '—', hours: 0, pct: 0 },
          { date: '06 Apr 2025', check_in: '09:10 AM', check_out: '05:55 PM', hours: 7.8, pct: 87 },
        ])
      )
      .finally(() => setLoading(false));
  }, [filter]);

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-gray-700">Working History</h2>
        <div className="flex gap-1">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-[10px] px-2.5 py-1 rounded-lg capitalize font-medium transition ${
                filter === f ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      {loading ? (
        <div className="h-32 animate-pulse bg-gray-100 rounded-lg" />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-gray-400 border-b border-gray-100">
                <th className="text-left pb-2 font-medium">Date</th>
                <th className="text-left pb-2 font-medium">Check In</th>
                <th className="text-left pb-2 font-medium">Check Out</th>
                <th className="text-left pb-2 font-medium">Hours</th>
                <th className="text-left pb-2 font-medium">Progress</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="border-b border-gray-50 last:border-0">
                  <td className="py-2 text-gray-600 font-medium">{r.date}</td>
                  <td className="py-2 text-gray-500">{r.check_in}</td>
                  <td className="py-2 text-gray-500">{r.check_out}</td>
                  <td className="py-2 text-gray-700 font-semibold">{r.hours}h</td>
                  <td className="py-2">
                    <div className="w-8 h-8">
                      <CircularProgressbar
                        value={r.pct}
                        text={`${r.pct}%`}
                        styles={buildStyles({
                          textSize: '28px',
                          pathColor: r.pct >= 90 ? '#16a34a' : r.pct >= 60 ? '#2563eb' : '#dc2626',
                          textColor: '#374151',
                          trailColor: '#e5e7eb',
                        })}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
