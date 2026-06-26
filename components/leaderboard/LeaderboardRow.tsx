import { Badge } from '@/components/ui/Badge';
import { getBadgeDetails, type LeaderboardEntry } from '@/types/points';

type LeaderboardRowProps = {
  entry: LeaderboardEntry;
  isCurrentUser?: boolean;
};

export function LeaderboardRow({ entry, isCurrentUser }: LeaderboardRowProps) {
  const badgeDetails = getBadgeDetails(entry.badge);
  
  // Special styling for top 3
  const isTopThree = entry.rank <= 3;
  const rankColors = {
    1: 'from-amber-400 to-amber-600',
    2: 'from-slate-300 to-slate-400',
    3: 'from-orange-300 to-orange-400',
  };
  
  const baseRowClass = isCurrentUser ? 'ring-2 ring-indigo-400 bg-indigo-50' : '';
  const topThreeClass = isTopThree ? 'border-l-4 border-indigo-600' : '';

  return (
    <div
      className={`flex items-center gap-4 rounded-xl border border-slate-200 px-4 py-3 transition-all duration-200 sm:px-6 sm:py-4 ${baseRowClass} ${topThreeClass} ${
        isCurrentUser ? 'shadow-md' : 'hover:shadow-md'
      }`}
    >
      {/* Rank */}
      <div className="flex w-12 flex-shrink-0 items-center justify-center">
        {isTopThree ? (
          <div
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${rankColors[entry.rank as 1 | 2 | 3]} font-bold text-white shadow-lg`}
          >
            {entry.rank === 1 && '🥇'}
            {entry.rank === 2 && '🥈'}
            {entry.rank === 3 && '🥉'}
          </div>
        ) : (
          <span className="text-lg font-semibold text-slate-600">#{entry.rank}</span>
        )}
      </div>

      {/* Avatar */}
      <div className="flex-shrink-0">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 text-sm font-bold text-white shadow-md">
          {entry.avatar || entry.name.substring(0, 2).toUpperCase()}
        </div>
      </div>

      {/* Name and rank */}
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-slate-900 truncate">
          {entry.name}
          {isCurrentUser && (
            <span className="ml-2 inline-block rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-medium text-indigo-700">
              You
            </span>
          )}
        </p>
        <p className="text-xs text-slate-500 mt-1">
          Rank #{entry.rank}
        </p>
      </div>

      {/* Badge */}
      {badgeDetails && (
        <div className="flex-shrink-0 flex items-center gap-2">
          <span className="text-xl">{badgeDetails.icon}</span>
          <Badge variant={entry.badge === 'gold' ? 'gold' : 'silver'}>
            {badgeDetails.name}
          </Badge>
        </div>
      )}

      {/* Points */}
      <div className="flex-shrink-0 text-right">
        <p className="text-lg font-bold text-indigo-600">
          {entry.points.toLocaleString()}
        </p>
        <p className="text-xs text-slate-500">points</p>
      </div>
    </div>
  );
}

