import React, { useState, useEffect } from 'react';
import { fetchMyLeaves } from '../api.js';

const statusIcon = (s) => {
  if (s === 'approved') return <span className="text-green-500 font-bold text-base">✓</span>;
  if (s === 'rejected') return <span className="text-red-500 font-bold text-base">✗</span>;
  return <span className="text-yellow-500 font-bold text-base">⏳</span>;
};

const statusBadge = (s) => {
  if (s === 'approved') return 'bg-green-100 text-green-700';
  if (s === 'rejected') return 'bg-red-100 text-red-600';
  return 'bg-yellow-100 text-yellow-700';
};

export default function MyLeaves() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyLeaves()
      .then(setLeaves)
      .catch(() =>
        setLeaves([
          { id: 1, type: 'Casual Leave', from: '10 Apr', to: '11 Apr', days: 2, status: 'approved', reason: 'Personal work' },
          { id: 2, type: 'Sick Leave', from: '05 Mar', to: '05 Mar', days: 1, status: 'approved', reason: 'Not feeling well' },
          { id: 3, type: 'Privilege Leave', from: '20 Mar', to: '22 Mar', days: 3, status: 'rejected', reason: 'Vacation' },
          { id: 4, type: 'Casual Leave', from: '28 Apr', to: '29 Apr', days: 2, status: 'pending', reason: 'Family function' },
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
          {leaves.map((l) => (
            <div key={l.id} className="flex items-center gap-3 p-2.5 rounded-lg bg-gray-50 hover:bg-gray-100 transition">
              <div className="w-7 h-7 flex items-center justify-center">{statusIcon(l.status)}</div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-gray-700 truncate">{l.type}</p>
                <p className="text-[10px] text-gray-400">{l.from} – {l.to} · {l.days} day{l.days > 1 ? 's' : ''}</p>
              </div>
              <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full capitalize ${statusBadge(l.status)}`}>
                {l.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
