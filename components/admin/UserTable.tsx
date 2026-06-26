'use client';

import { useMemo, useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

type UserStatus = 'Active' | 'Invited' | 'Suspended';

type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Editor' | 'Learner';
  status: UserStatus;
};

const mockUsers: AdminUser[] = [
  { id: 'usr-1', name: 'Priya Raman', email: 'priya@crosstongue.dev', role: 'Admin', status: 'Active' },
  { id: 'usr-2', name: 'Anika Sharma', email: 'anika@example.com', role: 'Editor', status: 'Active' },
  { id: 'usr-3', name: 'Rahul Iyer', email: 'rahul@example.com', role: 'Learner', status: 'Invited' },
  { id: 'usr-4', name: 'Mei Tanaka', email: 'mei@example.com', role: 'Learner', status: 'Active' },
  { id: 'usr-5', name: 'Kiran Reddy', email: 'kiran@example.com', role: 'Learner', status: 'Suspended' },
  { id: 'usr-6', name: 'Sara Khan', email: 'sara@example.com', role: 'Editor', status: 'Active' },
];

const pageSize = 4;

export function UserTable() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const filteredUsers = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return mockUsers;
    }

    return mockUsers.filter((user) =>
      [user.name, user.email, user.role, user.status].some((value) =>
        value.toLowerCase().includes(normalizedQuery),
      ),
    );
  }, [query]);

  const pageCount = Math.max(1, Math.ceil(filteredUsers.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const visibleUsers = filteredUsers.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Input
          className="sm:max-w-sm"
          label="Search users"
          placeholder="Search name, email, role..."
          value={query}
          onChange={(event) => {
            setPage(1);
            setQuery(event.target.value);
          }}
        />
        <p className="rounded-lg border border-[#C4AB82]/45 bg-[#F9F3ED] px-3 py-2 text-sm font-medium text-[#531C22]">
          {filteredUsers.length} users
        </p>
      </div>

      <div className="overflow-x-auto rounded-lg border border-[#C4AB82]/50">
        <table className="min-w-[44rem] w-full divide-y divide-[#C4AB82]/45 text-left text-sm">
          <thead className="bg-[#531C22] text-xs uppercase tracking-wide text-[#F9F3ED]">
            <tr>
              <th className="px-4 py-3 font-semibold">Name</th>
              <th className="px-4 py-3 font-semibold">Email</th>
              <th className="px-4 py-3 font-semibold">Role</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#C4AB82]/35 bg-[#F9F3ED]">
            {visibleUsers.map((user) => (
              <tr className="transition hover:bg-[#E7D8CA]/65" key={user.id}>
                <td className="px-4 py-4 font-medium text-[#220707]">{user.name}</td>
                <td className="px-4 py-4 text-[#531C22]/75">{user.email}</td>
                <td className="px-4 py-4 text-[#531C22]">{user.role}</td>
                <td className="px-4 py-4">
                  <Badge variant={user.status === 'Active' ? 'neutral' : user.status === 'Invited' ? 'gold' : 'silver'}>
                    {user.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {visibleUsers.length === 0 ? (
          <div className="bg-[#F9F3ED] px-6 py-12 text-center">
            <p className="font-semibold text-[#220707]">No users found</p>
            <p className="mt-1 text-sm text-[#531C22]/70">Try a different search term.</p>
          </div>
        ) : null}
      </div>

      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-[#531C22]/70">
          Page {currentPage} of {pageCount}
        </p>
        <div className="flex gap-2">
          <Button disabled={currentPage === 1} variant="outline" onClick={() => setPage((value) => Math.max(1, value - 1))}>
            Previous
          </Button>
          <Button disabled={currentPage === pageCount} variant="outline" onClick={() => setPage((value) => Math.min(pageCount, value + 1))}>
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
