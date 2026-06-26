'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import { NotificationBell } from './NotificationBell';

type NavbarProps = {
  onMenuToggle: () => void;
};

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/map': 'Map',
  '/leaderboard': 'Leaderboard',
  '/profile': 'Profile',
};

function MenuIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
      <path
        d="m6 9 6 6 6-6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function Navbar({ onMenuToggle }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { loading, logout, user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }

    window.addEventListener('mousedown', handleClick);
    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('mousedown', handleClick);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const title =
    Object.entries(pageTitles).find(([href]) => pathname === href || pathname.startsWith(`${href}/`))?.[1] ??
    'Learner';

  const initials = user?.name
    ? user.name
        .split(' ')
        .slice(0, 2)
        .map((segment) => segment[0]?.toUpperCase())
        .join('')
    : 'CT';

  async function handleLogout() {
    await logout();
    router.push('/login');
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur-xl">
      <div className="flex min-h-20 items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <button
            aria-label="Open navigation"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm lg:hidden"
            type="button"
            onClick={onMenuToggle}
          >
            <MenuIcon />
          </button>
          <Link className="hidden items-center gap-3 lg:inline-flex" href="/dashboard">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-sm font-semibold text-white shadow-md shadow-indigo-600/25">
              CT
            </span>
          </Link>
          <div className="min-w-0">
            <p className="truncate text-lg font-semibold text-slate-950">{title}</p>
            <p className="truncate text-sm text-slate-500">
              CrossTongue learner workspace
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <NotificationBell />

          <div className="relative" ref={menuRef}>
            <button
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white py-1.5 pl-1.5 pr-3 shadow-sm transition hover:border-indigo-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              type="button"
              onClick={() => setMenuOpen((current) => !current)}
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-500 text-sm font-semibold text-white">
                {initials}
              </span>
              <span className="hidden text-left sm:block">
                <span className="block text-sm font-semibold text-slate-900">
                  {user?.name ?? 'Learner'}
                </span>
                <span className="block text-xs text-slate-500">
                  {user?.role ?? 'learner'}
                </span>
              </span>
              <span className="text-slate-400">
                <ChevronIcon />
              </span>
            </button>

            {menuOpen ? (
              <div
                className="absolute right-0 z-30 mt-3 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10"
                role="menu"
              >
                <div className="px-3 py-2">
                  <p className="text-sm font-semibold text-slate-900">
                    {user?.name ?? 'Learner'}
                  </p>
                  <p className="text-xs text-slate-500">{user?.email ?? 'Signed in'}</p>
                  <div className="mt-2">
                    <Badge variant="neutral">{user?.role ?? 'learner'}</Badge>
                  </div>
                </div>
                <div className="my-2 h-px bg-slate-100" />
                <div className="space-y-1">
                  <Link
                    className="block rounded-xl px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-50 hover:text-slate-950"
                    href="/profile"
                    role="menuitem"
                    onClick={() => setMenuOpen(false)}
                  >
                    Profile
                  </Link>
                  <Link
                    className="block rounded-xl px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-50 hover:text-slate-950"
                    href="/dashboard"
                    role="menuitem"
                    onClick={() => setMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                </div>
                <div className="my-2 h-px bg-slate-100" />
                <Button
                  className="w-full justify-center"
                  loading={loading}
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setMenuOpen(false);
                    void handleLogout();
                  }}
                >
                  Logout
                </Button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
