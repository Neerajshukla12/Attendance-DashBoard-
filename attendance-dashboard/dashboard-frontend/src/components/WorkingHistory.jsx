import React, { useState, useEffect } from 'react';
import { fetchWorkingHistory } from '../api.js';

const FILTERS = ['week', 'month', 'all'];

const CRITERIA = [
  { label: 'Meeting criteria',     color: 'bg-green-500' },
  { label: 'Criteria unmet',       color: 'bg-red-400' },
  { label: 'Action required',      color: 'bg-yellow-400' },
];

function getCriteria(effectiveTime) {
  if (!effectiveTime) return 'unmet';
  const [h, m] = (effectiveTime || '0:0').split(':').map(Number);
  const hrs = h + (m || 0) / 60;
  if (hrs >= 9) return 'meeting';
  if (hrs >= 6) return 'action';
  return 'unmet';
}

const CRITERIA_COLORS = {
  meeting: 'bg-green-500',
  action:  'bg-yellow-400',
  unmet:   'bg-red-400',
};

export default function WorkingHistory() {
  const [filter, setFilter] = useState('week');
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    setLoading(true);
    setShowAll(false);
    fetchWorkingHistory(filter)
      .then(setRows)
      .catch(() =>
        setRows([
          { date: new Date().toISOString(),                                arrival: '11:12 AM', departure: '9:53 PM', effective_time: '10:41' },
          { date: new Date(Date.now() - 86400000).toISOString(),           arrival: '11:13 AM', departure: '6:01 PM', effective_time: '6:48' },
          { date: new Date(Date.now() - 172800000).toISOString(),          arrival: '11:14 AM', departure: '2:03 PM', effective_time: '2:49' },
          { date: new Date(Date.now() - 259200000).toISOString(),          arrival: '10:05 AM', departure: '7:15 PM', effective_time: '9:10' },
          { date: new Date(Date.now() - 345600000).toISOString(),          arrival: '9:58 AM',  departure: '7:20 PM', effective_time: '9:22' },
          { date: new Date(Date.now() - 604800000).toISOString(),          arrival: '11:00 AM', departure: '6:30 PM', effective_time: '7:30' },
          { date: new Date(Date.now() - 691200000).toISOString(),          arrival: '10:30 AM', departure: '7:00 PM', effective_time: '8:30' },
        ])
      )
      .finally(() => setLoading(false));
  }, [filter]);

  const displayRows = showAll ? rows : rows.slice(0, 5);

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-semibold text-gray-800">Working History</h2>
        <div className="flex items-center gap-2">
          {/* Criteria legend */}
          <div className="hidden sm:flex items-center gap-3 mr-2">
            {CRITERIA.map((c) => (
              <span key={c.label} className="flex items-center gap-1 text-[10px] text-gray-500">
                <span className={`w-2 h-2 rounded-full ${c.color}`} />
                {c.label}
              </span>
            ))}
          </div>
          {/* Filter tabs */}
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
      </div>

      {loading ? (
        <div className="h-32 animate-pulse bg-gray-100 rounded-lg" />
      ) : (
        <>
          <div className="overflow-auto scrollbar-hide max-h-64">
            <table className="w-full text-xs">
              <thead className="sticky top-0 bg-white z-10">
                <tr className="text-gray-400 border-b border-gray-100">
                  <th className="text-left pb-2 font-medium w-10">#</th>
                  <th className="text-left pb-2 font-medium">Date</th>
                  <th className="text-left pb-2 font-medium">Arrival</th>
                  <th className="text-left pb-2 font-medium">Departure</th>
                  <th className="text-left pb-2 font-medium">Effective Time</th>
                  <th className="text-left pb-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {displayRows.map((r, i) => {
                  const dateObj = r.date ? new Date(r.date) : null;
                  const dayNum = dateObj ? dateObj.getDate() : '—';
                  const dateStr = dateObj
                    ? dateObj.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
                    : '—';
                  const criteria = getCriteria(r.effective_time);
                  return (
                    <tr key={i} className="border-b border-gray-50 last:border-0">
                      <td className="py-2.5">
                        <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-xs font-semibold text-gray-500">
                          {dayNum}
                        </div>
                      </td>
                      <td className="py-2.5 text-gray-600 font-medium pr-4">{dateStr}</td>
                      <td className="py-2.5 text-gray-500 pr-4">{r.arrival || '—'}</td>
                      <td className="py-2.5 text-gray-500 pr-4">{r.departure || '—'}</td>
                      <td className="py-2.5 text-gray-700 font-semibold pr-4">{r.effective_time || '—'}</td>
                      <td className="py-2.5">
                        <span className={`inline-block w-2.5 h-2.5 rounded-full ${CRITERIA_COLORS[criteria]}`} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {rows.length > 5 && (
            <button
              onClick={() => setShowAll((v) => !v)}
              className="mt-3 text-xs text-blue-500 font-medium hover:underline w-full text-center"
            >
              {showAll ? 'Show Less' : `Show All (${rows.length})`}
            </button>
          )}
        </>
      )}
    </div>
  );
}
