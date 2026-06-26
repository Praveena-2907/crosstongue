'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/components/ui/utils';

type SidebarProps = {
  mobileOpen: boolean;
  onClose: () => void;
};

type NavItem = {
  href: string;
  label: string;
  icon: (active: boolean) => React.ReactNode;
};

function GridIcon(active: boolean) {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
      <path
        d="M4 5.5A1.5 1.5 0 0 1 5.5 4h4A1.5 1.5 0 0 1 11 5.5v4A1.5 1.5 0 0 1 9.5 11h-4A1.5 1.5 0 0 1 4 9.5zm9 0A1.5 1.5 0 0 1 14.5 4h4A1.5 1.5 0 0 1 20 5.5v4a1.5 1.5 0 0 1-1.5 1.5h-4A1.5 1.5 0 0 1 13 9.5zm-9 9A1.5 1.5 0 0 1 5.5 13h4a1.5 1.5 0 0 1 1.5 1.5v4A1.5 1.5 0 0 1 9.5 20h-4A1.5 1.5 0 0 1 4 18.5zm9 0a1.5 1.5 0 0 1 1.5-1.5h4a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1-1.5 1.5h-4a1.5 1.5 0 0 1-1.5-1.5z"
        stroke="currentColor"
        strokeWidth={active ? '1.9' : '1.7'}
      />
    </svg>
  );
}

function MapIcon(active: boolean) {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
      <path
        d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14m6-12v14"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={active ? '1.9' : '1.7'}
      />
    </svg>
  );
}

function TrophyIcon(active: boolean) {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
      <path
        d="M8 21h8m-7-4h6m-6-9V4h6v4a3 3 0 0 0 3 3h1a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5h1a3 3 0 0 0 3-3Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={active ? '1.9' : '1.7'}
      />
    </svg>
  );
}

function UserIcon(active: boolean) {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
      <path
        d="M15 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm5 13a8 8 0 1 0-16 0"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={active ? '1.9' : '1.7'}
      />
    </svg>
  );
}

const navItems: NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', icon: GridIcon },
  { href: '/map', label: 'Map', icon: MapIcon },
  { href: '/leaderboard', label: 'Leaderboard', icon: TrophyIcon },
  { href: '/profile', label: 'Profile', icon: UserIcon },
];

function SidebarNav({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <nav aria-label="Learner navigation" className="space-y-2">
      {navItems.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            className={cn(
              'flex min-h-12 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition',
              isActive
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : 'text-slate-600 hover:bg-white hover:text-slate-950',
            )}
            href={item.href}
            key={item.href}
            onClick={onNavigate}
          >
            <span
              className={cn(
                'inline-flex h-9 w-9 items-center justify-center rounded-lg',
                isActive ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-500',
              )}
            >
              {item.icon(isActive)}
            </span>
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function Sidebar({ mobileOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      <aside className="hidden h-full w-72 flex-col border-r border-slate-200 bg-[linear-gradient(180deg,_#eef2ff_0%,_#f8fafc_45%,_#ffffff_100%)] px-5 py-6 lg:flex">
        <div className="rounded-2xl border border-white/60 bg-white/80 p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-indigo-600">
            Learner Space
          </p>
          <p className="mt-3 text-sm text-slate-600">
            Pick up where you left off and move through each milestone with a
            calm, focused workspace.
          </p>
        </div>
        <div className="mt-6 flex-1 overflow-y-auto">
          <SidebarNav pathname={pathname} />
        </div>
      </aside>

      <div
        className={cn(
          'fixed inset-0 z-40 bg-slate-950/35 transition lg:hidden',
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={onClose}
      />
      <aside
        aria-hidden={!mobileOpen}
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-[18rem] flex-col bg-[linear-gradient(180deg,_#eef2ff_0%,_#f8fafc_45%,_#ffffff_100%)] px-5 py-6 shadow-2xl transition-transform duration-300 lg:hidden',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-950">CrossTongue</p>
            <p className="text-xs text-slate-500">Learner navigation</p>
          </div>
          <button
            aria-label="Close navigation"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600"
            type="button"
            onClick={onClose}
          >
            <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
              <path
                d="m6 6 12 12M18 6 6 18"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.8"
              />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          <SidebarNav pathname={pathname} onNavigate={onClose} />
        </div>
      </aside>
    </>
  );
}
