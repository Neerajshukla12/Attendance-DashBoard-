import React from 'react';
export function SkeletonCard() {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="w-10 h-10 rounded-xl animate-skeleton" />
        <div className="w-16 h-4 rounded-full animate-skeleton" />
      </div>
      <div className="w-20 h-7 rounded-lg animate-skeleton mb-1" />
      <div className="w-28 h-4 rounded-lg animate-skeleton" />
    </div>
  );
}
export function SkeletonTable() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 py-3">
          <div className="w-9 h-9 rounded-full animate-skeleton flex-shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="w-32 h-4 rounded animate-skeleton" />
            <div className="w-20 h-3 rounded animate-skeleton" />
          </div>
          <div className="w-20 h-4 rounded animate-skeleton hidden sm:block" />
          <div className="w-24 h-4 rounded animate-skeleton hidden md:block" />
          <div className="w-16 h-6 rounded-full animate-skeleton" />
        </div>
      ))}
    </div>
  );
}
