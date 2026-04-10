import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { X, CalendarDays, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { ApplyLeaveFormData, LeaveType } from '../../types';
import { useApp } from '../../context/AppContext';

interface Props { isOpen: boolean; onClose: () => void; }

const leaveTypes: LeaveType[] = ['Sick Leave', 'Casual Leave', 'Paid Leave', 'Unpaid Leave', 'Maternity Leave', 'Paternity Leave'];

export default function ApplyLeaveModal({ isOpen, onClose }: Props) {
  const { addLeaveRequest } = useApp();
  const { register, handleSubmit, reset, watch, formState: { errors, isSubmitting } } = useForm<ApplyLeaveFormData>({
    defaultValues: { employeeName: '', leaveType: 'Sick Leave', fromDate: '', toDate: '', reason: '' }
  });

  const fromDate = watch('fromDate');
  const toDate = watch('toDate');
  const days = fromDate && toDate ? Math.max(0, Math.ceil((new Date(toDate).getTime() - new Date(fromDate).getTime()) / (1000 * 60 * 60 * 24)) + 1) : 0;

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const onSubmit = async (data: ApplyLeaveFormData) => {
    await new Promise(r => setTimeout(r, 600));
    addLeaveRequest({ ...data });
    toast.success('Leave request submitted successfully!', { icon: '🎉', style: { borderRadius: '12px', fontWeight: '500' } });
    reset();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-white dark:bg-gray-900 rounded-2xl shadow-2xl z-10 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-gray-100 dark:border-gray-800 sticky top-0 bg-white dark:bg-gray-900 z-10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-xl"><CalendarDays size={18} className="text-blue-600 dark:text-blue-400" /></div>
            <div>
              <h2 className="text-base font-semibold text-gray-900 dark:text-white">Apply for Leave</h2>
              <p className="text-xs text-gray-400">Fill in the details below</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"><X size={16} /></button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="p-5 sm:p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Employee Name <span className="text-red-500">*</span></label>
            <input type="text" placeholder="Enter employee name" className={`input-field ${errors.employeeName ? 'border-red-400 focus:ring-red-500/20 focus:border-red-400' : ''}`} {...register('employeeName', { required: 'Employee name is required', minLength: { value: 2, message: 'Name must be at least 2 characters' } })} />
            {errors.employeeName && <p className="flex items-center gap-1 mt-1 text-xs text-red-500"><AlertCircle size={11} />{errors.employeeName.message}</p>}
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Leave Type <span className="text-red-500">*</span></label>
            <select className={`input-field ${errors.leaveType ? 'border-red-400 focus:ring-red-500/20 focus:border-red-400' : ''}`} {...register('leaveType', { required: 'Please select a leave type' })}>
              {leaveTypes.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            {errors.leaveType && <p className="flex items-center gap-1 mt-1 text-xs text-red-500"><AlertCircle size={11} />{errors.leaveType.message}</p>}
          </div>
          <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">From Date <span className="text-red-500">*</span></label>
              <input type="date" className={`input-field ${errors.fromDate ? 'border-red-400 focus:ring-red-500/20 focus:border-red-400' : ''}`} {...register('fromDate', { required: 'From date is required' })} />
              {errors.fromDate && <p className="flex items-center gap-1 mt-1 text-xs text-red-500"><AlertCircle size={11} />{errors.fromDate.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">To Date <span className="text-red-500">*</span></label>
              <input type="date" className={`input-field ${errors.toDate ? 'border-red-400 focus:ring-red-500/20 focus:border-red-400' : ''}`} {...register('toDate', { required: 'To date is required', validate: val => !fromDate || val >= fromDate || 'To date must be after from date' })} />
              {errors.toDate && <p className="flex items-center gap-1 mt-1 text-xs text-red-500"><AlertCircle size={11} />{errors.toDate.message}</p>}
            </div>
          </div>
          {days > 0 && (
            <div className="flex items-center gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
              <CalendarDays size={14} className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
              <p className="text-xs text-blue-700 dark:text-blue-300 font-medium">Duration: <span className="font-bold">{days} day{days !== 1 ? 's' : ''}</span></p>
            </div>
          )}
          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Reason <span className="text-red-500">*</span></label>
            <textarea rows={4} placeholder="Briefly describe the reason for your leave..." className={`input-field resize-none ${errors.reason ? 'border-red-400 focus:ring-red-500/20 focus:border-red-400' : ''}`} {...register('reason', { required: 'Please provide a reason', minLength: { value: 10, message: 'Reason must be at least 10 characters' } })} />
            {errors.reason && <p className="flex items-center gap-1 mt-1 text-xs text-red-500"><AlertCircle size={11} />{errors.reason.message}</p>}
          </div>
          <div className="flex flex-col xs:flex-row gap-2.5 pt-1">
            <button type="button" onClick={onClose} className="btn-secondary flex-1 justify-center py-2.5">Cancel</button>
            <button type="submit" disabled={isSubmitting} className="btn-primary flex-1 justify-center py-2.5 disabled:opacity-70 disabled:cursor-not-allowed">
              {isSubmitting ? (<><span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />Submitting...</>) : 'Submit Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
