import React, { useState, useEffect } from 'react';
import { fetchMyLeaves } from '../api.js';

const norm = (s) => (s || '').toLowerCase();

const statusIcon = (s) => {
  const ls = norm(s);
  if (ls === 'approved') return <span className="text-green-500 font-bold text-base">✓</span>;
  if (ls === 'rejected') return <span className="text-red-500 font-bold text-base">✗</span>;
  return <span className="text-yellow-500 font-bold text-base">⏳</span>;
};

const statusBadge = (s) => {
  const ls = norm(s);
  if (ls === 'approved') return 'bg-green-100 text-green-700';
  if (ls === 'rejected') return 'bg-red-100 text-red-600';
  return 'bg-yellow-100 text-yellow-700';
};

const fmtDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) : '—';

export default function MyLeaves() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyLeaves()
      .then(setLeaves)
      .catch(() =>
        setLeaves([
          { id: 1, leave_type: 'CL', from_date: '2024-09-29', to_date: '2024-09-30', status: 'Pending', reason: 'Leaving for Dussehra' },
          { id: 2, leave_type: 'PL', from_date: '2024-09-05', to_date: '2024-09-05', status: 'Approved', reason: "Teacher's day" },
          { id: 3, leave_type: 'PL', from_date: '2024-09-04', to_date: '2024-09-04', status: 'Rejected', reason: 'Travelling' },
          { id: 4, leave_type: 'CL', from_date: '2024-08-24', to_date: '2024-08-26', status: 'Approved', reason: 'Rakshabandhan' },
        ])
      )
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="card">
      <h2 className="text-sm font-semibold text-gray-700 mb-3">My Leaves</h2>
      {loading ? (
        <div className="h-32 animate-pulse bg-gray-100 rounded-lg" />
      ) : (
        <div className="space-y-2">
          {leaves.map((l) => {
            const days = l.from_date && l.to_date
              ? Math.max(1, Math.ceil((new Date(l.to_date) - new Date(l.from_date)) / 86400000) + 1)
              : 1;
            return (
              <div key={l.id} className="flex items-center gap-3 p-2.5 rounded-lg bg-gray-50 hover:bg-gray-100 transition">
                <div className="w-7 h-7 flex items-center justify-center">{statusIcon(l.status)}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-gray-700 truncate">{l.leave_type}</p>
                  <p className="text-[10px] text-gray-400">{fmtDate(l.from_date)} – {fmtDate(l.to_date)} · {days} day{days > 1 ? 's' : ''}</p>
                </div>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full capitalize ${statusBadge(l.status)}`}>
                  {norm(l.status)}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
