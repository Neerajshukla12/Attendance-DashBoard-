import React, { useState, useEffect } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { fetchConsumedTypes } from '../api.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const COLORS = ['#2563eb', '#16a34a', '#f59e0b', '#ec4899'];

export default function ConsumedLeaveTypes() {
  const [types, setTypes] = useState(null);

  useEffect(() => {
    fetchConsumedTypes()
      .then((data) => {
        // Backend returns { total, out_of, types: [{code, name, used, total}] }
        const arr = Array.isArray(data) ? data : (data.types || data);
        setTypes(arr);
      })
      .catch(() =>
        setTypes([
          { code: 'PL', name: 'Privilege Leave', used: 8, total: 12 },
          { code: 'CL', name: 'Casual Leave', used: 2, total: 12 },
          { code: 'SL', name: 'Sick Leave', used: 5, total: 12 },
          { code: 'ML', name: 'Maternity Leave', used: 0, total: 0 },
        ])
      );
  }, []);

  if (!types) return <div className="card h-48 animate-pulse bg-gray-100" />;

  const donutData = {
    labels: types.map((t) => t.code || t.label),
    datasets: [
      {
        data: types.map((t) => t.used),
        backgroundColor: COLORS,
        borderWidth: 0,
      },
    ],
  };

  const donutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { callbacks: { label: (c) => ` ${c.label}: ${c.parsed}` } },
    },
    cutout: '70%',
  };

  return (
    <div className="card">
      <h2 className="text-sm font-semibold text-gray-700 mb-3">Leave Balance</h2>
      <div className="flex gap-4 items-center">
        <div className="w-28 h-28 shrink-0">
          <Doughnut data={donutData} options={donutOptions} />
        </div>
        <div className="flex-1 space-y-2">
          {types.map((t, i) => (
            <div key={t.code || t.label || i}>
              <div className="flex justify-between text-xs mb-0.5">
                <span className="font-medium text-gray-700">{t.name}</span>
                <span className="text-gray-400">{t.used}/{t.total}</span>
              </div>
              <div className="h-1.5 rounded-full bg-gray-100">
                <div
                  className="h-1.5 rounded-full"
                  style={{
                    width: `${Math.min((t.used / t.total) * 100, 100)}%`,
                    backgroundColor: COLORS[i],
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
