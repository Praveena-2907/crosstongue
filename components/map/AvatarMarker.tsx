'use client';

import { cn } from '@/components/ui/utils';

export interface AvatarMarkerProps {
  position?: 'left' | 'right';
}

export function AvatarMarker({ position = 'left' }: AvatarMarkerProps) {
  return (
    <div
      className={cn(
        'relative mx-auto w-40',
        position === 'left' ? 'ml-0' : 'ml-auto',
      )}
    >
      {/* Animated pulse effect */}
      <div
        className={cn(
          'absolute inset-0 m-auto h-20 w-20 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400 opacity-20 animate-pulse',
          position === 'left' ? '' : 'ml-auto',
        )}
      />

      {/* Avatar container */}
      <div
        className={cn(
          'relative mx-auto flex h-20 w-20 items-center justify-center rounded-full border-3 border-indigo-500 bg-gradient-to-br from-indigo-100 to-purple-100 font-bold text-indigo-900 shadow-lg',
        )}
      >
        {/* Avatar emoji/placeholder */}
        <span className="text-4xl">🧑</span>

        {/* Active indicator dot */}
        <div className="absolute -right-1 -top-1 h-5 w-5 rounded-full border-2 border-white bg-emerald-500 shadow-lg" />
      </div>

      {/* Label */}
      <div className="mt-2 text-center text-sm font-semibold text-indigo-900">
        You are here
      </div>
    </div>
  );
}
