import React from 'react';
const colors = ['from-blue-500 to-blue-700','from-purple-500 to-purple-700','from-emerald-500 to-emerald-700','from-orange-500 to-orange-700','from-pink-500 to-pink-700','from-teal-500 to-teal-700','from-indigo-500 to-indigo-700','from-rose-500 to-rose-700'];
function getColor(initials: string) { return colors[initials.charCodeAt(0) % colors.length]; }
interface Props { initials: string; size?: 'sm' | 'md' | 'lg'; }
export default function Avatar({ initials, size = 'md' }: Props) {
  const sizeClass = { sm: 'w-7 h-7 text-xs', md: 'w-9 h-9 text-xs', lg: 'w-11 h-11 text-sm' }[size];
  return <div className={`${sizeClass} rounded-full bg-gradient-to-br ${getColor(initials)} flex items-center justify-center text-white font-bold flex-shrink-0`}>{initials}</div>;
}
