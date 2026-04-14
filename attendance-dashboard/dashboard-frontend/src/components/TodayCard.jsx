import React, { useState, useEffect } from 'react';
import { CircularProgressbarWithChildren, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { MdFingerprint } from 'react-icons/md';
import { fetchAttendanceStatus, markPresent, checkOut } from '../api.js';

function getTimeLeft() {
  const now = new Date();
  const deadline = new Date();
  deadline.setHours(10, 0, 0, 0);
  const ms = Math.max(0, deadline - now);
  const mins = Math.floor(ms / 60000);
  return { ms, mins };
}

export default function TodayCard() {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [marking, setMarking] = useState(false);
  const [checkingOut, setCheckingOut] = useState(false);
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());
  const [secs, setSecs] = useState(59);

  useEffect(() => {
    fetchAttendanceStatus()
      .then(setStatus)
      .catch(() => setStatus({ present: false, check_in: null, check_out: null, effective_time: null, status: 'Absent' }))
      .finally(() => setLoading(false));
  }, []);

  // Tick every second: drives countdown AND live in-office % (computeHoursWorked uses current time)
  useEffect(() => {
    const t = setInterval(() => {
      setTimeLeft(getTimeLeft());
      setSecs((prev) => (prev <= 0 ? 59 : prev - 1));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const handleToggle = async () => {
    const inOffice = status?.present && !status?.check_out;
    if (inOffice) {
      setCheckingOut(true);
      try { const updated = await checkOut(); setStatus(updated); } catch { /* ignore */ }
      setCheckingOut(false);
    } else {
      setMarking(true);
      try { const updated = await markPresent(); setStatus(updated); } catch { /* ignore */ }
      setMarking(false);
    }
  };

  // Parse "HH:MM:SS" effective_time string
  const parseHours = (t) => {
    if (!t) return 0;
    const parts = t.split(':').map(Number);
    return parts[0] + (parts[1] || 0) / 60;
  };

  // Parse 12h check_in like "10:33 AM" → decimal hours
  const parseCheckinHours = (t) => {
    if (!t) return null;
    const match = t.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
    if (!match) return null;
    let h = parseInt(match[1]);
    const m = parseInt(match[2]);
    const period = match[3].toUpperCase();
    if (period === 'PM' && h !== 12) h += 12;
    if (period === 'AM' && h === 12) h = 0;
    return h + m / 60;
  };

  // Live hours: use effective_time if checked out, else compute from check_in to now
  const computeHoursWorked = () => {
    if (status?.effective_time) return parseHours(status.effective_time);
    if (status?.present && status?.check_in && !status?.check_out) {
      const checkInH = parseCheckinHours(status.check_in);
      if (checkInH !== null) {
        const now = new Date();
        const nowH = now.getHours() + now.getMinutes() / 60;
        return Math.max(0, nowH - checkInH);
      }
    }
    return 0;
  };

  const hoursWorked = computeHoursWorked();
  const pct = Math.min(Math.round((hoursWorked / 9) * 100), 100);
  const displayPct = status?.present ? pct : 33;
  const isGood = displayPct >= 80;
  const totalMins = Math.floor(hoursWorked * 60);
  const timeInOffice = totalMins >= 60
    ? `${Math.floor(totalMins / 60)}h ${totalMins % 60}m`
    : `${totalMins}m`;
  const pathColor = status?.present ? '#16a34a' : '#ef4444';

  if (loading) return <div className="card h-56 animate-pulse bg-gray-100 rounded-2xl" />;

  return (
    <div className="card flex flex-col w-full h-full">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-semibold text-gray-800">Today</h2>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${status?.present ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
          {status?.present ? 'Present' : 'Absent'}
        </span>
      </div>
      <div className="border-t border-gray-100 pt-3 flex items-center gap-4 flex-1">
        <div className="flex-1">
          <MdFingerprint size={32} className="text-blue-400 mb-2" />
          {status?.present ? (
            <div className="space-y-1">
              <p className="text-sm text-gray-600">You are marked as present today!</p>
              <p className="text-xs text-gray-400">In: <span className="font-semibold text-gray-600">{status.check_in || '—'}</span>
                {status.check_out && <> &nbsp;·&nbsp; Out: <span className="font-semibold text-gray-600">{status.check_out}</span></>}
              </p>
            </div>
          ) : (
            <>
              <p className="text-sm text-gray-600 leading-snug">You have not marked yourself as present today!</p>
              <p className="text-sm text-gray-500 mt-1">
                Time Left: <span className="text-yellow-500 font-semibold">{String(timeLeft.mins).padStart(2,'0')}m {String(secs).padStart(2,'0')}s</span>
              </p>
            </>
          )}
        </div>
        <div className="w-24 h-24 shrink-0">
          <CircularProgressbarWithChildren
            value={displayPct}
            styles={buildStyles({
              pathColor,
              trailColor: '#e5e7eb',
              strokeLinecap: 'round',
            })}
          >
            <div className="text-center leading-tight">
              <p className="text-sm font-bold text-gray-800">{status?.present ? timeInOffice : '0m'}</p>
              <p className="text-[10px] text-gray-500">in office</p>
              {status?.check_out
                ? <p className={`text-xs font-bold mt-0.5 ${isGood ? 'text-green-500' : 'text-yellow-500'}`}>{isGood ? 'GOOD' : 'LOW'}</p>
                : status?.present
                  ? <p className="text-xs font-bold mt-0.5 text-blue-400">LIVE</p>
                  : null
              }
            </div>
          </CircularProgressbarWithChildren>
        </div>
      </div>
      <div className="mt-auto pt-4">
        {(() => {
          const inOffice = status?.present && !status?.check_out;
          const busy = marking || checkingOut;
          const label = busy
            ? (checkingOut ? 'Checking out…' : 'Checking in…')
            : inOffice ? 'Check-out' : 'Check-in';
          return (
            <button
              onClick={handleToggle}
              disabled={busy}
              className={`w-full py-2.5 text-sm font-semibold rounded-xl transition disabled:opacity-60
                ${inOffice
                  ? 'bg-red-500 text-white hover:bg-red-600'
                  : 'bg-blue-500 text-white hover:bg-blue-600'
                }`}
            >
              {label}
            </button>
          );
        })()}
      </div>
    </div>
  );
}
