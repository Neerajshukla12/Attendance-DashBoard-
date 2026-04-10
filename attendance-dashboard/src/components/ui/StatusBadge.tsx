import React from 'react';
import { CheckCircle, Clock, XCircle } from 'lucide-react';
import { LeaveStatus } from '../../types';
interface Props { status: LeaveStatus; size?: 'sm' | 'md'; }
export default function StatusBadge({ status, size = 'md' }: Props) {
  const config = {
    Approved: { classes: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 ring-1 ring-emerald-200 dark:ring-emerald-800', icon: CheckCircle },
    Pending: { classes: 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 ring-1 ring-amber-200 dark:ring-amber-800', icon: Clock },
    Rejected: { classes: 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 ring-1 ring-red-200 dark:ring-red-800', icon: XCircle },
  }[status];
  const Icon = config.icon;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-semibold ${config.classes} ${size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-xs px-2.5 py-1'}`}>
      <Icon size={size === 'sm' ? 10 : 11} />{status}
    </span>
  );
}
