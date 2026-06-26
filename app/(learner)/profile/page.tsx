'use client';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Loader } from '@/components/ui/Loader';
import { BadgeDisplay } from '@/components/dashboard/BadgeDisplay';
import { useAuth } from '@/hooks/useAuth';
import { usePointsStore } from '@/store/pointsStore';
import { calculateBadgeTier } from '@/types/points';
import { useEffect, useState } from 'react';
import Link from 'next/link';

/**
 * Calculate user rank from mock leaderboard
 */
function calculateUserRank(totalPoints: number): number {
  const mockUsers = [
    3200, 2950, 2600, 2100, 1950, 1850, 1750, 1600, 1500, 1450, 1300, 1250, 1100, 950, 850,
  ];
  return mockUsers.filter((points) => points > totalPoints).length + 1;
}

export default function ProfilePage() {
  const { loading, role, user } = useAuth();
  const { totalPoints } = usePointsStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (loading && !user) {
    return (
      <div className="flex min-h-[20rem] items-center justify-center">
        <Loader label="Loading profile" size="large" />
      </div>
    );
  }

  if (!mounted) {
    return (
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="animate-pulse rounded-2xl border border-slate-200 h-96" />
        <div className="animate-pulse rounded-2xl border border-slate-200 h-96" />
      </div>
    );
  }

  const initials = user?.name
    ? user.name
        .split(' ')
        .slice(0, 2)
        .map((segment) => segment[0]?.toUpperCase())
        .join('')
    : 'CT';

  const badge = calculateBadgeTier(totalPoints);
  const rank = calculateUserRank(totalPoints);

  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <Card
        title="Profile"
        subtitle="Learner identity and stats"
        content={
          <div className="space-y-6">
            <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
              <div className="inline-flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-500 text-2xl font-semibold text-white shadow-lg shadow-indigo-600/20">
                {initials}
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-semibold text-slate-950">
                  {user?.name ?? 'CrossTongue Learner'}
                </p>
                <p className="text-sm text-slate-500">
                  {user?.email ?? 'No email available'}
                </p>
                <p className="text-sm font-medium capitalize text-indigo-600">
                  {role ?? 'learner'}
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Display Name</p>
                <p className="mt-2 text-base font-semibold text-slate-950">
                  {user?.name ?? 'Pending'}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Email Address</p>
                <p className="mt-2 text-base font-semibold text-slate-950">
                  {user?.email ?? 'Pending'}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Role</p>
                <p className="mt-2 text-base font-semibold capitalize text-slate-950">
                  {role ?? 'learner'}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Member Since</p>
                <p className="mt-2 text-base font-semibold text-slate-950">
                  Recently joined
                </p>
              </div>
            </div>
          </div>
        }
        footer={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button variant="primary">Change Avatar</Button>
            <Button variant="outline">Edit Profile</Button>
          </div>
        }
      />

      <Card
        title="Learning Stats"
        subtitle="Gamification and achievements"
        content={
          <div className="space-y-6">
            {/* Ranking Section */}
            <div className="space-y-3">
              <h3 className="font-semibold text-slate-900">Global Ranking</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border-2 border-indigo-200 bg-indigo-50 p-4 text-center">
                  <p className="text-xs uppercase tracking-[0.2em] text-indigo-700">Your Rank</p>
                  <p className="mt-2 text-4xl font-bold text-indigo-600">#{rank}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4 text-center">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Total Points</p>
                  <p className="mt-2 text-3xl font-bold text-slate-900">{totalPoints}</p>
                </div>
              </div>
              <Link
                className="block w-full rounded-lg border border-indigo-300 bg-indigo-50 px-4 py-2 text-center text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100"
                href="/leaderboard"
              >
                View Full Leaderboard
              </Link>
            </div>

            {/* Badge Section */}
            <div className="space-y-3 border-t border-slate-200 pt-4">
              <h3 className="font-semibold text-slate-900">Current Achievement</h3>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <BadgeDisplay totalPoints={totalPoints} size="medium" />
              </div>
            </div>

            {/* Stats Grid */}
            <div className="space-y-3 border-t border-slate-200 pt-4">
              <h3 className="font-semibold text-slate-900">Quick Stats</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-xs text-slate-500">Badge Tier</p>
                  <p className="mt-2 text-2xl">
                    {badge === 'gold' ? '🥇 Gold' : badge === 'silver' ? '🥈 Silver' : '◆ None'}
                  </p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-xs text-slate-500">Next Milestone</p>
                  <p className="mt-2 text-sm font-semibold text-slate-900">
                    {badge === 'gold'
                      ? 'You have Gold!'
                      : badge === 'silver'
                        ? `${2500 - totalPoints} pts to Gold`
                        : `${1000 - totalPoints} pts to Silver`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        }
      />
    </div>
  );
}
