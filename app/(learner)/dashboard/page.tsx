'use client';

import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { BadgeDisplay } from '@/components/dashboard/BadgeDisplay';
import { usePointsStore } from '@/store/pointsStore';
import { calculateBadgeTier } from '@/types/points';
import { useEffect, useState } from 'react';

/**
 * Calculate user rank from mock leaderboard
 * In a real app, this would come from an API
 */
function calculateUserRank(totalPoints: number): number {
  const mockUsers = [
    3200, 2950, 2600, 2100, 1950, 1850, 1750, 1600, 1500, 1450, 1300, 1250, 1100, 950, 850,
  ];
  return mockUsers.filter((points) => points > totalPoints).length + 1;
}

export default function DashboardPage() {
  const { totalPoints } = usePointsStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const badge = calculateBadgeTier(totalPoints);
  const rank = calculateUserRank(totalPoints);

  // Don't render until mounted to avoid hydration mismatch
  if (!mounted) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse rounded-3xl border border-white/70 bg-slate-200 h-48" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-white/70 bg-[linear-gradient(135deg,_rgba(79,70,229,0.96),_rgba(124,58,237,0.92))] px-6 py-8 text-white shadow-xl shadow-indigo-900/15 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <Badge className="border-white/20 bg-white/10 text-white" variant="neutral">
              Learner overview
            </Badge>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Your learning space is ready for the next session.
            </h1>
            <p className="max-w-xl text-sm text-indigo-100 sm:text-base">
              Track your progress, earn badges, and climb the leaderboard as you master languages.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:max-w-sm sm:grid-cols-3">
            <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.2em] text-indigo-100">
                Streak
              </p>
              <p className="mt-2 text-2xl font-semibold">7</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.2em] text-indigo-100">
                Rank
              </p>
              <p className="mt-2 text-2xl font-semibold">#{rank}</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.2em] text-indigo-100">
                Points
              </p>
              <p className="mt-2 text-2xl font-semibold">{totalPoints}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-6 md:grid-cols-2">
          <Card
            subtitle="Your learning progress"
            title="Progress Summary"
            content={
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <span>Module completion</span>
                    <span>68%</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-100">
                    <div className="h-3 w-[68%] rounded-full bg-indigo-600" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-2xl bg-slate-50 p-3">
                    <p className="text-slate-500">Lessons done</p>
                    <p className="mt-1 text-lg font-semibold text-slate-950">17</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-3">
                    <p className="text-slate-500">Next milestone</p>
                    <p className="mt-1 text-lg font-semibold text-slate-950">Module 4</p>
                  </div>
                </div>
              </div>
            }
          />
          <Card
            subtitle="Points earned from modules and tests"
            title="Current Points"
            content={
              <div className="flex h-full flex-col justify-between gap-5">
                <div>
                  <p className="text-4xl font-semibold text-slate-950">
                    {totalPoints.toLocaleString()}
                  </p>
                  <p className="mt-2 text-sm text-slate-500">
                    Total points earned
                  </p>
                </div>
                <Badge variant={badge === 'gold' ? 'gold' : badge === 'silver' ? 'silver' : 'neutral'}>
                  {badge === 'gold' ? 'Gold Badge' : badge === 'silver' ? 'Silver Badge' : 'Keep Going'}
                </Badge>
              </div>
            }
          />
          <Card
            subtitle="Achievement milestone"
            title="Current Badge"
            content={<BadgeDisplay totalPoints={totalPoints} size="medium" />}
          />
          <Card
            subtitle="Next action"
            title="Continue Learning"
            content={
              <div className="space-y-4">
                <div className="rounded-2xl border border-dashed border-indigo-200 bg-indigo-50/60 p-4">
                  <p className="text-sm font-semibold text-slate-900">
                    Keep earning points
                  </p>
                  <p className="mt-2 text-sm text-slate-600">
                    Complete modules and tests to unlock badges and improve your rank.
                  </p>
                </div>
                <Link
                  className="inline-flex min-h-11 items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                  href="/map"
                >
                  Open map →
                </Link>
              </div>
            }
          />
        </div>

        <Card
          subtitle="Current standings"
          title="Your Ranking"
          content={
            <div className="space-y-4">
              <div className="rounded-2xl border-2 border-indigo-200 bg-indigo-50 p-4">
                <p className="text-sm font-medium text-indigo-700">Your Rank</p>
                <p className="mt-3 text-5xl font-bold text-indigo-600">#{rank}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm font-medium text-slate-500">Total Points</p>
                <p className="mt-2 text-2xl font-bold text-slate-900">{totalPoints}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm font-medium text-slate-500">Badge</p>
                <p className="mt-2 text-3xl">
                  {badge === 'gold' ? '🥇' : badge === 'silver' ? '🥈' : '◆'}
                </p>
              </div>
              <Link
                className="mt-4 inline-flex w-full items-center justify-center rounded-lg border border-indigo-300 bg-indigo-50 px-4 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100"
                href="/leaderboard"
              >
                View Leaderboard →
              </Link>
            </div>
          }
        />
      </section>
    </div>
  );
}
