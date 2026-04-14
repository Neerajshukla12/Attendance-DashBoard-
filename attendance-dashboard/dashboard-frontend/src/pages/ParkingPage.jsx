import React, { useState, useEffect, useMemo } from 'react';
import { MdDirectionsCar, MdCheckCircle, MdCancel } from 'react-icons/md';
import { fetchParkingSlots, reserveParkingSlot, releaseParkingSlot } from '../api.js';

const ROWS = ['A', 'B', 'C'];
const COLS = Array.from({ length: 10 }, (_, i) => i + 1);

function SlotCell({ slot, onClick }) {
  let bg, border, label, textColor;

  if (slot.mine) {
    bg = 'bg-blue-500'; border = 'border-blue-600'; textColor = 'text-white'; label = 'You';
  } else if (slot.occupied) {
    bg = 'bg-red-100'; border = 'border-red-200'; textColor = 'text-red-500'; label = slot.occupantName || '●';
  } else {
    bg = 'bg-green-50'; border = 'border-green-200'; textColor = 'text-green-600'; label = 'Free';
  }

  return (
    <button
      onClick={() => onClick(slot)}
      disabled={slot.occupied && !slot.mine}
      title={slot.occupied ? (slot.mine ? 'Your slot — click to release' : slot.occupantName) : `Reserve ${slot.id}`}
      className={`flex flex-col items-center justify-center rounded-lg border-2 ${bg} ${border}
        h-14 text-[10px] font-semibold transition-all duration-150
        ${!slot.occupied ? 'hover:bg-green-100 hover:border-green-400 cursor-pointer' : ''}
        ${slot.mine ? 'hover:bg-blue-600 cursor-pointer' : ''}
        ${slot.occupied && !slot.mine ? 'cursor-default opacity-80' : ''}
      `}
    >
      <MdDirectionsCar size={16} className={textColor} />
      <span className={`mt-0.5 ${textColor} truncate max-w-[56px] px-0.5`}>{slot.id}</span>
      <span className={`text-[9px] ${textColor} opacity-80 truncate max-w-[56px] px-0.5`}>{label}</span>
    </button>
  );
}

export default function ParkingPage() {
  const [slots,   setSlots]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy,    setBusy]    = useState(false);
  const [toast,   setToast]   = useState(null);

  useEffect(() => {
    fetchParkingSlots()
      .then(setSlots)
      .catch(() => setSlots([]))
      .finally(() => setLoading(false));
  }, []);

  // Auto-clear toast after 3s; cleanup on unmount avoids state update on dead component
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (msg, type = 'success') => setToast({ msg, type });

  const handleSlotClick = async (slot) => {
    if (busy) return;
    setBusy(true);
    try {
      if (slot.mine) {
        const res = await releaseParkingSlot();
        setSlots(res.slots);
        showToast('Slot released successfully');
      } else if (!slot.occupied) {
        const res = await reserveParkingSlot(slot.id);
        setSlots(res.slots);
        showToast(`Slot ${slot.id} reserved!`);
      }
    } catch {
      showToast('Action failed. Please try again.', 'error');
    } finally {
      setBusy(false);
    }
  };

  // Single-pass derivation — recomputed only when slots changes
  const { total, occupied, free, mySlot, byRow } = useMemo(() => {
    let occupiedCount = 0;
    let mySlot = null;
    for (const s of slots) {
      if (s.occupied) occupiedCount++;
      if (s.mine) mySlot = s;
    }
    const byRow = ROWS.reduce((acc, r) => {
      acc[r] = COLS.map(c => slots.find(s => s.id === `${r}-${c}`)).filter(Boolean);
      return acc;
    }, {});
    return { total: slots.length, occupied: occupiedCount, free: slots.length - occupiedCount, mySlot, byRow };
  }, [slots]);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-800">Parking</h1>
          <p className="text-xs text-gray-400">Click a free slot to reserve · click your slot to release</p>
        </div>

        {/* My slot badge */}
        {mySlot ? (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-200 rounded-xl">
            <MdCheckCircle size={16} className="text-blue-500" />
            <span className="text-xs font-semibold text-blue-700">Your slot: <strong>{mySlot.id}</strong></span>
          </div>
        ) : (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-xl">
            <MdCancel size={16} className="text-gray-400" />
            <span className="text-xs text-gray-500">No slot reserved</span>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Total Slots', value: total,    color: 'text-gray-700' },
          { label: 'Occupied',    value: occupied,  color: 'text-red-500'  },
          { label: 'Available',   value: free,      color: 'text-green-600'},
        ].map(({ label, value, color }) => (
          <div key={label} className="card text-center">
            <p className={`text-2xl font-bold ${color}`}>{loading ? '—' : value}</p>
            <p className="text-xs text-gray-400">{label}</p>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 flex-wrap">
        {[
          { color: 'bg-green-50 border-green-200',  label: 'Available' },
          { color: 'bg-red-100 border-red-200',     label: 'Occupied'  },
          { color: 'bg-blue-500 border-blue-600',   label: 'Your Slot' },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-1.5">
            <div className={`w-4 h-4 rounded border-2 ${color}`} />
            <span className="text-xs text-gray-500">{label}</span>
          </div>
        ))}
      </div>

      {/* Parking grid */}
      <div className="card overflow-x-auto">
        {loading ? (
          <div className="h-48 animate-pulse bg-gray-100 rounded-lg" />
        ) : (
          <div className="space-y-4 min-w-[600px]">
            {ROWS.map(row => (
              <div key={row}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold text-gray-500 w-4">Row {row}</span>
                  <div className="flex-1 h-px bg-gray-100" />
                </div>
                <div className="grid grid-cols-10 gap-2">
                  {byRow[row].map(slot => (
                    <SlotCell key={slot.id} slot={slot} onClick={handleSlotClick} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Toast */}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl shadow-lg text-sm font-semibold transition-all
          ${toast.type === 'error' ? 'bg-red-500 text-white' : 'bg-green-500 text-white'}`}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}
