import React from 'react';
import { Link } from 'react-router-dom';
import { Users, CalendarDays, CheckCircle2, Clock, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import StatusBadge from '../components/ui/StatusBadge';
import Avatar from '../components/ui/Avatar';

export default function DashboardPage() {
  const { leaveRequests } = useApp();
  const approved = leaveRequests.filter(r => r.status === 'Approved').length;
  const pending = leaveRequests.filter(r => r.status === 'Pending').length;
  const rejected = leaveRequests.filter(r => r.status === 'Rejected').length;
  const recentRequests = leaveRequests.slice(0, 5);

  const stats = [
    { label: 'Total Employees', value: '48', icon: Users, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-900/20', change: '+3 this month' },
    { label: 'Leave Requests', value: String(leaveRequests.length), icon: CalendarDays, color: 'text-violet-600 dark:text-violet-400', bg: 'bg-violet-50 dark:bg-violet-900/20', change: '+5 this week' },
    { label: 'Approved', value: String(approved), icon: CheckCircle2, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900/20', change: `${Math.round((approved / leaveRequests.length) * 100)}% rate` },
    { label: 'Pending Review', value: String(pending), icon: Clock, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-900/20', change: 'Needs action' },
  ];

  return (
    <div className="p-4 sm:p-6 space-y-5 max-w-[1600px] mx-auto">
      <div>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Welcome back! Here's what's happening today.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, color, bg, change }) => (
          <div key={label} className="card p-5 hover:shadow-md transition-all duration-200">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-2.5 rounded-xl ${bg}`}><Icon size={20} className={color} /></div>
              <span className="text-xs text-gray-400 font-medium">{change}</span>
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{value}</p>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{label}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-800">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Recent Leave Requests</h3>
              <p className="text-xs text-gray-400 mt-0.5">Latest submissions</p>
            </div>
            <Link to="/leave" className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 flex items-center gap-1 transition-colors">View all <ArrowRight size={12} /></Link>
          </div>
          <div className="divide-y divide-gray-50 dark:divide-gray-800/50">
            {recentRequests.map(req => (
              <div key={req.id} className="flex items-center gap-3 px-5 py-3.5 hover:bg-gray-50/80 dark:hover:bg-gray-800/30 transition-colors">
                <Avatar initials={req.employeeAvatar} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{req.employeeName}</p>
                  <p className="text-xs text-gray-400 truncate">{req.leaveType} · {req.days} days</p>
                </div>
                <StatusBadge status={req.status} size="sm" />
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Leave Overview</h3>
            <div className="space-y-3">
              {[
                { label: 'Approved', value: approved, total: leaveRequests.length, color: 'bg-emerald-500' },
                { label: 'Pending', value: pending, total: leaveRequests.length, color: 'bg-amber-500' },
                { label: 'Rejected', value: rejected, total: leaveRequests.length, color: 'bg-red-500' },
              ].map(({ label, value, total, color }) => (
                <div key={label}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-600 dark:text-gray-400">{label}</span>
                    <span className="text-xs font-semibold text-gray-900 dark:text-white">{value} / {total}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${color} transition-all duration-700`} style={{ width: `${(value / total) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <Link to="/leave" className="flex items-center gap-2.5 p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors group">
                <CalendarDays size={16} className="text-blue-600 dark:text-blue-400" />
                <span className="text-sm font-medium text-blue-700 dark:text-blue-300">Manage Leaves</span>
                <ArrowRight size={14} className="text-blue-500 ml-auto group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link to="/employees" className="flex items-center gap-2.5 p-3 rounded-xl bg-violet-50 dark:bg-violet-900/20 hover:bg-violet-100 dark:hover:bg-violet-900/30 transition-colors group">
                <Users size={16} className="text-violet-600 dark:text-violet-400" />
                <span className="text-sm font-medium text-violet-700 dark:text-violet-300">View Employees</span>
                <ArrowRight size={14} className="text-violet-500 ml-auto group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
