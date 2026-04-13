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
      .then(setData)
      .catch(() =>
        setData({
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
          planned: [2, 1, 3, 0, 1],
          unplanned: [0, 1, 0, 2, 0],
        })
      );
  }, []);

  if (!data) return <div className="card h-48 animate-pulse bg-gray-100" />;

  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: 'Planned',
        data: data.planned,
        backgroundColor: '#2563eb',
        borderRadius: 4,
        barThickness: 12,
      },
      {
        label: 'Unplanned',
        data: data.unplanned,
        backgroundColor: '#bfdbfe',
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
      <h2 className="text-sm font-semibold text-gray-700 mb-3">Weekly Leave Pattern</h2>
      <div className="h-44">
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}
