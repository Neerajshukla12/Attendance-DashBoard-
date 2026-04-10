import React from 'react';
import { CalendarDays, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { LeaveRequest } from '../../types';
import { SkeletonCard } from '../ui/SkeletonCard';

interface Props { requests: LeaveRequest[]; loading?: boolean; }

export default function LeaveSummaryCards({ requests, loading }: Props) {
  const total = requests.length;
  const approved = requests.filter(r => r.status === 'Approved').length;
  const pending = requests.filter(r => r.status === 'Pending').length;
  const rejected = requests.filter(r => r.status === 'Rejected').length;

  const cards = [
    { label: 'Total Leaves', value: total, icon: CalendarDays, gradient: 'from-blue-500 to-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20', text: 'text-blue-600 dark:text-blue-400', subtext: 'All leave requests' },
    { label: 'Approved', value: approved, icon: CheckCircle2, gradient: 'from-emerald-500 to-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-600 dark:text-emerald-400', subtext: 'Successfully approved' },
    { label: 'Pending', value: pending, icon: Clock, gradient: 'from-amber-500 to-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20', text: 'text-amber-600 dark:text-amber-400', subtext: 'Awaiting approval' },
    { label: 'Rejected', value: rejected, icon: XCircle, gradient: 'from-red-500 to-red-600', bg: 'bg-red-50 dark:bg-red-900/20', text: 'text-red-600 dark:text-red-400', subtext: 'Declined requests' },
  ];

  if (loading) return <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">{Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}</div>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map(({ label, value, icon: Icon, gradient, bg, text, subtext }) => (
        <div key={label} className="card p-5 hover:shadow-md transition-all duration-200 group">
          <div className="flex items-start justify-between mb-4">
            <div className={`p-2.5 rounded-xl ${bg} transition-transform group-hover:scale-110 duration-200`}>
              <Icon size={20} className={text} />
            </div>
          </div>
          <div>
            <div className="flex items-end gap-2 mb-1">
              <span className="text-3xl font-bold text-gray-900 dark:text-white">{value}</span>
              <div className={`w-1.5 h-8 rounded-full bg-gradient-to-b ${gradient} mb-1 opacity-60`} />
            </div>
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">{label}</p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{subtext}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
