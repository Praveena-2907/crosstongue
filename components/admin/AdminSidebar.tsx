'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/components/ui/utils';

const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard' },
  { href: '/admin/users', label: 'Users' },
  { href: '/admin/modules', label: 'Modules' },
  { href: '/admin/languages', label: 'Languages' },
  { href: '/studio', label: 'Sanity Studio' },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="border-b border-[#C4AB82]/40 bg-[#220707] text-[#F9F3ED] lg:sticky lg:top-0 lg:min-h-screen lg:w-72 lg:border-b-0 lg:border-r">
      <div className="border-b border-[#F9F3ED]/10 px-5 py-6">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#C0582A] text-sm font-semibold text-[#F9F3ED] shadow-md shadow-black/25">
            CT
          </span>
          <div>
            <p className="font-semibold text-[#F9F3ED]">CrossTongue</p>
            <p className="text-sm text-[#E7D8CA]/75">Admin console</p>
          </div>
        </div>
        <div className="mt-5 rounded-lg border border-[#F9F3ED]/10 bg-[#531C22]/60 p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#C4AB82]">
            Content Ops
          </p>
          <p className="mt-1 text-sm text-[#E7D8CA]">MVP publishing workspace</p>
        </div>
      </div>

      <nav aria-label="Admin navigation" className="flex gap-2 overflow-x-auto px-4 py-4 lg:flex-col lg:overflow-visible">
        {navItems.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              className={cn(
                'whitespace-nowrap rounded-lg px-4 py-3 text-sm font-semibold transition',
                active
                  ? 'bg-[#F9F3ED] text-[#531C22] shadow-sm'
                  : 'text-[#E7D8CA] hover:bg-[#531C22] hover:text-[#F9F3ED]',
              )}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
