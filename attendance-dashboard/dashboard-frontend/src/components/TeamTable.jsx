import React, { useState, useEffect } from 'react';
import { fetchTeam } from '../api.js';

const AVATAR_COLORS = [
  'bg-blue-500', 'bg-green-500', 'bg-purple-500',
  'bg-orange-400', 'bg-pink-500', 'bg-teal-500', 'bg-red-400',
];

const DOT_COLORS = {
  present: 'bg-green-500',
  leave:   'bg-yellow-400',
  absent:  'bg-red-400',
  wfh:     'bg-blue-400',
};

const DOT_LABELS = {
  present: 'Present',
  leave:   'On Leave',
  absent:  'Absent',
  wfh:     'WFH',
};

function getInitials(name) {
  return (name || '').split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2);
}

function makeFallback() {
  const statuses = [
    ['leave', 'present', 'present', 'absent'],
    ['present', 'present', 'wfh', 'present'],
    ['absent', 'present', 'wfh', 'present'],
    ['wfh', 'present', 'present', 'wfh'],
    ['present', 'present', 'absent', 'present'],
  ];
  const members = [
    { id: 1, name: 'Shashank Shukla', role: 'Assistant React Dev' },
    { id: 2, name: 'Divyansh',         role: 'Senior React Dev' },
    { id: 3, name: 'Neha',             role: 'Asst Backend Dev' },
    { id: 4, name: 'Harsh Bhardwaj',   role: 'Senior Backend Dev' },
    { id: 5, name: 'Gaurang Binani',   role: 'Dev-Ops' },
  ];
  return members.map((m, i) => {
    const s = statuses[i];
    const dates = Array.from({ length: 4 }, (_, j) => {
      const d = new Date();
      d.setDate(d.getDate() - (3 - j));
      return d.toISOString().split('T')[0];
    });
    const history = dates.map((date, j) => ({ date, status: s[j], arrival: '' }));
    return { ...m, today_status: s[3], today_time: '', history };
  });
}

export default function TeamTable() {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTeam()
      .then(setTeam)
      .catch(() => setTeam(makeFallback()))
      .finally(() => setLoading(false));
  }, []);

  // Column headers: past 3 days + today
  const now = new Date();
  const dayLabels = [3, 2, 1].map((d) => {
    const dt = new Date(now);
    dt.setDate(dt.getDate() - d);
    return dt.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' });
  });

  return (
    <div className="card flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-semibold text-gray-800">Team Attendance</h2>
        <div className="flex items-center gap-3">
          {Object.entries(DOT_LABELS).map(([key, label]) => (
            <span key={key} className="flex items-center gap-1 text-[10px] text-gray-500">
              <span className={`w-2 h-2 rounded-full ${DOT_COLORS[key]}`} />
              {label}
            </span>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="h-32 animate-pulse bg-gray-100 rounded-lg" />
      ) : (
        <div className="overflow-auto scrollbar-hide max-h-64">
          <table className="w-full text-xs">
            <thead className="sticky top-0 bg-white z-10">
              <tr className="text-gray-400 border-b border-gray-100">
                <th className="text-left pb-2 font-medium">Member</th>
                {dayLabels.map((d) => (
                  <th key={d} className="text-center pb-2 font-medium px-2">{d}</th>
                ))}
                <th className="text-center pb-2 font-medium px-2 text-blue-600">Today</th>
                <th className="text-left pb-2 font-medium pl-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {team.map((m, idx) => {
                const avatarColor = AVATAR_COLORS[idx % AVATAR_COLORS.length];
                return (
                  <tr key={m.id} className="border-b border-gray-50 last:border-0">
                    <td className="py-2.5 pr-3">
                      <div className="flex items-center gap-2">
                        <div className={`w-7 h-7 rounded-full ${avatarColor} flex items-center justify-center text-[10px] font-bold text-white shrink-0`}>
                          {getInitials(m.name)}
                        </div>
                        <div>
                          <p className="font-medium text-gray-700 leading-tight">{m.name}</p>
                          <p className="text-[10px] text-gray-400 leading-tight">{m.role}</p>
                        </div>
                      </div>
                    </td>
                    {(m.history || []).slice(0, 3).map((h) => (
                      <td key={h.date} className="py-2.5 text-center px-2">
                        <span className={`inline-block w-2.5 h-2.5 rounded-full ${DOT_COLORS[h.status] || 'bg-gray-300'}`} />
                      </td>
                    ))}
                    <td className="py-2.5 text-center px-2">
                      <span className={`inline-block w-2.5 h-2.5 rounded-full ${DOT_COLORS[m.today_status] || 'bg-gray-300'}`} />
                    </td>
                    <td className="py-2.5 pl-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize
                        ${m.today_status === 'present' ? 'bg-green-100 text-green-700' :
                          m.today_status === 'wfh'     ? 'bg-blue-100 text-blue-700' :
                          m.today_status === 'leave'   ? 'bg-yellow-100 text-yellow-700' :
                                                         'bg-red-100 text-red-600'}`}>
                        {DOT_LABELS[m.today_status] || m.today_status}
                      </span>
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
