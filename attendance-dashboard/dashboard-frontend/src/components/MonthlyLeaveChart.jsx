import React, { useState, useEffect } from 'react';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { fetchMonthlyStats } from '../api.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function MonthlyLeaveChart() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchMonthlyStats()
      .then(setData)
      .catch(() =>
        setData({
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          approved: [3, 5, 2, 4, 1, 6],
          rejected: [1, 0, 2, 1, 0, 1],
        })
      );
  }, []);

  if (!data) return <div className="card h-48 animate-pulse bg-gray-100" />;

  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: 'Approved',
        data: data.approved,
        backgroundColor: '#16a34a',
        borderRadius: 4,
        barThickness: 12,
      },
      {
        label: 'Rejected',
        data: data.rejected,
        backgroundColor: '#fca5a5',
        borderRadius: 4,
        barThickness: 12,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'top', labels: { font: { size: 11 }, boxWidth: 10 } } },
    scales: {
      x: { grid: { display: false }, ticks: { font: { size: 11 } } },
      y: { beginAtZero: true, ticks: { stepSize: 1, font: { size: 11 } }, grid: { color: '#f3f4f6' } },
    },
  };

  return (
    <div className="card">
      <h2 className="text-sm font-semibold text-gray-700 mb-3">Monthly Leave Stats</h2>
      <div className="h-44">
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}
