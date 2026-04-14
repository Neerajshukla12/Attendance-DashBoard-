import React, { useState, useEffect } from 'react';
import { fetchWorkingHistory } from '../api.js';

const LEGEND = [
  { color: '#22c55e', label: 'meeting criteria' },
  { color: '#f59e0b', label: 'criteria unmet' },
  { color: '#ef4444', label: 'action needed' },
  { color: '#1f2937', label: 'absent' },
];

const FILTER_OPTS = ['Week', 'Month', 'All'];

function parseHours(t) {
  if (!t) return 0;
  const [h, m] = t.split(':').map(Number);
  return h + (m || 0) / 60;
}

function RingProgress({ effectiveTime, isToday }) {
  const hours = parseHours(effectiveTime);
  const TARGET = 9;
  const size = 40;
  const sw = 3.5;
  const r = (size - sw) / 2;
  const circ = 2 * Math.PI * r;
  const pctNum = Math.round((hours / TARGET) * 100);

  let ring;

  if (!hours && !isToday) {
    ring = (
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e5e7eb" strokeWidth={sw} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#1f2937" strokeWidth={sw}
          strokeDasharray={`${0.15 * circ} ${circ}`} strokeLinecap="round" />
      </svg>
    );
  } else if (hours >= TARGET) {
    const maxOT = 3;
    const otPct = Math.min((hours - TARGET) / maxOT, 1);
    ring = (
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e5e7eb" strokeWidth={sw} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#22c55e" strokeWidth={sw}
          strokeDasharray={`${circ} ${circ}`} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#f97316" strokeWidth={sw}
          strokeDasharray={`${otPct * circ} ${circ}`} strokeLinecap="round" />
      </svg>
    );
  } else {
    const pct = hours / TARGET;
    ring = (
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e5e7eb" strokeWidth={sw} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#fbbf24" strokeWidth={sw}
          strokeDasharray={`${pct * circ} ${circ}`} strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      {ring}
      <span className="absolute text-[8px] font-bold text-gray-700 leading-none">
        {pctNum}%
      </span>
    </div>
  );
}

function fmtDate(dateVal) {
  if (!dateVal) return '—';
  const d = new Date(dateVal);
  const today = new Date();
  if (d.toDateString() === today.toDateString()) return 'Today';
  return `${d.getDate()}/${d.getMonth() + 1}/${String(d.getFullYear()).slice(2)}`;
}

function SortIcon({ col, sortCol, sortDir }) {
  if (sortCol !== col) return <span className="ml-1 text-gray-300 text-[10px]">⇅</span>;
  return <span className="ml-1 text-blue-500 text-[10px]">{sortDir === 'asc' ? '↑' : '↓'}</span>;
}

function parseTime12h(t) {
  if (!t) return -1;
  const [time, period] = t.split(' ');
  let [h, m] = time.split(':').map(Number);
  if (period === 'PM' && h !== 12) h += 12;
  if (period === 'AM' && h === 12) h = 0;
  return h * 60 + (m || 0);
}

// Compute live effective time string from arrival (12h "HH:MM AM") to now
function liveEffectiveTime(arrival) {
  if (!arrival) return null;
  const mins = parseTime12h(arrival);
  if (mins < 0) return null;
  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  const diff = Math.max(0, nowMins - mins);
  return `${Math.floor(diff / 60)}:${String(diff % 60).padStart(2, '0')}`;
}

export default function WorkingHistory() {
  const [filter, setFilter] = useState('Week');
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDropdown, setShowDropdown] = useState(false);
  const [sortCol, setSortCol] = useState(null);
  const [sortDir, setSortDir] = useState('asc');
  const [, setTick] = useState(0); // triggers re-render every minute for live time

  useEffect(() => {
    const t = setInterval(() => setTick(n => n + 1), 60000);
    return () => clearInterval(t);
  }, []);

  const handleSort = (col) => {
    if (sortCol === col) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortCol(col); setSortDir('asc'); }
  };

  useEffect(() => {
    setLoading(true);
    fetchWorkingHistory(filter.toLowerCase())
      .then((data) => setRows(data))
      .catch(() =>
        setRows([
          { date: new Date().toISOString(),                       arrival: '11:11 AM', departure: null,       effective_time: '7:49' },
          { date: new Date(Date.now() - 86400000).toISOString(),  arrival: '11:12 AM', departure: '9:53 PM',  effective_time: '10:41' },
          { date: new Date(Date.now() - 172800000).toISOString(), arrival: '11:13 AM', departure: '6:01 PM',  effective_time: '6:48' },
          { date: new Date(Date.now() - 259200000).toISOString(), arrival: '10:05 AM', departure: '7:15 PM',  effective_time: '9:10' },
          { date: new Date(Date.now() - 345600000).toISOString(), arrival: '9:58 AM',  departure: '7:20 PM',  effective_time: '9:22' },
          { date: new Date(Date.now() - 604800000).toISOString(), arrival: '11:00 AM', departure: '6:30 PM',  effective_time: '7:30' },
          { date: new Date(Date.now() - 691200000).toISOString(), arrival: '10:30 AM', departure: '7:00 PM',  effective_time: '8:30' },
        ])
      )
      .finally(() => setLoading(false));
  }, [filter]);

  const sortedRows = [...rows].sort((a, b) => {
    if (!sortCol) return 0;
    let va, vb;
    if (sortCol === 'date') {
      va = new Date(a.date || 0).getTime(); vb = new Date(b.date || 0).getTime();
    } else if (sortCol === 'arrival') {
      va = parseTime12h(a.arrival); vb = parseTime12h(b.arrival);
    } else if (sortCol === 'departure') {
      va = parseTime12h(a.departure); vb = parseTime12h(b.departure);
    } else if (sortCol === 'effective') {
      va = parseHours(a.effective_time); vb = parseHours(b.effective_time);
    } else return 0;
    return sortDir === 'asc' ? va - vb : vb - va;
  });

  const thClass = 'text-left text-xs font-medium text-gray-500 pb-2 cursor-pointer select-none whitespace-nowrap';

  return (
    <div className="card flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-2">
        <h2 className="text-base font-semibold text-gray-800">Working History</h2>
        {/* Show All dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown((v) => !v)}
            className="flex items-center gap-2 text-xs font-medium text-gray-600 bg-white border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-50 transition"
          >
            {`Show ${filter}`}
            <span className="text-gray-400">▾</span>
          </button>
          {showDropdown && (
            <div className="absolute right-0 top-full mt-1 bg-white border border-gray-100 rounded-lg shadow-md z-20 min-w-[90px]">
              {FILTER_OPTS.map((f) => (
                <button
                  key={f}
                  onClick={() => { setFilter(f); setShowDropdown(false); }}
                  className={`block w-full text-left px-3 py-1.5 text-xs hover:bg-gray-50 ${filter === f ? 'font-semibold text-blue-600' : 'text-gray-600'}`}
                >
                  {f}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-3">
        {LEGEND.map((l) => (
          <span key={l.label} className="flex items-center gap-1.5 text-xs text-gray-500">
            <span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: l.color }} />
            {l.label}
          </span>
        ))}
      </div>

      {loading ? (
        <div className="h-32 animate-pulse bg-gray-100 rounded-lg" />
      ) : (
        <div className="overflow-y-auto scrollbar-hide max-h-72">
          <table className="w-full text-xs">
            <thead className="sticky top-0 bg-white z-10">
              <tr className="border-b border-gray-100">
                <th className={`${thClass} w-16`} onClick={() => handleSort('date')}>Date <SortIcon col="date" sortCol={sortCol} sortDir={sortDir} /></th>
                <th className={`${thClass} px-3`} onClick={() => handleSort('arrival')}>Arrival <SortIcon col="arrival" sortCol={sortCol} sortDir={sortDir} /></th>
                <th className={`${thClass} px-3`} onClick={() => handleSort('departure')}>Departure <SortIcon col="departure" sortCol={sortCol} sortDir={sortDir} /></th>
                <th className={`${thClass} px-3`} onClick={() => handleSort('effective')}>Effective Time <SortIcon col="effective" sortCol={sortCol} sortDir={sortDir} /></th>
                <th className="w-12" />
              </tr>
            </thead>
            <tbody>
              {sortedRows.map((r, i) => {
                const dateObj = r.date ? new Date(r.date) : null;
                const dayNum = dateObj ? dateObj.getDate() : '—';
                const dateLabel = fmtDate(r.date);
                const isToday = dateLabel === 'Today';
                // Live effective time for today's still-in-office row
                const displayEffective = (isToday && !r.departure)
                  ? liveEffectiveTime(r.arrival)
                  : r.effective_time;
                const hours = parseHours(displayEffective);

                return (
                  <tr key={i} className="border-b border-gray-50 last:border-0">
                    {/* Day badge + date */}
                    <td className="py-4 pr-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-semibold text-gray-500 shrink-0">
                          {dayNum}
                        </div>
                        <span className="font-medium text-gray-700">{dateLabel}</span>
                      </div>
                    </td>

                    {/* Arrival */}
                    <td className="py-4 px-3 text-gray-600">{r.arrival || '—'}</td>

                    {/* Departure */}
                    <td className="py-4 px-3">
                      {isToday && !r.departure ? (
                        <span className="text-gray-400 italic text-xs">-Still in office-</span>
                      ) : (
                        <span className="text-gray-600">{r.departure || '—'}</span>
                      )}
                    </td>

                    {/* Effective Time */}
                    <td className="py-4 px-3">
                      <div>
                        <span className="font-semibold text-gray-800">{displayEffective || '—'}</span>
                        <span className="text-gray-400 ml-1">/ 9 hours</span>
                      </div>
                    </td>

                    {/* Ring progress */}
                    <td className="py-4 pl-2">
                      <RingProgress effectiveTime={displayEffective} isToday={isToday} />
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
