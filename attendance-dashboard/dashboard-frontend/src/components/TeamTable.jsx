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
          { id: 1, name: 'Shashank Shukla', role: 'Assistant React Developer', today_status: 'leave', today_time: '' },
          { id: 2, name: 'Divyansh', role: 'Senior React Developer', today_status: 'present', today_time: '11:56 AM' },
          { id: 3, name: 'Neha', role: 'Assistant Backend Developer', today_status: 'absent', today_time: '' },
          { id: 4, name: 'Harsh Bhardwaj', role: 'Senior Backend Developer', today_status: 'wfh', today_time: '11:56 AM' },
          { id: 5, name: 'Gaurang Binani', role: 'Dev-Ops', today_status: 'present', today_time: '11:56 AM' },
        ])
      )
      .finally(() => setLoading(false));
  }, []);

  const badge = (s) => {
    if (s === 'present') return 'bg-green-100 text-green-700';
    if (s === 'absent') return 'bg-red-100 text-red-600';
    if (s === 'wfh') return 'bg-blue-100 text-blue-700';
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
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium capitalize ${badge(m.today_status)}`}>
                      {m.today_status}
                    </span>
                  </td>
                  <td className="py-2 text-gray-500">{m.today_time || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
