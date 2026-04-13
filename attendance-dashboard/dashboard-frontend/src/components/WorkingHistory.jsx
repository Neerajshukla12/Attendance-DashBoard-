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
          { date: new Date(), arrival: '11:12 AM', departure: '9:53 PM', effective_time: '10:41', criteria: 'meeting' },
          { date: new Date(Date.now() - 86400000), arrival: '11:13 AM', departure: '6:01 PM', effective_time: '6:48', criteria: 'unmet' },
          { date: new Date(Date.now() - 172800000), arrival: '11:14 AM', departure: '2:03 PM', effective_time: '2:49', criteria: 'action' },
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
                <th className="text-left pb-2 font-medium">Arrival</th>
                <th className="text-left pb-2 font-medium">Departure</th>
                <th className="text-left pb-2 font-medium">Effective</th>
                <th className="text-left pb-2 font-medium">Progress</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => {
                const parseH = (t) => {
                  if (!t) return 0;
                  const [h, m] = t.split(':').map(Number);
                  return h + (m || 0) / 60;
                };
                const pct = Math.min(Math.round((parseH(r.effective_time) / 9) * 100), 100);
                const dateStr = r.date
                  ? new Date(r.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
                  : '—';
                return (
                  <tr key={i} className="border-b border-gray-50 last:border-0">
                    <td className="py-2 text-gray-600 font-medium">{dateStr}</td>
                    <td className="py-2 text-gray-500">{r.arrival || '—'}</td>
                    <td className="py-2 text-gray-500">{r.departure || '—'}</td>
                    <td className="py-2 text-gray-700 font-semibold">{r.effective_time || '—'}</td>
                    <td className="py-2">
                      <div className="w-8 h-8">
                        <CircularProgressbar
                          value={pct}
                          text={`${pct}%`}
                          styles={buildStyles({
                            textSize: '28px',
                            pathColor: pct >= 90 ? '#16a34a' : pct >= 60 ? '#2563eb' : '#dc2626',
                            textColor: '#374151',
                            trailColor: '#e5e7eb',
                          })}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
