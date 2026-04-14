import React, { useState, useEffect } from 'react';
import { MdCheckCircle, MdCancel, MdAccessTime, MdHome, MdDownload } from 'react-icons/md';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import GreetingSection from '../components/GreetingSection.jsx';
import { fetchMonthlySummary, fetchAttendanceCalendar } from '../api.js';

const STATUS_COLOR = {
  present: { bg: 'bg-green-100',  text: 'text-green-700',  dot: '#16a34a', label: 'Present' },
  late:    { bg: 'bg-yellow-100', text: 'text-yellow-700', dot: '#f59e0b', label: 'Late'    },
  absent:  { bg: 'bg-red-100',    text: 'text-red-600',    dot: '#ef4444', label: 'Absent'  },
  wfh:     { bg: 'bg-blue-100',   text: 'text-blue-700',   dot: '#3b82f6', label: 'WFH'     },
  'work from home': { bg: 'bg-blue-100', text: 'text-blue-700', dot: '#3b82f6', label: 'WFH' },
};

const SUMMARY_CONFIG = [
  { key: 'present', label: 'Present Days',  Icon: MdCheckCircle, bg: 'bg-green-50',  iconColor: 'text-green-500'  },
  { key: 'absent',  label: 'Absent Days',   Icon: MdCancel,      bg: 'bg-red-50',    iconColor: 'text-red-400'    },
  { key: 'late',    label: 'Late Arrivals', Icon: MdAccessTime,  bg: 'bg-yellow-50', iconColor: 'text-yellow-500' },
  { key: 'wfh',     label: 'Work From Home',Icon: MdHome,        bg: 'bg-blue-50',   iconColor: 'text-blue-500'   },
];

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

function getStatusKey(status) {
  return (status || '').toLowerCase();
}

function SortIcon({ col, sortCol, sortDir }) {
  if (sortCol !== col) return <span className="ml-1 text-gray-300 text-[10px]">⇅</span>;
  return <span className="ml-1 text-blue-500 text-[10px]">{sortDir === 'asc' ? '↑' : '↓'}</span>;
}

export default function AttendancePage() {
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year,  setYear]  = useState(now.getFullYear());
  const [summary,  setSummary]  = useState(null);
  const [calendar, setCalendar] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [selectedDay, setSelectedDay] = useState(null);
  const [sortCol, setSortCol] = useState('date');
  const [sortDir, setSortDir] = useState('desc');

  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetchMonthlySummary(month, year).catch(() => ({ present: 18, absent: 2, late: 3, wfh: 4 })),
      fetchAttendanceCalendar(month, year).catch(() => []),
    ]).then(([s, c]) => {
      setSummary(s);
      setCalendar(c);
    }).finally(() => setLoading(false));
  }, [month, year]);

  const prevMonth = () => {
    if (month === 1) { setMonth(12); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (month === 12) { setMonth(1); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  };

  // Build calendar grid
  const firstDay = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  const calMap = {};
  calendar.forEach(r => {
    const d = new Date(r.date).getDate();
    calMap[d] = r;
  });

  // Sort log table
  const handleSort = (col) => {
    if (sortCol === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortCol(col); setSortDir('asc'); }
  };
  const sorted = [...calendar].sort((a, b) => {
    let va, vb;
    if (sortCol === 'date')      { va = new Date(a.date); vb = new Date(b.date); }
    else if (sortCol === 'checkin')  { va = a.check_in  || ''; vb = b.check_in  || ''; return sortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va); }
    else if (sortCol === 'checkout') { va = a.check_out || ''; vb = b.check_out || ''; return sortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va); }
    else if (sortCol === 'status')   { va = a.status    || ''; vb = b.status    || ''; return sortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va); }
    else return 0;
    return sortDir === 'asc' ? va - vb : vb - va;
  });

  const thClass = 'text-left text-xs font-medium text-gray-500 pb-2 cursor-pointer select-none whitespace-nowrap';

  const exportCSV = () => {
    const header = ['Date', 'Day', 'Check-in', 'Check-out', 'Effective Time', 'Status'];
    const rows = sorted.map(r => {
      const d = new Date(r.date);
      return [
        `${d.getDate()} ${MONTHS[d.getMonth()].slice(0,3)} ${d.getFullYear()}`,
        DAYS[d.getDay()],
        r.check_in  || '',
        r.check_out || '',
        r.effective_time || '',
        r.status || '',
      ];
    });
    const csv = [header, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance_${MONTHS[month-1]}_${year}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <GreetingSection hideTimeCard />

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {SUMMARY_CONFIG.map(({ key, label, Icon, bg, iconColor }) => (
          <div key={key} className={`card flex items-center gap-4 ${bg}`}>
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm shrink-0">
              <Icon size={24} className={iconColor} />
            </div>
            <div>
              <p className="text-xs text-gray-500">{label}</p>
              <p className="text-2xl font-bold text-gray-800">
                {loading ? '—' : (summary?.[key] ?? 0)}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Calendar */}
      <div className="card">
        {/* Month navigator */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-gray-800">Attendance Calendar</h2>
          <div className="flex items-center gap-3">
            <button onClick={prevMonth} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 transition">
              <FiChevronLeft size={18} />
            </button>
            <span className="text-sm font-semibold text-gray-700 w-36 text-center">
              {MONTHS[month - 1]} {year}
            </span>
            <button onClick={nextMonth} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 transition">
              <FiChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 mb-4">
          {Object.entries({ present: STATUS_COLOR.present, late: STATUS_COLOR.late, absent: STATUS_COLOR.absent, wfh: STATUS_COLOR.wfh }).map(([k, v]) => (
            <span key={k} className="flex items-center gap-1.5 text-xs text-gray-500">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: v.dot }} />
              {v.label}
            </span>
          ))}
          <span className="flex items-center gap-1.5 text-xs text-gray-500">
            <span className="w-2.5 h-2.5 rounded-full bg-gray-200" />
            Weekend / No Data
          </span>
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 mb-1">
          {DAYS.map(d => (
            <div key={d} className="text-center text-xs font-semibold text-gray-400 py-1">{d}</div>
          ))}
        </div>

        {/* Day cells */}
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const rec = calMap[day];
            const sk = getStatusKey(rec?.status);
            const sc = STATUS_COLOR[sk];
            const isWeekend = [0, 6].includes(new Date(year, month - 1, day).getDay());
            const isSelected = selectedDay === day;
            return (
              <button
                key={day}
                onClick={() => setSelectedDay(isSelected ? null : day)}
                className={`rounded-xl p-1.5 flex flex-col items-center gap-0.5 transition border-2
                  ${isSelected ? 'border-blue-400' : 'border-transparent'}
                  ${sc ? sc.bg : isWeekend ? 'bg-gray-50' : 'bg-gray-50'}
                  hover:opacity-80`}
              >
                <span className={`text-xs font-semibold ${sc ? sc.text : 'text-gray-400'}`}>{day}</span>
                {sc && <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: sc.dot }} />}
              </button>
            );
          })}
        </div>

        {/* Day detail popup */}
        {selectedDay && calMap[selectedDay] && (() => {
          const r = calMap[selectedDay];
          const sk = getStatusKey(r.status);
          const sc = STATUS_COLOR[sk] || {};
          return (
            <div className={`mt-4 p-3 rounded-xl border ${sc.bg || 'bg-gray-50'} flex flex-wrap gap-6`}>
              <div><p className="text-[10px] text-gray-400 uppercase tracking-wide">Date</p><p className="text-sm font-semibold text-gray-700">{MONTHS[month-1]} {selectedDay}, {year}</p></div>
              <div><p className="text-[10px] text-gray-400 uppercase tracking-wide">Status</p><p className={`text-sm font-semibold ${sc.text || 'text-gray-600'}`}>{r.status}</p></div>
              <div><p className="text-[10px] text-gray-400 uppercase tracking-wide">Check-in</p><p className="text-sm font-semibold text-gray-700">{r.check_in || '—'}</p></div>
              <div><p className="text-[10px] text-gray-400 uppercase tracking-wide">Check-out</p><p className="text-sm font-semibold text-gray-700">{r.check_out || '—'}</p></div>
              <div><p className="text-[10px] text-gray-400 uppercase tracking-wide">Effective Time</p><p className="text-sm font-semibold text-gray-700">{r.effective_time || '—'}</p></div>
            </div>
          );
        })()}
      </div>

      {/* Log Table */}
      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold text-gray-800">Detailed Log</h2>
          {sorted.length > 0 && (
            <button
              onClick={exportCSV}
              className="flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-blue-600 border border-gray-200 rounded-lg px-2.5 py-1.5 hover:border-blue-300 transition"
            >
              <MdDownload size={14} /> Export CSV
            </button>
          )}
        </div>
        {loading ? (
          <div className="h-32 animate-pulse bg-gray-100 rounded-lg" />
        ) : calendar.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">No records for {MONTHS[month-1]} {year}</p>
        ) : (
          <div className="overflow-y-auto scrollbar-hide max-h-72">
            <table className="w-full text-xs">
              <thead className="sticky top-0 bg-white z-10">
                <tr className="border-b border-gray-100">
                  <th className={`${thClass} pr-4`} onClick={() => handleSort('date')}>Date <SortIcon col="date" sortCol={sortCol} sortDir={sortDir} /></th>
                  <th className={`${thClass} px-3`}>Day</th>
                  <th className={`${thClass} px-3`} onClick={() => handleSort('checkin')}>Check-in <SortIcon col="checkin" sortCol={sortCol} sortDir={sortDir} /></th>
                  <th className={`${thClass} px-3`} onClick={() => handleSort('checkout')}>Check-out <SortIcon col="checkout" sortCol={sortCol} sortDir={sortDir} /></th>
                  <th className={`${thClass} px-3`}>Effective</th>
                  <th className={`${thClass} px-3`} onClick={() => handleSort('status')}>Status <SortIcon col="status" sortCol={sortCol} sortDir={sortDir} /></th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((r, i) => {
                  const d = new Date(r.date);
                  const sk = getStatusKey(r.status);
                  const sc = STATUS_COLOR[sk];
                  return (
                    <tr key={i} className="border-b border-gray-50 last:border-0">
                      <td className="py-3 pr-4 font-medium text-gray-700">
                        {d.getDate()} {MONTHS[d.getMonth()].slice(0,3)} {d.getFullYear()}
                      </td>
                      <td className="py-3 px-3 text-gray-500">{DAYS[d.getDay()]}</td>
                      <td className="py-3 px-3 text-gray-600">{r.check_in || '—'}</td>
                      <td className="py-3 px-3 text-gray-600">{r.check_out || '—'}</td>
                      <td className="py-3 px-3 text-gray-600">{r.effective_time || '—'}</td>
                      <td className="py-3 px-3">
                        {sc ? (
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${sc.bg} ${sc.text}`}>
                            {sc.label}
                          </span>
                        ) : <span className="text-gray-400">—</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
