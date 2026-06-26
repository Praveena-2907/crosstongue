'use client';

import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { LeaderboardTable } from '@/components/leaderboard/LeaderboardTable';
import { calculateBadgeTier, type LeaderboardEntry } from '@/types/points';
import Link from 'next/link';

/**
 * Mock leaderboard data
 * In a real app, this would come from an API
 */
function generateMockLeaderboard(): LeaderboardEntry[] {
  const mockUsers = [
    { id: 'user1', name: 'Priya', points: 3200 },
    { id: 'user2', name: 'Arun', points: 2950 },
    { id: 'user3', name: 'Kavya', points: 2600 },
    { id: 'user4', name: 'Rohan', points: 2100 },
    { id: 'user5', name: 'Ananya', points: 1950 },
    { id: 'user6', name: 'Vikram', points: 1850 },
    { id: 'user7', name: 'Neha', points: 1750 },
    { id: 'user8', name: 'Arjun', points: 1600 },
    { id: 'user9', name: 'Sana', points: 1500 },
    { id: 'user10', name: 'Raj', points: 1450 },
    { id: 'user11', name: 'Diya', points: 1300 },
    { id: 'user12', name: 'Nikhil', points: 1250 },
    { id: 'user13', name: 'Pooja', points: 1100 },
    { id: 'user14', name: 'Aman', points: 950 },
    { id: 'user15', name: 'Zara', points: 850 },
  ];

  return mockUsers.map((user, index) => ({
    userId: user.id,
    name: user.name,
    avatar: user.name.substring(0, 1).toUpperCase(),
    points: user.points,
    badge: calculateBadgeTier(user.points),
    rank: index + 1,
  }));
}

export default function LeaderboardPage() {
  const leaderboardData = generateMockLeaderboard();
  const currentUserId = 'user1'; // Mock current user (Priya)
  const currentUserEntry = leaderboardData.find((entry) => entry.userId === currentUserId);

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <section className="rounded-3xl border border-white/70 bg-[linear-gradient(135deg,_rgba(79,70,229,0.96),_rgba(124,58,237,0.92))] px-6 py-8 text-white shadow-xl shadow-indigo-900/15 sm:px-8">
        <div className="space-y-4">
          <Badge className="border-white/20 bg-white/10 text-white" variant="neutral">
            Rankings &amp; Competition
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Leaderboard
          </h1>
          <p className="max-w-2xl text-sm text-indigo-100 sm:text-base">
            See how you compare with other learners. Earn badges, climb the rankings, and celebrate your progress!
          </p>
        </div>
      </section>

      {/* Your Rank Card */}
      {currentUserEntry && (
        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-semibold text-slate-900">Your Ranking</h2>
            <Card className="border-2 border-indigo-200 bg-gradient-to-br from-indigo-50 to-purple-50">
              <div className="flex items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-2xl font-bold text-white shadow-lg">
                    {currentUserEntry.avatar}
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-slate-900">
                      {currentUserEntry.name}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      Rank #{currentUserEntry.rank}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-indigo-600">
                    {currentUserEntry.points.toLocaleString()}
                  </p>
                  <p className="text-xs text-slate-600 mt-1">points</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Stats Cards */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-900">Stats</h2>
            <div className="grid gap-4">
              <Card className="text-center">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Your Rank</p>
                <p className="mt-3 text-4xl font-bold text-indigo-600">
                  #{currentUserEntry.rank}
                </p>
              </Card>
              <Card className="text-center">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Total Points</p>
                <p className="mt-3 text-3xl font-bold text-slate-900">
                  {currentUserEntry.points}
                </p>
              </Card>
              <Card className="text-center">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Badge</p>
                <p className="mt-3 text-2xl">
                  {currentUserEntry.badge === 'gold'
                    ? '🥇'
                    : currentUserEntry.badge === 'silver'
                      ? '🥈'
                      : '◆'}
                </p>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* Badge Info */}
      <section className="grid gap-4 md:grid-cols-2">
        <Card className="bg-gradient-to-br from-slate-50 to-slate-100">
          <div className="flex items-start gap-4">
            <span className="text-4xl">🥈</span>
            <div>
              <h3 className="font-semibold text-slate-900">Silver Badge</h3>
              <p className="mt-1 text-sm text-slate-600">
                Unlock at 1,000+ points
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Earned by learners committed to consistent practice and growth.
              </p>
            </div>
          </div>
        </Card>
        <Card className="bg-gradient-to-br from-amber-50 to-orange-50">
          <div className="flex items-start gap-4">
            <span className="text-4xl">🥇</span>
            <div>
              <h3 className="font-semibold text-slate-900">Gold Badge</h3>
              <p className="mt-1 text-sm text-slate-600">
                Unlock at 2,500+ points
              </p>
              <p className="mt-2 text-xs text-slate-500">
                The highest achievement for dedicated learners mastering the curriculum.
              </p>
            </div>
          </div>
        </Card>
      </section>

      {/* Full Leaderboard */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-slate-900">Global Rankings</h2>
          <p className="text-sm text-slate-600">
            {leaderboardData.length} learners
          </p>
        </div>
        <LeaderboardTable
          entries={leaderboardData}
          currentUserId={currentUserId}
          showAll={true}
        />
      </section>

      {/* Motivation Section */}
      <section className="rounded-2xl border border-indigo-200 bg-indigo-50 px-6 py-8 text-center">
        <h3 className="text-xl font-semibold text-slate-900">Keep Learning!</h3>
        <p className="mt-2 text-slate-600">
          Complete modules and tests to earn points, unlock badges, and climb the leaderboard.
        </p>
        <Link href="/map">
          <Button className="mt-6">Continue Learning</Button>
        </Link>
      </section>
    </div>
  );
}

