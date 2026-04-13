import React, { useState, useEffect } from 'react';
import { fetchTeam } from '../api.js';

// Legend config
const LEGEND = [
  { key: 'present', label: 'in office',      color: '#4f46e5' },
  { key: 'wfh',     label: 'work from home', color: '#f59e0b' },
  { key: 'leave',   label: 'on leave',       color: '#ef4444' },
  { key: 'absent',  label: 'absent',         color: '#1f2937' },
  { key: 'holiday', label: 'holiday',        color: '#9ca3af' },
];

const STATUS_COLOR = {
  present: '#4f46e5',
  wfh:     '#f59e0b',
  leave:   '#ef4444',
  absent:  '#1f2937',
  holiday: '#9ca3af',
  weekend: '#9ca3af',
};

const AVATAR_BG = [
  '#6366f1','#10b981','#f59e0b','#ef4444','#8b5cf6','#06b6d4','#f97316',
];

function getInitials(name) {
  return (name || '').split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2);
}

function SortIcon({ col, sortCol, sortDir }) {
  if (sortCol !== col) return <span className="ml-1 text-gray-300 text-[10px]">⇅</span>;
  return <span className="ml-1 text-blue-500 text-[10px]">{sortDir === 'asc' ? '↑' : '↓'}</span>;
}

function StatusCell({ status, time }) {
  const s = (status || '').toLowerCase();
  const color = STATUS_COLOR[s] || STATUS_COLOR.absent;
  let label;
  if (s === 'leave')   label = 'leave';
  else if (s === 'absent') label = '-';
  else if (s === 'weekend' || s === 'holiday') label = 'Weekend';
  else label = time || '-';

  return (
    <div className="flex items-center gap-1.5 whitespace-nowrap">
      <span className="inline-block w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: color }} />
      <span className="text-xs text-gray-600">{label}</span>
    </div>
  );
}

function makeFallback() {
  const members = [
    { id: 1, name: 'Shashank Shukla', role: 'Assistant React Developer' },
    { id: 2, name: 'Divyansh',         role: 'Senior React Developer' },
    { id: 3, name: 'Neha',             role: 'Assistant Backend Developer' },
    { id: 4, name: 'Harsh Bhardwaj',   role: 'Senior Backend Developer' },
    { id: 5, name: 'Gaurang Binani',   role: 'Dev-Ops' },
  ];
  const patterns = [
    ['leave', '', 'present', '10:44 AM', 'present', '10:44 AM', 'weekend', ''],
    ['present', '11:56 AM', 'present', '12:45 AM', 'present', '10:44 AM', 'weekend', ''],
    ['absent', '', 'present', '12:45 AM', 'present', '10:44 AM', 'weekend', ''],
    ['wfh', '11:56 AM', 'wfh', '12:45 AM', 'wfh', '10:44 AM', 'weekend', ''],
    ['present', '11:56 AM', 'present', '12:45 AM', 'present', '10:44 AM', 'weekend', ''],
  ];
  return members.map((m, i) => {
    const p = patterns[i];
    const dates = Array.from({ length: 4 }, (_, j) => {
      const d = new Date();
      d.setDate(d.getDate() - (3 - j));
      return d.toISOString().split('T')[0];
    });
    const history = dates.map((date, j) => ({
      date,
      status: p[j * 2],
      arrival: p[j * 2 + 1],
    }));
    return { ...m, today_status: p[6], today_time: p[7], history };
  });
}

export default function TeamTable() {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortCol, setSortCol] = useState(null);
  const [sortDir, setSortDir] = useState('asc');

  useEffect(() => {
    fetchTeam()
      .then(setTeam)
      .catch(() => setTeam(makeFallback()))
      .finally(() => setLoading(false));
  }, []);

  const now = new Date();
  // Past 3 days column labels: "DD/M"
  const pastDates = [3, 2, 1].map((d) => {
    const dt = new Date(now);
    dt.setDate(dt.getDate() - d);
    return {
      label: `${dt.getDate()}/${dt.getMonth() + 1}`,
      iso: dt.toISOString().split('T')[0],
    };
  });

  const handleSort = (col) => {
    if (sortCol === col) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortCol(col); setSortDir('asc'); }
  };

  const sorted = [...team].sort((a, b) => {
    if (!sortCol) return 0;
    let va, vb;
    if (sortCol === 'name') {
      va = a.name || ''; vb = b.name || '';
    } else if (sortCol === 'today') {
      va = a.today_status || ''; vb = b.today_status || '';
    } else if (sortCol.startsWith('date_')) {
      const idx = parseInt(sortCol.split('_')[1], 10);
      va = a.history?.[idx]?.status || ''; vb = b.history?.[idx]?.status || '';
    } else {
      return 0;
    }
    return sortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
  });

  const thClass = 'text-left text-xs font-medium text-gray-500 pb-2 cursor-pointer select-none';

  return (
    <div className="card flex flex-col">
      <h2 className="text-base font-semibold text-gray-800 mb-2">My Team</h2>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-3">
        {LEGEND.map((l) => (
          <span key={l.key} className="flex items-center gap-1.5 text-xs text-gray-500">
            <span className="inline-block w-2 h-2 rounded-full" style={{ backgroundColor: l.color }} />
            {l.label}
          </span>
        ))}
      </div>

      {loading ? (
        <div className="h-32 animate-pulse bg-gray-100 rounded-lg" />
      ) : (
        <div className="overflow-auto scrollbar-hide max-h-72">
          <table className="w-full text-xs">
            <thead className="sticky top-0 bg-white z-10">
              <tr className="border-b border-gray-100">
                <th className={`${thClass} pl-1 pr-4`} onClick={() => handleSort('name')}>
                  Members <SortIcon col="name" sortCol={sortCol} sortDir={sortDir} />
                </th>
                <th className={`${thClass} px-2`} onClick={() => handleSort('today')}>
                  Today <SortIcon col="today" sortCol={sortCol} sortDir={sortDir} />
                </th>
                {pastDates.map((d, i) => (
                  <th key={d.iso} className={`${thClass} px-2`} onClick={() => handleSort(`date_${i}`)}>
                    {d.label} <SortIcon col={`date_${i}`} sortCol={sortCol} sortDir={sortDir} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sorted.map((m, idx) => {
                const bg = AVATAR_BG[idx % AVATAR_BG.length];
                return (
                  <tr key={m.id} className="border-b border-gray-50 last:border-0">
                    {/* Member */}
                    <td className="py-3 pr-4 pl-1">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold text-white shrink-0"
                          style={{ backgroundColor: bg }}
                        >
                          {getInitials(m.name)}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800 leading-tight">{m.name}</p>
                          <p className="text-[10px] text-gray-400 leading-tight">{m.role}</p>
                        </div>
                      </div>
                    </td>

                    {/* Today */}
                    <td className="py-3 px-2">
                      <StatusCell status={m.today_status} time={m.today_time} />
                    </td>

                    {/* Past 3 days */}
                    {(m.history || []).slice(0, 3).map((h) => (
                      <td key={h.date} className="py-3 px-2">
                        <StatusCell status={h.status} time={h.arrival} />
                      </td>
                    ))}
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
