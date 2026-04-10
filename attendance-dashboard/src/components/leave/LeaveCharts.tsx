import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { monthlyLeaveData } from '../../data/mockData';
import { LeaveRequest } from '../../types';
import { useApp } from '../../context/AppContext';

interface Props { requests: LeaveRequest[]; }
const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

const CustomTooltipBar = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl shadow-xl p-3">
      <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">{label}</p>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center gap-2 text-xs">
          <div className="w-2 h-2 rounded-full" style={{ background: p.fill }} />
          <span className="text-gray-500 dark:text-gray-400 capitalize">{p.dataKey}:</span>
          <span className="font-semibold text-gray-900 dark:text-white">{p.value}</span>
        </div>
      ))}
    </div>
  );
};

const CustomTooltipPie = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl shadow-xl p-3">
      <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">{payload[0].name}</p>
      <p className="text-lg font-bold text-gray-900 dark:text-white">{payload[0].value}</p>
    </div>
  );
};

export default function LeaveCharts({ requests }: Props) {
  const { darkMode } = useApp();
  const approved = requests.filter(r => r.status === 'Approved').length;
  const pending = requests.filter(r => r.status === 'Pending').length;
  const rejected = requests.filter(r => r.status === 'Rejected').length;
  const total = requests.length;
  const pieData = [
    { name: 'Approved', value: approved, percent: Math.round((approved / total) * 100) },
    { name: 'Pending', value: pending, percent: Math.round((pending / total) * 100) },
    { name: 'Rejected', value: rejected, percent: Math.round((rejected / total) * 100) },
  ];
  const axisColor = darkMode ? '#6b7280' : '#9ca3af';
  const gridColor = darkMode ? '#1f2937' : '#f3f4f6';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="card p-5 lg:col-span-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Monthly Leave Usage</h3>
            <p className="text-xs text-gray-400 mt-0.5">Leave trends across the year</p>
          </div>
          <div className="flex items-center gap-3 text-xs">
            {[{ color: '#10b981', label: 'Approved' }, { color: '#f59e0b', label: 'Pending' }, { color: '#ef4444', label: 'Rejected' }].map(({ color, label }) => (
              <div key={label} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-sm" style={{ background: color }} />
                <span className="text-gray-500 dark:text-gray-400">{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="h-52 sm:h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyLeaveData} barSize={6} barGap={2}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="month" tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: axisColor, fontSize: 11 }} axisLine={false} tickLine={false} width={25} />
              <Tooltip content={<CustomTooltipBar />} cursor={{ fill: darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)', radius: 6 }} />
              <Bar dataKey="approved" fill="#10b981" radius={[3, 3, 0, 0]} />
              <Bar dataKey="pending" fill="#f59e0b" radius={[3, 3, 0, 0]} />
              <Bar dataKey="rejected" fill="#ef4444" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="card p-5">
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Status Distribution</h3>
          <p className="text-xs text-gray-400 mt-0.5">Leave status breakdown</p>
        </div>
        <div className="h-40 sm:h-48 lg:h-40">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius="55%" outerRadius="80%" paddingAngle={3} dataKey="value">
                {pieData.map((_, index) => <Cell key={`cell-${index}`} fill={COLORS[index]} stroke="none" />)}
              </Pie>
              <Tooltip content={<CustomTooltipPie />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-2 mt-2">
          {pieData.map(({ name, value, percent }, i) => (
            <div key={name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: COLORS[i] }} />
                <span className="text-xs text-gray-600 dark:text-gray-400">{name}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-16 sm:w-20 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${percent}%`, background: COLORS[i] }} />
                </div>
                <span className="text-xs font-semibold text-gray-900 dark:text-white w-6 text-right">{value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
