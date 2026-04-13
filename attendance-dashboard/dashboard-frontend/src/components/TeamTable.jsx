import React, { useState, useEffect } from 'react';
import { fetchTeam } from '../api.js';

export default function TeamTable() {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTeam()
      .then(setTeam)
      .catch(() =>
        setTeam([
          { id: 1, name: 'Aarav Shah', role: 'Developer', status: 'present', check_in: '09:05 AM' },
          { id: 2, name: 'Priya Nair', role: 'Designer', status: 'present', check_in: '09:20 AM' },
          { id: 3, name: 'Ravi Kumar', role: 'QA', status: 'absent', check_in: '—' },
          { id: 4, name: 'Sneha Joshi', role: 'Backend', status: 'leave', check_in: '—' },
          { id: 5, name: 'Amit Patel', role: 'DevOps', status: 'present', check_in: '08:55 AM' },
        ])
      )
      .finally(() => setLoading(false));
  }, []);

  const badge = (s) => {
    if (s === 'present') return 'bg-green-100 text-green-700';
    if (s === 'absent') return 'bg-red-100 text-red-600';
    return 'bg-yellow-100 text-yellow-700';
  };

  return (
    <div className="card">
      <h2 className="text-sm font-semibold text-gray-700 mb-3">Team Attendance</h2>
      {loading ? (
        <div className="h-32 animate-pulse bg-gray-100 rounded-lg" />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-gray-400 border-b border-gray-100">
                <th className="text-left pb-2 font-medium">Name</th>
                <th className="text-left pb-2 font-medium">Role</th>
                <th className="text-left pb-2 font-medium">Status</th>
                <th className="text-left pb-2 font-medium">Check In</th>
              </tr>
            </thead>
            <tbody>
              {team.map((m) => (
                <tr key={m.id} className="border-b border-gray-50 last:border-0">
                  <td className="py-2 font-medium text-gray-700">{m.name}</td>
                  <td className="py-2 text-gray-500">{m.role}</td>
                  <td className="py-2">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium capitalize ${badge(m.status)}`}>
                      {m.status}
                    </span>
                  </td>
                  <td className="py-2 text-gray-500">{m.check_in}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
