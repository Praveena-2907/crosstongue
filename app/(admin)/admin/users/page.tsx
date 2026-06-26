import { UserTable } from '@/components/admin/UserTable';
import { Card } from '@/components/ui/Card';

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-[#C0582A]">People</p>
        <h2 className="mt-2 text-2xl font-semibold text-[#220707]">User Management</h2>
        <p className="mt-2 text-sm text-[#531C22]/75">
          Review mock learner, editor, and admin accounts before backend wiring.
        </p>
      </div>
      <Card className="rounded-lg border-[#C4AB82]/45 bg-[#E7D8CA]/55 shadow-sm shadow-[#C4AB82]/20" content={<UserTable />} />
    </div>
  );
}
