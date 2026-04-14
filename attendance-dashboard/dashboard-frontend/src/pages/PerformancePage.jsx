import React, { useState, useEffect } from 'react';
import { MdStar, MdStarBorder, MdStarHalf, MdTrendingUp, MdCheckCircle, MdWarning, MdAccessTime } from 'react-icons/md';
import GreetingSection from '../components/GreetingSection.jsx';
import { fetchPerformanceScore, fetchPerformanceGoals, fetchPerformanceReviews, updatePerformanceGoal } from '../api.js';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, LineElement, CategoryScale, LinearScale,
  PointElement, Tooltip, Legend, Filler,
} from 'chart.js';

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend, Filler);

const SCORE_METRICS = [
  { key: 'punctuality',   label: 'Punctuality',    color: '#16a34a' },
  { key: 'productivity',  label: 'Productivity',   color: '#3b82f6' },
  { key: 'teamwork',      label: 'Teamwork',       color: '#8b5cf6' },
  { key: 'communication', label: 'Communication',  color: '#f59e0b' },
];

const STATUS_CONFIG = {
  'On Track':  { bg: 'bg-green-100',  text: 'text-green-700',  Icon: MdCheckCircle  },
  'At Risk':   { bg: 'bg-yellow-100', text: 'text-yellow-700', Icon: MdWarning      },
  'Completed': { bg: 'bg-blue-100',   text: 'text-blue-700',   Icon: MdCheckCircle  },
  'Overdue':   { bg: 'bg-red-100',    text: 'text-red-600',    Icon: MdAccessTime   },
};

/* ── SVG score ring (same style as TodayCard) ── */
function ScoreRing({ score }) {
  const size = 140, sw = 12;
  const r = (size - sw) / 2;
  const circ = 2 * Math.PI * r;
  const pct = score / 100;
  const color = score >= 90 ? '#16a34a' : score >= 75 ? '#3b82f6' : '#f59e0b';

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e5e7eb" strokeWidth={sw} />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none"
          stroke={color} strokeWidth={sw} strokeLinecap="round"
          strokeDasharray={`${pct * circ} ${circ}`}
          strokeDashoffset={0}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold text-gray-800">{score}</span>
        <span className="text-xs text-gray-400 font-medium">/ 100</span>
      </div>
    </div>
  );
}

/* ── Star rating ── */
function StarRating({ rating, max = 5 }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }).map((_, i) => {
        if (i < Math.floor(rating)) return <MdStar key={i} size={16} className="text-yellow-400" />;
        if (i < rating) return <MdStarHalf key={i} size={16} className="text-yellow-400" />;
        return <MdStarBorder key={i} size={16} className="text-gray-300" />;
      })}
      <span className="ml-1 text-xs font-semibold text-gray-600">{rating}.0</span>
    </div>
  );
}

/* ── Progress bar ── */
function ProgressBar({ pct, color = '#16a34a' }) {
  return (
    <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
      <div
        className="h-2 rounded-full transition-all duration-700"
        style={{ width: `${pct}%`, backgroundColor: color }}
      />
    </div>
  );
}

export default function PerformancePage() {
  const [score,    setScore]    = useState(null);
  const [goals,    setGoals]    = useState([]);
  const [reviews,  setReviews]  = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [editing,  setEditing]  = useState(null); // { id, progress }
  const [saving,   setSaving]   = useState(false);

  useEffect(() => {
    Promise.all([
      fetchPerformanceScore().catch(() => null),
      fetchPerformanceGoals().catch(() => []),
      fetchPerformanceReviews().catch(() => []),
    ]).then(([s, g, rv]) => {
      setScore(s);
      setGoals(g);
      setReviews(rv);
    }).finally(() => setLoading(false));
  }, []);

  const handleSaveGoal = async (id) => {
    if (!editing || editing.id !== id) return;
    setSaving(true);
    try {
      const updated = await updatePerformanceGoal(id, editing.progress);
      setGoals(prev => prev.map(g => g.id === id ? updated : g));
      setEditing(null);
    } catch { /* ignore */ }
    setSaving(false);
  };

  /* Chart data */
  const chartData = {
    labels: score?.trend?.map(t => t.month) ?? [],
    datasets: [{
      label: 'Performance Score',
      data: score?.trend?.map(t => t.score) ?? [],
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59,130,246,0.08)',
      tension: 0.4,
      fill: true,
      pointBackgroundColor: '#3b82f6',
      pointRadius: 4,
    }],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { bodyFont: { size: 12, family: 'ui-sans-serif' }, titleFont: { size: 12, family: 'ui-sans-serif' } },
    },
    scales: {
      x: { grid: { display: false }, ticks: { font: { size: 11, family: 'ui-sans-serif' }, color: '#9ca3af' } },
      y: {
        min: 60, max: 100,
        grid: { color: '#f3f4f6' },
        ticks: { font: { size: 11, family: 'ui-sans-serif' }, color: '#9ca3af' },
      },
    },
  };

  return (
    <div className="space-y-4">
      <GreetingSection hideTimeCard />

      {/* Top row: Score ring + metric bars | Trend chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Overall Score */}
        <div className="card flex flex-col gap-4">
          <h2 className="text-base font-semibold text-gray-800">Overall Score</h2>
          <div className="flex items-center gap-8">
            {loading ? (
              <div className="w-[140px] h-[140px] rounded-full bg-gray-100 animate-pulse" />
            ) : (
              <ScoreRing score={score?.overall ?? 0} />
            )}
            <div className="flex-1 space-y-3">
              {SCORE_METRICS.map(({ key, label, color }) => (
                <div key={key}>
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>{label}</span>
                    <span className="font-semibold text-gray-700">{loading ? '—' : (score?.[key] ?? 0)}</span>
                  </div>
                  <ProgressBar pct={loading ? 0 : (score?.[key] ?? 0)} color={color} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trend Chart */}
        <div className="card flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-gray-800">Score Trend</h2>
            <MdTrendingUp size={18} className="text-blue-400" />
          </div>
          <div className="h-48">
            {loading ? (
              <div className="h-full bg-gray-100 rounded-lg animate-pulse" />
            ) : (
              <Line data={chartData} options={chartOptions} />
            )}
          </div>
        </div>
      </div>

      {/* Goals */}
      <div className="card">
        <h2 className="text-base font-semibold text-gray-800 mb-3">Goals & Targets</h2>
        {loading ? (
          <div className="h-32 bg-gray-100 rounded-lg animate-pulse" />
        ) : goals.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">No goals found</p>
        ) : (
          <div className="space-y-4">
            {goals.map(g => {
              const sc = STATUS_CONFIG[g.status] || STATUS_CONFIG['On Track'];
              const barColor = g.status === 'Completed' ? '#3b82f6' : g.status === 'At Risk' ? '#f59e0b' : '#16a34a';
              const isEditing = editing?.id === g.id;
              const displayProgress = isEditing ? editing.progress : g.progress;
              return (
                <div key={g.id} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="text-sm font-medium text-gray-700">{g.title}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-400">Due: {g.due_date}</span>
                      <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${sc.bg} ${sc.text}`}>
                        <sc.Icon size={11} /> {g.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {isEditing ? (
                      <input
                        type="range" min={0} max={100}
                        value={editing.progress}
                        onChange={e => setEditing({ id: g.id, progress: parseInt(e.target.value) })}
                        className="flex-1 accent-blue-500"
                      />
                    ) : (
                      <div className="flex-1">
                        <ProgressBar pct={g.progress} color={barColor} />
                      </div>
                    )}
                    <span className="text-xs font-semibold text-gray-600 w-9 text-right">{displayProgress}%</span>
                    {isEditing ? (
                      <div className="flex gap-1">
                        <button
                          onClick={() => handleSaveGoal(g.id)}
                          disabled={saving}
                          className="text-[10px] font-semibold px-2 py-0.5 rounded bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-60"
                        >
                          {saving ? '…' : 'Save'}
                        </button>
                        <button
                          onClick={() => setEditing(null)}
                          className="text-[10px] font-semibold px-2 py-0.5 rounded bg-gray-100 text-gray-500 hover:bg-gray-200"
                        >
                          ✕
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setEditing({ id: g.id, progress: g.progress })}
                        className="text-[10px] text-gray-400 hover:text-blue-500 font-medium"
                      >
                        Edit
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Peer Reviews */}
      <div className="card">
        <h2 className="text-base font-semibold text-gray-800 mb-3">Peer Reviews</h2>
        {loading ? (
          <div className="h-32 bg-gray-100 rounded-lg animate-pulse" />
        ) : reviews.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">No reviews yet</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reviews.map(rv => (
              <div key={rv.id} className="border border-gray-100 rounded-xl p-4 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xs font-bold">
                      {rv.reviewer[0]}
                    </div>
                    <span className="text-sm font-semibold text-gray-700">{rv.reviewer}</span>
                  </div>
                  <span className="text-xs text-gray-400">{rv.date}</span>
                </div>
                <StarRating rating={rv.rating} />
                <p className="text-xs text-gray-500 leading-relaxed">{rv.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
