import { AnalyticsChart } from '@/components/admin/AnalyticsChart';
import { Card } from '@/components/ui/Card';

const stats = [
  { label: 'Total Users', value: '1,248' },
  { label: 'Active Learners', value: '836' },
  { label: 'Total Modules', value: '32' },
  { label: 'Total Lessons', value: '214' },
  { label: 'Languages Available', value: '5' },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-[#C4AB82]/45 bg-[#E7D8CA]/55 p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#C0582A]">
          Operations overview
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-[#220707]">Admin Dashboard</h2>
        <p className="mt-2 max-w-2xl text-sm text-[#531C22]/75">
          Mock operational metrics for learners, language content, and publishing activity.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((stat) => (
          <Card
            className="rounded-lg border-[#C4AB82]/45 bg-[#E7D8CA]/75 shadow-sm shadow-[#C4AB82]/20"
            content={
              <div>
                <p className="text-sm font-medium text-[#531C22]/70">{stat.label}</p>
                <p className="mt-3 text-3xl font-semibold text-[#220707]">{stat.value}</p>
                <div className="mt-4 h-1.5 rounded-full bg-[#C4AB82]/35">
                  <div className="h-full w-2/3 rounded-full bg-[#C0582A]" />
                </div>
              </div>
            }
            key={stat.label}
          />
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <AnalyticsChart
          description="New learner accounts created over the last six months."
          kind="growth"
          title="Learner Growth"
        />
        <AnalyticsChart
          description="Published module outcomes by language track."
          kind="completion"
          title="Module Completion"
        />
        <div className="xl:col-span-2">
          <AnalyticsChart
            description="Practice sessions recorded during the current week."
            kind="activity"
            title="Daily Activity"
          />
        </div>
      </section>
    </div>
  );
}
