import React, { useState, useEffect, useMemo } from 'react';
import { MdChevronLeft, MdChevronRight, MdEvent, MdCake, MdBeachAccess, MdFlag, MdClose } from 'react-icons/md';
import { fetchCalendarEvents } from '../api.js';

// Stable reference — today doesn't change within a session
const _today = new Date();
const todayStr = `${_today.getFullYear()}-${String(_today.getMonth()+1).padStart(2,'0')}-${String(_today.getDate()).padStart(2,'0')}`;

function formatDateStr(year, month, day) {
  return `${year}-${String(month).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
}

const TYPE_CONFIG = {
  Holiday:  { bg: 'bg-green-100',  text: 'text-green-700',  dot: 'bg-green-500',  Icon: MdBeachAccess },
  Meeting:  { bg: 'bg-blue-100',   text: 'text-blue-700',   dot: 'bg-blue-500',   Icon: MdEvent       },
  Deadline: { bg: 'bg-red-100',    text: 'text-red-700',    dot: 'bg-red-500',    Icon: MdFlag        },
  Birthday: { bg: 'bg-purple-100', text: 'text-purple-700', dot: 'bg-purple-500', Icon: MdCake        },
};

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

export default function CalendarPage() {
  const [month, setMonth] = useState(_today.getMonth() + 1);
  const [year,  setYear]  = useState(_today.getFullYear());
  const [events,   setEvents]   = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchCalendarEvents(month, year)
      .then(setEvents)
      .catch(() => setEvents([]))
      .finally(() => setLoading(false));
  }, [month, year]);

  const prevMonth = () => {
    if (month === 1) { setMonth(12); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (month === 12) { setMonth(1); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  };

  const firstDay   = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();

  // Map date string → events[] — only recomputed when events change
  const eventMap = useMemo(() => events.reduce((acc, ev) => {
    if (!acc[ev.date]) acc[ev.date] = [];
    acc[ev.date].push(ev);
    return acc;
  }, {}), [events]);

  // Calendar cells — only recomputed when month/year change
  const cells = useMemo(() => {
    const arr = [];
    for (let i = 0; i < firstDay; i++) arr.push(null);
    for (let d = 1; d <= daysInMonth; d++) arr.push(d);
    return arr;
  }, [firstDay, daysInMonth]);

  // Sorted events for sidebar — immutable sort (never mutate state)
  const sortedEvents = useMemo(() =>
    [...events].sort((a, b) => a.date.localeCompare(b.date)),
  [events]);

  const handleDayClick = (day) => {
    if (!day) return;
    const key = formatDateStr(year, month, day);
    setSelected({ date: key, day, events: eventMap[key] || [] });
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="text-xl font-bold text-gray-800">Calendar</h1>

        {/* Legend */}
        <div className="flex items-center gap-3 flex-wrap">
          {Object.entries(TYPE_CONFIG).map(([type, c]) => (
            <div key={type} className="flex items-center gap-1.5">
              <span className={`w-2.5 h-2.5 rounded-full ${c.dot}`} />
              <span className="text-xs text-gray-500">{type}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Calendar grid */}
        <div className="lg:col-span-2 card">
          {/* Month navigator */}
          <div className="flex items-center justify-between mb-4">
            <button onClick={prevMonth} className="p-1 rounded hover:bg-gray-100 text-gray-500">
              <MdChevronLeft size={22} />
            </button>
            <span className="text-sm font-semibold text-gray-800">{MONTHS[month-1]} {year}</span>
            <button onClick={nextMonth} className="p-1 rounded hover:bg-gray-100 text-gray-500">
              <MdChevronRight size={22} />
            </button>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 mb-1">
            {DAYS.map(d => (
              <div key={d} className="text-center text-[10px] font-semibold text-gray-400 py-1">{d}</div>
            ))}
          </div>

          {/* Day cells */}
          <div className="grid grid-cols-7 gap-1">
            {cells.map((day, idx) => {
              if (!day) return <div key={`empty-${idx}`} />;
              const key = formatDateStr(year, month, day);
              const dayEvs = eventMap[key] || [];
              const isToday = key === todayStr;
              const isSelected = selected?.date === key;

              return (
                <button
                  key={key}
                  onClick={() => handleDayClick(day)}
                  className={`relative flex flex-col items-center pt-1 pb-1.5 rounded-lg min-h-[52px] text-xs transition-colors duration-100
                    ${isSelected ? 'bg-blue-500 text-white' : isToday ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-50 text-gray-700'}
                  `}
                >
                  <span className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-semibold
                    ${isSelected ? 'text-white' : isToday ? 'text-blue-700' : 'text-gray-700'}
                  `}>{day}</span>

                  {/* Event dots */}
                  <div className="flex flex-wrap justify-center gap-0.5 mt-0.5 px-0.5">
                    {dayEvs.slice(0, 3).map((ev, i) => {
                      const c = TYPE_CONFIG[ev.type] || TYPE_CONFIG.Meeting;
                      return (
                        <span
                          key={i}
                          className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white opacity-80' : c.dot}`}
                        />
                      );
                    })}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sidebar: upcoming events + selected day detail */}
        <div className="flex flex-col gap-3">
          {/* Selected day popup */}
          {selected && (
            <div className="card border border-blue-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-gray-700">
                  {MONTHS[month-1]} {selected.day}, {year}
                </span>
                <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600">
                  <MdClose size={15} />
                </button>
              </div>
              {selected.events.length === 0 ? (
                <p className="text-xs text-gray-400 py-2 text-center">No events this day</p>
              ) : (
                <div className="space-y-2">
                  {selected.events.map(ev => {
                    const c = TYPE_CONFIG[ev.type] || TYPE_CONFIG.Meeting;
                    return (
                      <div key={ev.id} className={`flex gap-2 p-2 rounded-lg ${c.bg}`}>
                        <c.Icon size={16} className={c.text + ' mt-0.5 shrink-0'} />
                        <div>
                          <p className={`text-xs font-semibold ${c.text}`}>{ev.title}</p>
                          <p className="text-[10px] text-gray-500 mt-0.5">{ev.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* All events this month */}
          <div className="card flex-1 overflow-y-auto" style={{ maxHeight: 400 }}>
            <h2 className="text-sm font-semibold text-gray-800 mb-3">
              Events in {MONTHS[month-1]}
            </h2>
            {loading ? (
              <div className="space-y-2">
                {Array.from({length:4}).map((_,i) => (
                  <div key={i} className="h-12 rounded-lg bg-gray-100 animate-pulse" />
                ))}
              </div>
            ) : events.length === 0 ? (
              <p className="text-xs text-gray-400 text-center py-6">No events this month</p>
            ) : (
              <div className="space-y-2">
                {sortedEvents.map(ev => {
                    const c = TYPE_CONFIG[ev.type] || TYPE_CONFIG.Meeting;
                    const d = new Date(ev.date);
                    return (
                      <div key={ev.id} className={`flex gap-2 p-2 rounded-lg ${c.bg} cursor-pointer`}
                        onClick={() => setSelected({ date: ev.date, day: d.getDate(), events: eventMap[ev.date] || [] })}
                      >
                        <div className="flex flex-col items-center justify-center w-8 shrink-0">
                          <span className="text-[10px] font-semibold text-gray-500 uppercase">
                            {DAYS[d.getDay()]}
                          </span>
                          <span className={`text-sm font-bold ${c.text}`}>{d.getDate()}</span>
                        </div>
                        <div className="min-w-0">
                          <p className={`text-xs font-semibold ${c.text} truncate`}>{ev.title}</p>
                          <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${c.bg} ${c.text} border border-current border-opacity-20`}>
                            {ev.type}
                          </span>
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
