'use client';

import { LeaderboardRow } from './LeaderboardRow';
import type { LeaderboardEntry } from '@/types/points';

type LeaderboardTableProps = {
  entries: LeaderboardEntry[];
  currentUserId?: string;
  showAll?: boolean;
};

export function LeaderboardTable({ entries, currentUserId, showAll = true }: LeaderboardTableProps) {
  const displayEntries = showAll ? entries : entries.slice(0, 10);

  if (entries.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 px-6 py-12 text-center">
        <p className="text-slate-600">No leaderboard data available yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="grid gap-3">
        {displayEntries.map((entry) => (
          <LeaderboardRow
            key={entry.userId}
            entry={entry}
            isCurrentUser={currentUserId ? entry.userId === currentUserId : false}
          />
        ))}
      </div>

      {entries.length > 10 && !showAll && (
        <div className="text-center pt-4">
          <p className="text-sm text-slate-600">
            Showing top 10 of {entries.length} learners
          </p>
        </div>
      )}
    </div>
  );
}

