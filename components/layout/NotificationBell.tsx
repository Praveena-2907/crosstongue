'use client';

import { useEffect, useRef, useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Loader } from '@/components/ui/Loader';

type MockNotification = {
  id: string;
  title: string;
  description: string;
  timeLabel: string;
  unread: boolean;
};

const mockNotifications: MockNotification[] = [
  {
    id: 'module',
    title: 'New module available',
    description: 'A fresh beginner module is ready in your learning path.',
    timeLabel: '5m ago',
    unread: true,
  },
  {
    id: 'badge',
    title: 'Badge earned',
    description: 'You unlocked a consistency badge for your recent streak.',
    timeLabel: '1h ago',
    unread: true,
  },
  {
    id: 'test',
    title: 'Test completed',
    description: 'Your last practice test has been recorded successfully.',
    timeLabel: 'Today',
    unread: false,
  },
  {
    id: 'language',
    title: 'Language activated',
    description: 'Telugu is now visible in language selection.',
    timeLabel: 'Yesterday',
    unread: false,
  },
];

function BellIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M14.857 17H9.143m9.214 0H20l-1.286-1.714A4 4 0 0 1 18 12.886V11a6 6 0 1 0-12 0v1.886a4 4 0 0 1-.714 2.4L4 17h1.643m9.214 0a3 3 0 0 1-5.714 0"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

export function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] =
    useState<MockNotification[]>(mockNotifications);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 350);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    window.addEventListener('mousedown', handleClick);
    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('mousedown', handleClick);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const unreadCount = notifications.filter((notification) => notification.unread).length;

  return (
    <div className="relative" ref={containerRef}>
      <button
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="Open notifications"
        className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C4AB82]/55 bg-[#E7D8CA] text-[#531C22] shadow-sm transition hover:border-[#C0582A] hover:text-[#C0582A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C0582A] focus-visible:ring-offset-2"
        type="button"
        onClick={() => setOpen((current) => !current)}
      >
        <BellIcon />
        {unreadCount > 0 ? (
          <span className="absolute -right-1 -top-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-[#C0582A] px-1.5 text-[11px] font-semibold text-[#F9F3ED]">
            {unreadCount}
          </span>
        ) : null}
      </button>

      {open ? (
        <div className="absolute right-0 z-30 mt-3 w-[min(24rem,calc(100vw-2rem))]">
          <Card
            className="rounded-lg border border-[#C4AB82]/55 bg-[#F9F3ED] p-0 shadow-xl shadow-[#220707]/15"
            content={
              <div className="overflow-hidden">
                <div className="flex items-center justify-between border-b border-[#C4AB82]/35 px-4 py-4">
                  <div>
                    <p className="text-sm font-semibold text-[#220707]">
                      Notifications
                    </p>
                    <p className="text-xs text-[#531C22]/70">
                      Recent learner updates
                    </p>
                  </div>
                  <Badge variant={unreadCount > 0 ? 'gold' : 'silver'}>{unreadCount} new</Badge>
                </div>

                {loading ? (
                  <div className="flex min-h-40 items-center justify-center">
                    <Loader label="Loading notifications" size="medium" />
                  </div>
                ) : notifications.length > 0 ? (
                  <div className="max-h-80 overflow-y-auto">
                    <ul className="divide-y divide-[#C4AB82]/25">
                      {notifications.map((notification) => (
                        <li className="px-4 py-4" key={notification.id}>
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex gap-3">
                              <span
                                aria-hidden="true"
                                className={`mt-1 h-2.5 w-2.5 rounded-full ${
                                  notification.unread ? 'bg-[#C0582A]' : 'bg-[#C4AB82]'
                                }`}
                              />
                              <div className="space-y-1">
                                <p className="text-sm font-semibold text-[#220707]">
                                  {notification.title}
                                </p>
                                <p className="text-sm text-[#531C22]/75">
                                  {notification.description}
                                </p>
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                              <span className="whitespace-nowrap text-xs text-[#531C22]/55">
                                {notification.timeLabel}
                              </span>
                              {notification.unread ? (
                                <button
                                  className="text-xs font-semibold text-[#C0582A] hover:text-[#531C22]"
                                  type="button"
                                  onClick={() =>
                                    setNotifications((current) =>
                                      current.map((item) =>
                                        item.id === notification.id ? { ...item, unread: false } : item,
                                      ),
                                    )
                                  }
                                >
                                  Mark read
                                </button>
                              ) : null}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="flex min-h-40 flex-col items-center justify-center px-6 text-center">
                    <p className="text-sm font-semibold text-[#220707]">
                      All caught up
                    </p>
                    <p className="mt-2 text-sm text-[#531C22]/70">
                      New modules, badges, and milestones will show up here.
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between border-t border-[#C4AB82]/35 px-4 py-3">
                  <p className="text-xs text-[#531C22]/70">
                    Mock learner notifications
                  </p>
                  <Button
                    disabled={unreadCount === 0}
                    type="button"
                    variant="outline"
                    onClick={() =>
                      setNotifications((current) =>
                        current.map((notification) => ({ ...notification, unread: false })),
                      )
                    }
                  >
                    Mark all read
                  </Button>
                </div>
              </div>
            }
          />
        </div>
      ) : null}
    </div>
  );
}
