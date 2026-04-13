import React, { useState, useEffect } from 'react';
import { fetchConsumedTypes } from '../api.js';

const COLORS = ['#0d9488', '#2563eb', '#f59e0b', '#ec4899'];

function ConsumedRing({ types, totalUsed, totalAll }) {
  const size = 112;
  const sw = 8;
  const r = (size - sw) / 2;
  const circ = 2 * Math.PI * r;
  const total = types.reduce((sum, t) => sum + (t.used || 0), 0) || 1;

  let cumulative = 0;
  const arcs = types.filter((t) => t.used > 0).map((t, i) => {
    const pct = t.used / total;
    const arc = { color: COLORS[i], dash: pct * circ, offset: -(cumulative * circ) };
    cumulative += pct;
    return arc;
  });

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e5e7eb" strokeWidth={sw} />
        {arcs.map((arc, i) => (
          <circle key={i}
            cx={size / 2} cy={size / 2} r={r}
            fill="none"
            stroke={arc.color}
            strokeWidth={sw}
            strokeDasharray={`${arc.dash} ${circ}`}
            strokeDashoffset={arc.offset}
            strokeLinecap="round"
          />
        ))}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <p className="text-base font-bold text-gray-800 leading-tight">{totalUsed}</p>
        <div className="w-8 h-px bg-gray-300 my-0.5" />
        <p className="text-xs text-gray-400 leading-tight">{totalAll}</p>
      </div>
    </div>
  );
}

export default function ConsumedLeaveTypes() {
  const [types, setTypes] = useState(null);

  useEffect(() => {
    fetchConsumedTypes()
      .then((data) => {
        const arr = Array.isArray(data) ? data : (data.types || data);
        setTypes(arr);
      })
      .catch(() =>
        setTypes([
          { code: 'PL', name: 'Privilege Leave',  used: 8, total: 12 },
          { code: 'CL', name: 'Casual Leave',      used: 2, total: 12 },
          { code: 'SL', name: 'Sick Leave',         used: 5, total: 12 },
          { code: 'ML', name: 'Maternity Leave',    used: 0, total: 0 },
        ])
      );
  }, []);

  if (!types) return <div className="card h-48 animate-pulse bg-gray-100" />;

  const totalUsed = types.reduce((sum, t) => sum + (t.used || 0), 0);
  const totalAll  = types.reduce((sum, t) => sum + (t.total || 0), 0);

  return (
    <div className="card">
      <h2 className="text-base font-semibold text-gray-800 mb-3">Consumed Leave Types</h2>

      <div className="flex gap-4 items-center">
        <ConsumedRing types={types} totalUsed={totalUsed} totalAll={totalAll} />

        {/* Progress bars */}
        <div className="flex-1 space-y-2.5 overflow-y-auto scrollbar-hide max-h-40">
          {types.map((t, i) => {
            const isNA = !t.total || t.total === 0;
            const pct = isNA ? 0 : Math.min((t.used / t.total) * 100, 100);
            return (
              <div key={t.code || i}>
                <div className="flex justify-between items-center text-xs mb-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: COLORS[i] }} />
                    <span className="font-medium text-gray-700">{t.code}</span>
                    <span className="text-gray-400 text-xs">{t.name}</span>
                  </div>
                  <span className="text-gray-400 font-medium">
                    {isNA ? 'N/A' : `${t.used}/${t.total}`}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-gray-100">
                  {!isNA && (
                    <div
                      className="h-1.5 rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: COLORS[i] }}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
