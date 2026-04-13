import React, { useState, useEffect } from 'react';
import { fetchLeaveRequests } from '../api.js';

export default function LeaveRequests() {
  const [data, setData] = useState({ pending: [], history: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaveRequests()
      .then(setData)
      .catch(() =>
        setData({
          pending: [
            { id: 1, name: 'Ravi Kumar', type: 'CL', from: '15 Apr', to: '16 Apr', days: 2 },
            { id: 2, name: 'Sneha Joshi', type: 'SL', from: '18 Apr', to: '18 Apr', days: 1 },
          ],
          history: [
            { id: 3, name: 'Aarav Shah', type: 'PL', from: '01 Apr', to: '03 Apr', days: 3, status: 'approved' },
            { id: 4, name: 'Priya Nair', type: 'CL', from: '22 Mar', to: '22 Mar', days: 1, status: 'rejected' },
          ],
        })
      )
      .finally(() => setLoading(false));
  }, []);

  const statusBadge = (s) =>
    s === 'approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600';

  return (
    <div className="card">
      <h2 className="text-sm font-semibold text-gray-700 mb-3">Leave Requests</h2>
      {loading ? (
        <div className="h-32 animate-pulse bg-gray-100 rounded-lg" />
      ) : (
        <>
          {data.pending.length > 0 && (
            <>
              <p className="text-[10px] font-semibold text-gray-400 uppercase mb-2">Pending</p>
              <div className="space-y-2 mb-3">
                {data.pending.map((r) => (
                  <div key={r.id} className="flex items-center gap-3 p-2.5 rounded-lg bg-yellow-50">
                    <div className="w-7 h-7 rounded-full bg-yellow-200 flex items-center justify-center text-[10px] font-bold text-yellow-800">
                      {r.name.split(' ').map((w) => w[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-gray-700">{r.name}</p>
                      <p className="text-[10px] text-gray-400">{r.type} · {r.from} – {r.to} · {r.days}d</p>
                    </div>
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700">
                      pending
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}
          {data.history.length > 0 && (
            <>
              <p className="text-[10px] font-semibold text-gray-400 uppercase mb-2">History</p>
              <div className="space-y-2">
                {data.history.map((r) => (
                  <div key={r.id} className="flex items-center gap-3 p-2.5 rounded-lg bg-gray-50">
                    <div className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-600">
                      {r.name.split(' ').map((w) => w[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-gray-700">{r.name}</p>
                      <p className="text-[10px] text-gray-400">{r.type} · {r.from} – {r.to} · {r.days}d</p>
                    </div>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full capitalize ${statusBadge(r.status)}`}>
                      {r.status}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
