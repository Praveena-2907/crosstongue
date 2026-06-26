'use client';

import React from 'react';
import { usePointsStore } from '@/store/pointsStore';

export function PointsCard() {
  const { totalPoints, pointsByModule } = usePointsStore();

  const recent = Object.entries(pointsByModule).slice(-1)[0];
  const recentPoints = recent ? Object.values(recent[1]).reduce((sum, value) => sum + value, 0) : 0;

  return (
    <div className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-slate-500">Total Points</p>
          <p className="mt-2 text-3xl font-bold text-indigo-700">{totalPoints}</p>
        </div>
        <div className="rounded-3xl bg-amber-50 px-4 py-3 text-right">
          <p className="text-xs uppercase tracking-[0.25em] text-amber-700">Recent</p>
          <p className="mt-2 text-2xl font-semibold text-amber-600">+{recentPoints}</p>
        </div>
      </div>
    </div>
  );
}

export default PointsCard;
