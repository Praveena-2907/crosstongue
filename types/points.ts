export type PointsBreakdown = {
  modulePoints: number;
  testPoints: number;
  bonusPoints: number;
};

export type PointsState = {
  totalPoints: number;
  pointsByModule: Record<string, PointsBreakdown>;
  addModulePoints: (moduleId: string, points: number) => void;
  addTestPoints: (moduleId: string, points: number, bonus?: number) => void;
  resetPoints: () => void;
};

export const MODULE_COMPLETION_POINTS = 100;
export const TEST_COMPLETION_POINTS = 50;
export const PERFECT_SCORE_BONUS = 25;

// Badge tiers based on total points
export const BADGE_SILVER_THRESHOLD = 1000;
export const BADGE_GOLD_THRESHOLD = 2500;

export type BadgeTier = 'none' | 'silver' | 'gold';

export type Badge = {
  id: string;
  name: string;
  tier: BadgeTier;
  icon: string;
  threshold: number;
  description?: string;
};

export type UserPoints = {
  userId: string;
  points: number;
  badges: Badge[];
};

export type LeaderboardEntry = {
  userId: string;
  name: string;
  avatar?: string;
  points: number;
  badge: BadgeTier;
  rank: number;
};

export type MockLeaderboardUser = {
  id: string;
  name: string;
  points: number;
  avatar: string;
};

// Mock badge definitions
export const SILVER_BADGE: Badge = {
  id: 'silver',
  name: 'Silver',
  tier: 'silver',
  icon: '🥈',
  threshold: BADGE_SILVER_THRESHOLD,
  description: 'Earned 1,000+ points',
};

export const GOLD_BADGE: Badge = {
  id: 'gold',
  name: 'Gold',
  tier: 'gold',
  icon: '🥇',
  threshold: BADGE_GOLD_THRESHOLD,
  description: 'Earned 2,500+ points',
};

/**
 * Calculate badge tier based on total points
 */
export function calculateBadgeTier(totalPoints: number): BadgeTier {
  if (totalPoints >= BADGE_GOLD_THRESHOLD) return 'gold';
  if (totalPoints >= BADGE_SILVER_THRESHOLD) return 'silver';
  return 'none';
}

/**
 * Get badge details for a tier
 */
export function getBadgeDetails(tier: BadgeTier): Badge | null {
  switch (tier) {
    case 'gold':
      return GOLD_BADGE;
    case 'silver':
      return SILVER_BADGE;
    default:
      return null;
  }
}
