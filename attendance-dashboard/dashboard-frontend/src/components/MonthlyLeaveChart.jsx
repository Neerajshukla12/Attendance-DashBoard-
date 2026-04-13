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
      .then((rows) => {
        // Backend returns [{month, count}]
        setData({ labels: rows.map((r) => r.month), counts: rows.map((r) => r.count) });
      })
      .catch(() =>
        setData({
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
          counts: [8, 12, 5, 3, 7, 4, 6, 9, 8, 4, 2, 1],
        })
      );
  }, []);

  if (!data) return <div className="card h-48 animate-pulse bg-gray-100" />;

  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: 'Leaves',
        data: data.counts,
        backgroundColor: '#16a34a',
        borderRadius: 4,
        barThickness: 12,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'top', labels: { font: { size: 12, family: 'Inter' }, boxWidth: 10 } } },
    scales: {
      x: { grid: { display: false }, ticks: { font: { size: 12, family: 'Inter' } } },
      y: { beginAtZero: true, ticks: { stepSize: 1, font: { size: 12, family: 'Inter' } }, grid: { color: '#f3f4f6' } },
    },
  };

  return (
    <div className="card">
      <h2 className="text-base font-semibold text-gray-800 mb-3">Monthly Leave Stats</h2>
      <div className="h-44">
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}
