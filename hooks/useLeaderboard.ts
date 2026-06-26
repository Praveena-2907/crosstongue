'use client';

import type { LeaderboardEntry } from '@/types/points';

export function useLeaderboard() {
  return {
    entries: [] as LeaderboardEntry[],
    setEntries: (entries: LeaderboardEntry[]) => {
      void entries;
    },
  };
}
