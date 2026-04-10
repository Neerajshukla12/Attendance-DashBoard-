import React, { useState, useEffect } from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import LeaveSummaryCards from '../components/leave/LeaveSummaryCards';
import LeaveCharts from '../components/leave/LeaveCharts';
import LeaveTable from '../components/leave/LeaveTable';
import ApplyLeaveModal from '../components/leave/ApplyLeaveModal';

export default function LeavePage() {
  const { leaveRequests } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(()=>setLoading(false),1200); return ()=>clearTimeout(t); }, []);
  return (
    <div className="p-4 sm:p-6 space-y-5 max-w-[1600px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Leave Management</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Track and manage employee leave requests</p>
        </div>
        <div className="flex items-center gap-2 sm:ml-auto">
          <button onClick={()=>setLoading(true)} className="btn-secondary" title="Refresh">
            <RefreshCw size={15} className={loading?'animate-spin':''} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <button onClick={()=>setModalOpen(true)} className="btn-primary">
            <Plus size={16} /><span>Apply Leave</span>
          </button>
        </div>
      </div>
      <LeaveSummaryCards requests={leaveRequests} loading={loading} />
      {!loading && <LeaveCharts requests={leaveRequests} />}
      {loading && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="card p-5 lg:col-span-2 h-64 animate-skeleton" />
          <div className="card p-5 h-64 animate-skeleton" />
        </div>
      )}
      <LeaveTable requests={leaveRequests} loading={loading} />
      <ApplyLeaveModal isOpen={modalOpen} onClose={()=>setModalOpen(false)} />
    </div>
  );
}
