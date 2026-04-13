import React, { useState, useEffect } from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { fetchAttendanceStatus, markPresent } from '../api.js';

export default function TodayCard() {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [marking, setMarking] = useState(false);

  useEffect(() => {
    fetchAttendanceStatus()
      .then(setStatus)
      .catch(() => setStatus({ present: false, check_in: null, check_out: null, effective_time: null, status: 'Absent' }))
      .finally(() => setLoading(false));
  }, []);

  const handleMarkPresent = async () => {
    setMarking(true);
    try {
      const updated = await markPresent();
      setStatus(updated);
    } catch {
      // ignore
    }
    setMarking(false);
  };

  // effective_time is like "10:41" (hh:mm string) — convert to percentage of 9h day
  const parseHours = (t) => {
    if (!t) return 0;
    const [h, m] = t.split(':').map(Number);
    return h + (m || 0) / 60;
  };
  const hoursWorked = parseHours(status?.effective_time);
  const safeP = Math.min(Math.round((hoursWorked / 9) * 100), 100);

  if (loading) return <div className="card h-40 animate-pulse bg-gray-100" />;

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-gray-700">Today</h2>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${status?.present ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
          {status?.present ? 'Present' : 'Absent'}
        </span>
      </div>

      <div className="flex items-center gap-5">
        <div className="w-20 h-20 shrink-0">
          <CircularProgressbar
            value={safeP}
            text={`${safeP}%`}
            styles={buildStyles({
              textSize: '22px',
              pathColor: '#2563eb',
              textColor: '#1e40af',
              trailColor: '#e5e7eb',
            })}
          />
        </div>
        <div className="flex-1">
          <div className="grid grid-cols-2 gap-y-2 text-xs text-gray-500 mb-3">
            <div>
              <p className="text-gray-400">Check In</p>
              <p className="font-semibold text-gray-700">{status?.check_in || '—'}</p>
            </div>
            <div>
              <p className="text-gray-400">Check Out</p>
              <p className="font-semibold text-gray-700">{status?.check_out || '—'}</p>
            </div>
            <div>
              <p className="text-gray-400">Effective Time</p>
              <p className="font-semibold text-gray-700">{status?.effective_time || '—'}</p>
            </div>
            <div>
              <p className="text-gray-400">Status</p>
              <p className="font-semibold text-gray-700">{status?.status || 'Absent'}</p>
            </div>
          </div>
          {!status?.present && (
            <button
              onClick={handleMarkPresent}
              disabled={marking}
              className="w-full py-1.5 text-xs font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-60 transition"
            >
              {marking ? 'Marking…' : 'Mark Present'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
