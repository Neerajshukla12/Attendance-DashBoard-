import React, { useState, useEffect } from 'react';
import { fetchMyLeaves } from '../api.js';
import ApplyLeaveModal from './ApplyLeaveModal.jsx';

const norm = (s) => (s || '').toLowerCase();

const fmtDate = (d) =>
  d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) : '—';

function StatusDot({ status }) {
  const ls = norm(status);
  if (ls === 'approved') {
    return (
      <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center shrink-0">
        <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
    );
  }
  if (ls === 'rejected') {
    return (
      <div className="w-6 h-6 rounded-full bg-red-400 flex items-center justify-center shrink-0">
        <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </div>
    );
  }
  // Pending — empty circle
  return (
    <div className="w-6 h-6 rounded-full border-2 border-yellow-400 bg-white shrink-0" />
  );
}

export default function MyLeaves() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchMyLeaves()
      .then(setLeaves)
      .catch(() =>
        setLeaves([
          { id: 1, leave_type: 'CL', from_date: '2024-09-29', to_date: '2024-09-30', status: 'Pending',  reason: 'Leaving for Dussehra' },
          { id: 2, leave_type: 'PL', from_date: '2024-09-05', to_date: '2024-09-05', status: 'Approved', reason: "Teacher's day speaking at high school" },
          { id: 3, leave_type: 'PL', from_date: '2024-09-04', to_date: '2024-09-04', status: 'Rejected', reason: "Travelling for teacher's day" },
          { id: 4, leave_type: 'CL', from_date: '2024-08-24', to_date: '2024-08-26', status: 'Approved', reason: 'Rakshabandhan Leave' },
          { id: 5, leave_type: 'PL', from_date: '2024-08-10', to_date: '2024-08-10', status: 'Approved', reason: 'Birthday!' },
        ])
      )
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="card flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-semibold text-gray-800">My Leaves</h2>
        <button
          onClick={() => setShowModal(true)}
          className="text-xs text-blue-500 font-medium hover:underline"
        >
          Apply for Leaves &rsaquo;
        </button>
      </div>

      {loading ? (
        <div className="h-32 animate-pulse bg-gray-100 rounded-lg" />
      ) : (
        <div className="relative overflow-y-auto scrollbar-hide max-h-72">
          {/* Vertical timeline line */}
          <div className="absolute left-3 top-3 bottom-3 w-px bg-gray-200" />

          <div className="space-y-0">
            {leaves.map((l, idx) => {
              const days = l.from_date && l.to_date
                ? Math.max(1, Math.ceil((new Date(l.to_date) - new Date(l.from_date)) / 86400000) + 1)
                : 1;
              const ls = norm(l.status);
              const textColor = ls === 'approved' ? 'text-green-600' : ls === 'rejected' ? 'text-red-500' : 'text-yellow-600';

              return (
                <div key={l.id} className="relative flex gap-4 pb-4 last:pb-0">
                  {/* Dot on timeline */}
                  <div className="flex flex-col items-center z-10 shrink-0 mt-0.5">
                    <StatusDot status={l.status} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0 pt-0.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold text-gray-700 leading-tight">
                          {l.leave_type} · {days} day{days > 1 ? 's' : ''}
                        </p>
                        <p className="text-[10px] text-gray-400 mt-0.5">
                          {fmtDate(l.from_date)} – {fmtDate(l.to_date)}
                        </p>
                        {l.reason && (
                          <p className="text-[10px] text-gray-500 mt-0.5 truncate max-w-[180px]">{l.reason}</p>
                        )}
                      </div>
                      <span className={`text-[10px] font-semibold capitalize shrink-0 ${textColor}`}>
                        {l.status}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {showModal && (
        <ApplyLeaveModal
          onClose={() => setShowModal(false)}
          onSuccess={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
