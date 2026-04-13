import React, { useState, useEffect } from 'react';
import { fetchLeaveRequests } from '../api.js';

const AVATAR_COLORS = [
  'bg-blue-500', 'bg-green-500', 'bg-purple-500',
  'bg-orange-400', 'bg-pink-500', 'bg-teal-500', 'bg-red-400',
];

function getInitials(name) {
  return (name || '').split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2);
}

const norm = (s) => (s || '').toLowerCase();

const fmtDate = (d) =>
  d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) : '—';

function AvatarCircle({ name, idx }) {
  return (
    <div className={`w-8 h-8 rounded-full ${AVATAR_COLORS[idx % AVATAR_COLORS.length]} flex items-center justify-center text-[10px] font-bold text-white shrink-0`}>
      {getInitials(name)}
    </div>
  );
}

export default function LeaveRequests() {
  const [data, setData] = useState({ pending: [], history: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaveRequests()
      .then((res) => {
        // Normalize field names from DB vs fallback
        const normalize = (arr) =>
          arr.map((r) => ({
            ...r,
            from: r.from || (r.from_date ? fmtDate(r.from_date) : '—'),
            to:   r.to   || (r.to_date   ? fmtDate(r.to_date)   : '—'),
            type: r.type || r.leave_type || '—',
          }));
        setData({ pending: normalize(res.pending || []), history: normalize(res.history || []) });
      })
      .catch(() =>
        setData({
          pending: [
            { id: 1, name: 'Divyansh',       role: 'Senior React Dev', type: 'PL', from: '10 Aug', to: '10 Aug', days: 1 },
            { id: 2, name: 'Shashank Shukla',role: 'Asst React Dev',   type: 'CL', from: '26 Aug', to: '29 Aug', days: 3 },
          ],
          history: [
            { id: 3, name: 'Nehal Garg',     role: 'UX Designer',      type: 'PL', from: '20 Jul', to: '22 Jul', days: 3, status: 'Approved' },
            { id: 4, name: 'Supreme Commander', role: 'Senior React Dev', type: 'PL', from: '24 Aug', to: '05 Sep', days: 12, status: 'Rejected' },
          ],
        })
      )
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="card flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-semibold text-gray-800">Leave Requests</h2>
        <a href="#" className="text-xs text-blue-500 font-medium hover:underline">View All &rsaquo;</a>
      </div>

      {loading ? (
        <div className="h-32 animate-pulse bg-gray-100 rounded-lg" />
      ) : (
        <div className="flex flex-col gap-2">
          {/* Pending Leaves — fixed label, scrollable items */}
          {data.pending.length > 0 && (
            <div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wide pb-1.5">Pending Leaves</div>
              <div className="overflow-y-auto scrollbar-hide max-h-32 space-y-2">
                {data.pending.map((r, idx) => (
                  <div key={r.id} className="flex items-center gap-3 p-2.5 rounded-xl bg-orange-50 border border-orange-100">
                    <AvatarCircle name={r.name} idx={idx} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-gray-700 truncate">{r.name}</p>
                      <p className="text-[10px] text-gray-400 truncate">{r.role || r.leave_type}</p>
                      <p className="text-[10px] text-gray-500 mt-0.5">
                        {r.type} · {r.from} – {r.to} · <span className="font-semibold">{r.days}d</span>
                      </p>
                    </div>
                    <a href="#" className="text-[10px] text-blue-500 font-medium hover:underline shrink-0">View</a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Leave History — fixed label, scrollable items */}
          {data.history.length > 0 && (
            <div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wide pb-1.5">Leave History</div>
              <div className="overflow-y-auto scrollbar-hide max-h-32 space-y-2">
                {data.history.map((r, idx) => {
                  const ls = norm(r.status);
                  const statusColor = ls === 'approved' ? 'text-green-600 bg-green-50 border-green-100'
                                    : ls === 'rejected' ? 'text-red-500 bg-red-50 border-red-100'
                                    : 'text-gray-500 bg-gray-50 border-gray-100';
                  return (
                    <div key={r.id} className={`flex items-center gap-3 p-2.5 rounded-xl border ${statusColor}`}>
                      <AvatarCircle name={r.name} idx={idx + data.pending.length} />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-700 truncate">{r.name}</p>
                        <p className="text-[10px] text-gray-400 truncate">{r.role || r.leave_type}</p>
                        <p className="text-[10px] text-gray-500 mt-0.5">
                          {r.type} · {r.from} – {r.to} · <span className="font-semibold">{r.days}d</span>
                        </p>
                      </div>
                      <span className={`text-[10px] font-semibold capitalize shrink-0 ${ls === 'approved' ? 'text-green-600' : 'text-red-500'}`}>
                        {r.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
