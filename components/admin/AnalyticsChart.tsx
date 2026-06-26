'use client';

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card } from '@/components/ui/Card';

type ChartKind = 'growth' | 'completion' | 'activity';

type AnalyticsChartProps = {
  title: string;
  description: string;
  kind: ChartKind;
};

const learnerGrowthData = [
  { label: 'Jan', learners: 320 },
  { label: 'Feb', learners: 430 },
  { label: 'Mar', learners: 590 },
  { label: 'Apr', learners: 760 },
  { label: 'May', learners: 980 },
  { label: 'Jun', learners: 1240 },
];

const moduleCompletionData = [
  { label: 'Tamil', completed: 72, inProgress: 18 },
  { label: 'Hindi', completed: 64, inProgress: 24 },
  { label: 'Telugu', completed: 51, inProgress: 31 },
  { label: 'Japanese', completed: 43, inProgress: 36 },
];

const dailyActivityData = [
  { label: 'Mon', sessions: 120 },
  { label: 'Tue', sessions: 148 },
  { label: 'Wed', sessions: 132 },
  { label: 'Thu', sessions: 176 },
  { label: 'Fri', sessions: 190 },
  { label: 'Sat', sessions: 165 },
  { label: 'Sun', sessions: 142 },
];

export function AnalyticsChart({ description, kind, title }: AnalyticsChartProps) {
  return (
    <Card
      className="rounded-lg border-[#C4AB82]/45 bg-[#E7D8CA]/55 shadow-sm shadow-[#C4AB82]/20 [&_h3]:text-[#220707] [&_p]:text-[#531C22]/75"
      title={title}
      subtitle={description}
      content={
        <div className="h-72 w-full">
          <ResponsiveContainer height="100%" width="100%">
            {kind === 'growth' ? (
              <AreaChart data={learnerGrowthData} margin={{ left: -20, right: 10 }}>
                <CartesianGrid stroke="#C4AB82" strokeDasharray="3 3" strokeOpacity={0.45} />
                <XAxis dataKey="label" tick={{ fill: '#531C22' }} tickLine={false} />
                <YAxis tick={{ fill: '#531C22' }} tickLine={false} />
                <Tooltip />
                <Area
                  dataKey="learners"
                  fill="#C4AB82"
                  fillOpacity={0.5}
                  name="Learners"
                  stroke="#C0582A"
                  strokeWidth={2}
                  type="monotone"
                />
              </AreaChart>
            ) : kind === 'completion' ? (
              <BarChart data={moduleCompletionData} margin={{ left: -20, right: 10 }}>
                <CartesianGrid stroke="#C4AB82" strokeDasharray="3 3" strokeOpacity={0.45} />
                <XAxis dataKey="label" tick={{ fill: '#531C22' }} tickLine={false} />
                <YAxis tick={{ fill: '#531C22' }} tickLine={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="completed" fill="#C0582A" name="Completed" radius={[6, 6, 0, 0]} />
                <Bar dataKey="inProgress" fill="#531C22" name="In progress" radius={[6, 6, 0, 0]} />
              </BarChart>
            ) : (
              <LineChart data={dailyActivityData} margin={{ left: -20, right: 10 }}>
                <CartesianGrid stroke="#C4AB82" strokeDasharray="3 3" strokeOpacity={0.45} />
                <XAxis dataKey="label" tick={{ fill: '#531C22' }} tickLine={false} />
                <YAxis tick={{ fill: '#531C22' }} tickLine={false} />
                <Tooltip />
                <Line
                  activeDot={{ r: 6 }}
                  dataKey="sessions"
                  name="Sessions"
                  stroke="#C0582A"
                  strokeWidth={3}
                  type="monotone"
                />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      }
    />
  );
}
