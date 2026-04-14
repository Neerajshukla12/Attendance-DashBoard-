import React, { useState, useEffect } from 'react';
import { MdAccessTime } from 'react-icons/md';
import { useUser } from '../context/UserContext.jsx';

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good Morning';
  if (h < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export function TimeCard() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const formatted = now.toLocaleString('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: true,
  });

  return (
    <div className="flex items-center gap-2 bg-white border border-gray-100 rounded-xl px-4 py-2.5 shadow-sm">
      <div>
        <p className="text-xs text-gray-400">Current Time</p>
        <p className="text-sm font-semibold text-gray-800">{formatted}</p>
      </div>
      <MdAccessTime size={24} className="text-gray-400" />
    </div>
  );
}

export default function GreetingSection({ hideTimeCard = false }) {
  const user = useUser();
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const formatted = now.toLocaleString('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: true,
  });

  return (
    <div className="flex items-start justify-between mb-5">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          {getGreeting()}, {user?.name?.split(' ')[0] || 'Neeraj'}!
        </h1>
        <p className="text-sm text-gray-500 mt-0.5">
          You have {user?.pending_leaves || 2} leave request pending
        </p>
      </div>
      {!hideTimeCard && (
        <div className="flex items-center gap-2 bg-white border border-gray-100 rounded-xl px-4 py-2.5 shadow-sm">
          <div>
            <p className="text-xs text-gray-400">Current Time</p>
            <p className="text-sm font-semibold text-gray-800">{formatted}</p>
          </div>
          <MdAccessTime size={24} className="text-gray-400" />
        </div>
      )}
    </div>
  );
}
