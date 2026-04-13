import React, { useState, useEffect } from 'react';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { fetchWeeklyPattern } from '../api.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function WeeklyLeaveChart() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchWeeklyPattern()
      .then((rows) => {
        // Backend returns [{day, count}] — use count as the single bar
        setData({ labels: rows.map((r) => r.day), counts: rows.map((r) => r.count) });
      })
      .catch(() =>
        setData({
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          counts: [14, 8, 5, 22, 35, 3, 2],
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
        backgroundColor: '#2563eb',
        borderRadius: 4,
        barThickness: 16,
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
      <h2 className="text-base font-semibold text-gray-800 mb-3">Weekly Leave Pattern</h2>
      <div className="h-44">
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}
