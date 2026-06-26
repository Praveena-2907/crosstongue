'use client';

import { cn } from '@/components/ui/utils';
import type { ModuleStatus } from '@/types/progress';

export interface LevelNodeProps {
  moduleId: string;
  moduleNumber: number;
  moduleTitle: string;
  status: ModuleStatus;
  position: 'left' | 'right';
  onClick?: (moduleId: string) => void;
}

export function LevelNode({
  moduleId,
  moduleNumber,
  moduleTitle,
  status,
  position,
  onClick,
}: LevelNodeProps) {
  const isLocked = status === 'locked';
  const isUnlocked = status === 'unlocked';
  const isCompleted = status === 'completed';

  const baseClasses = cn(
    'relative flex h-32 w-32 flex-col items-center justify-center rounded-2xl border-2 font-semibold transition-all duration-200',
    position === 'left' ? 'ml-0' : 'ml-auto',
  );

  const statusClasses = cn(
    isLocked && 'border-slate-300 bg-slate-100 text-slate-500 cursor-not-allowed',
    isUnlocked &&
      'border-indigo-400 bg-gradient-to-br from-indigo-50 to-purple-50 text-indigo-900 cursor-pointer shadow-md hover:shadow-lg hover:border-indigo-500 hover:scale-105',
    isCompleted &&
      'border-amber-400 bg-gradient-to-br from-amber-50 to-yellow-50 text-amber-900 cursor-pointer shadow-md',
  );

  const handleClick = () => {
    if (!isLocked && onClick) {
      onClick(moduleId);
    }
  };

  return (
    <div className="relative mx-auto w-40">
      <button
        onClick={handleClick}
        disabled={isLocked}
        className={cn(baseClasses, statusClasses)}
        aria-label={`Module ${moduleNumber}: ${moduleTitle} - ${status}`}
      >
        <div className="flex flex-col items-center gap-1">
          {/* Status Icon */}
          <div className="text-2xl">
            {isLocked && <span>🔒</span>}
            {isUnlocked && <span>🎮</span>}
            {isCompleted && <span>✅</span>}
          </div>

          {/* Module Number */}
          <div className="text-xs font-bold opacity-75">MODULE {moduleNumber}</div>

          {/* Module Title */}
          <div className="text-center text-sm font-semibold leading-tight">
            {moduleTitle}
          </div>
        </div>

        {/* Lock indicator overlay */}
        {isLocked && (
          <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-slate-900/10" />
        )}
      </button>
    </div>
  );
}
