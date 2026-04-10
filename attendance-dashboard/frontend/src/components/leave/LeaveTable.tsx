import React, { useState, useMemo } from 'react';
import { Search, Filter, ChevronLeft, ChevronRight, Check, X, Download, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import { LeaveRequest, LeaveStatus } from '../../types';
import StatusBadge from '../ui/StatusBadge';
import Avatar from '../ui/Avatar';
import { useApp } from '../../context/AppContext';
import { SkeletonTable } from '../ui/SkeletonCard';

interface Props { requests: LeaveRequest[]; loading?: boolean; }

const PAGE_SIZE = 6;

const leaveTypeColors: Record<string, string> = {
  'Sick Leave': 'bg-rose-100 dark:bg-rose-900/20 text-rose-700 dark:text-rose-400',
  'Casual Leave': 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400',
  'Paid Leave': 'bg-violet-100 dark:bg-violet-900/20 text-violet-700 dark:text-violet-400',
  'Unpaid Leave': 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400',
  'Maternity Leave': 'bg-pink-100 dark:bg-pink-900/20 text-pink-700 dark:text-pink-400',
  'Paternity Leave': 'bg-cyan-100 dark:bg-cyan-900/20 text-cyan-700 dark:text-cyan-400',
};

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function exportCSV(data: LeaveRequest[]) {
  const headers = ['ID', 'Employee', 'Department', 'Leave Type', 'From', 'To', 'Days', 'Status', 'Applied On'];
  const rows = data.map(r => [r.id, r.employeeName, r.department, r.leaveType, r.fromDate, r.toDate, r.days, r.status, r.appliedOn]);
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'leave_requests.csv'; a.click();
  URL.revokeObjectURL(url);
  toast.success('CSV exported successfully!');
}

export default function LeaveTable({ requests, loading }: Props) {
  const { approveLeave, rejectLeave, role } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | LeaveStatus>('All');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let data = requests;
    if (search.trim()) {
      const q = search.toLowerCase();
      data = data.filter(r => r.employeeName.toLowerCase().includes(q) || r.department.toLowerCase().includes(q) || r.leaveType.toLowerCase().includes(q));
    }
    if (statusFilter !== 'All') data = data.filter(r => r.status === statusFilter);
    return data;
  }, [requests, search, statusFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleApprove = (id: string, name: string) => { approveLeave(id); toast.success(`${name}'s leave approved`); };
  const handleReject = (id: string, name: string) => { rejectLeave(id); toast.error(`${name}'s leave rejected`); };

  return (
    <div className="card overflow-hidden">
      <div className="p-4 sm:p-5 border-b border-gray-100 dark:border-gray-800">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Leave Requests</h3>
            <p className="text-xs text-gray-400 mt-0.5">{filtered.length} total records</p>
          </div>
          <div className="flex flex-col xs:flex-row gap-2 sm:ml-auto">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Search employee..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} className="input-field pl-8 h-9 text-xs w-full xs:w-48 sm:w-56" />
            </div>
            <div className="relative">
              <Filter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value as any); setPage(1); }} className="input-field pl-8 h-9 text-xs appearance-none pr-8 w-full xs:w-auto cursor-pointer">
                <option value="All">All Status</option>
                <option value="Approved">Approved</option>
                <option value="Pending">Pending</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
            {role === 'Admin' && (
              <button onClick={() => exportCSV(filtered)} className="btn-secondary h-9 text-xs whitespace-nowrap">
                <Download size={13} /><span className="hidden sm:inline">Export CSV</span><span className="sm:hidden">CSV</span>
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        {loading ? (
          <div className="p-5"><SkeletonTable /></div>
        ) : paginated.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center px-4">
            <div className="w-14 h-14 bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center mb-3"><Search size={22} className="text-gray-400" /></div>
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">No results found</p>
            <p className="text-xs text-gray-400 mt-1">Try adjusting your search or filter</p>
          </div>
        ) : (
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800">
                {['Employee', 'Leave Type', 'Date Range', 'Days', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider px-4 sm:px-5 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800/50">
              {paginated.map(req => (
                <tr key={req.id} className="hover:bg-gray-50/80 dark:hover:bg-gray-800/30 transition-colors">
                  <td className="px-4 sm:px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <Avatar initials={req.employeeAvatar} size="sm" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{req.employeeName}</p>
                        <p className="text-xs text-gray-400 truncate">{req.department}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 sm:px-5 py-3.5">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium ${leaveTypeColors[req.leaveType] || 'bg-gray-100 text-gray-600'}`}>{req.leaveType}</span>
                  </td>
                  <td className="px-4 sm:px-5 py-3.5">
                    <p className="text-xs font-medium text-gray-700 dark:text-gray-300">{formatDate(req.fromDate)}</p>
                    <p className="text-xs text-gray-400">to {formatDate(req.toDate)}</p>
                  </td>
                  <td className="px-4 sm:px-5 py-3.5">
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">{req.days}</span>
                    <span className="text-xs text-gray-400 ml-1">days</span>
                  </td>
                  <td className="px-4 sm:px-5 py-3.5"><StatusBadge status={req.status} /></td>
                  <td className="px-4 sm:px-5 py-3.5">
                    <div className="flex items-center gap-1.5">
                      {role === 'Admin' && req.status === 'Pending' ? (
                        <>
                          <button onClick={() => handleApprove(req.id, req.employeeName)} className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 transition-colors" title="Approve"><Check size={14} /></button>
                          <button onClick={() => handleReject(req.id, req.employeeName)} className="p-1.5 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors" title="Reject"><X size={14} /></button>
                        </>
                      ) : (
                        <button className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors" title="View"><Eye size={14} /></button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      {!loading && filtered.length > 0 && (
        <div className="px-4 sm:px-5 py-3.5 border-t border-gray-100 dark:border-gray-800 flex flex-col xs:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-400 order-2 xs:order-1">Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} results</p>
          <div className="flex items-center gap-1.5 order-1 xs:order-2">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed text-gray-500 dark:text-gray-400 transition-colors"><ChevronLeft size={16} /></button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)} className={`w-7 h-7 rounded-lg text-xs font-medium transition-colors ${p === page ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'}`}>{p}</button>
            ))}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed text-gray-500 dark:text-gray-400 transition-colors"><ChevronRight size={16} /></button>
          </div>
        </div>
      )}
    </div>
  );
}
