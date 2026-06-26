'use client';

import { Button } from '@/components/ui/Button';

interface Props {
  correct: number;
  total: number;
  pointsEarned: number;
  bonusEarned: number;
  totalPoints: number;
  onContinue: () => void;
  onReturnToMap: () => void;
}

export function ScoreSummary({ correct, total, pointsEarned, bonusEarned, totalPoints, onContinue, onReturnToMap }: Props) {
  const pct = Math.round((correct / total) * 100);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-indigo-50 py-8">
      <div className="w-full max-w-xl rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
        <div className="rounded-[1.5rem] bg-indigo-50 p-6 text-center shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-indigo-700">Score Summary</p>
          <h2 className="mt-4 text-3xl font-bold text-indigo-900">{correct}/{total}</h2>
          <p className="mt-2 text-sm text-slate-600">Percentage: {pct}%</p>
        </div>

        <div className="mt-6 grid gap-4 rounded-[1.5rem] border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-700">Points Earned</span>
            <span className="font-semibold text-indigo-700">+{pointsEarned}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-700">Perfect Score Bonus</span>
            <span className="font-semibold text-amber-600">+{bonusEarned}</span>
          </div>
          <div className="flex items-center justify-between border-t pt-3">
            <span className="text-sm text-slate-700">Total Points</span>
            <span className="text-xl font-bold text-green-700">{totalPoints}</span>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Button variant="outline" onClick={onReturnToMap}>Return to Map</Button>
          <Button onClick={onContinue}>Continue Learning</Button>
        </div>
      </div>
    </div>
  );
}

export default ScoreSummary;
