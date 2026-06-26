'use client';

import { calculateBadgeTier, getBadgeDetails } from '@/types/points';
import { Badge } from '@/components/ui/Badge';

type BadgeDisplayProps = {
  totalPoints: number;
  size?: 'small' | 'medium' | 'large';
};

export function BadgeDisplay({ totalPoints, size = 'medium' }: BadgeDisplayProps) {
  const tier = calculateBadgeTier(totalPoints);
  const badgeDetails = getBadgeDetails(tier);

  if (!badgeDetails) {
    return (
      <div className="space-y-2">
        <p className="text-sm font-semibold text-slate-600">Badge Progress</p>
        <p className="text-xs text-slate-500">
          {totalPoints} / 1,000 points for Silver Badge
        </p>
      </div>
    );
  }

  const sizeClasses = {
    small: 'h-8 w-8 text-sm',
    medium: 'h-12 w-12 text-xl',
    large: 'h-16 w-16 text-3xl',
  };

  const badgeColor = tier === 'gold' ? 'gold' : 'silver';

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <div
          className={`inline-flex items-center justify-center rounded-2xl ${
            tier === 'gold'
              ? 'bg-gradient-to-br from-amber-300 to-amber-500 shadow-lg shadow-amber-400/30'
              : 'bg-gradient-to-br from-slate-300 to-slate-400 shadow-lg shadow-slate-400/30'
          } ${sizeClasses[size]}`}
        >
          <span>{badgeDetails.icon}</span>
        </div>
        <div>
          <p className="font-semibold text-slate-900">{badgeDetails.name} Badge</p>
          <p className="text-xs text-slate-600">{badgeDetails.description}</p>
        </div>
      </div>
      <Badge variant={badgeColor}>{badgeDetails.name}</Badge>
    </div>
  );
}

