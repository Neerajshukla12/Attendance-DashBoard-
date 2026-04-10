import React from 'react';
import { useApp } from '../context/AppContext';
import LeaveCharts from '../components/leave/LeaveCharts';

export default function ReportsPage() {
  const { leaveRequests } = useApp();
  return (
    <div className="p-4 sm:p-6 space-y-5 max-w-[1600px] mx-auto">
      <div>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Reports & Analytics</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Visualize leave trends and patterns</p>
      </div>
      <LeaveCharts requests={leaveRequests} />
    </div>
  );
}
