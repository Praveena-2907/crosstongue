'use client';

import { useRouter } from 'next/navigation';
import { LevelNode } from './LevelNode';
import { AvatarMarker } from './AvatarMarker';
import { cn } from '@/components/ui/utils';
import type { LearningModule } from '@/types/module';
import type { ModuleStatus } from '@/types/progress';

export interface LevelMapProps {
  modules: LearningModule[];
  currentModuleId: string | null;
  getModuleStatus: (moduleId: string) => ModuleStatus;
}

export function LevelMap({
  modules,
  currentModuleId,
  getModuleStatus,
}: LevelMapProps) {
  const router = useRouter();

  const handleNodeClick = (moduleId: string) => {
    router.push(`/module/${moduleId}`);
  };

  return (
    <div className="relative min-h-screen py-8 sm:py-12">
      <div className="mx-auto w-full max-w-2xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-bold text-indigo-950 sm:text-4xl">
            Your Learning Journey
          </h1>
          <p className="mt-2 text-slate-600">Complete modules to unlock new levels</p>
        </div>

        {/* Map Container */}
        <div className="relative">
          {/* Connecting path - SVG background */}
          <svg
            className="absolute inset-0 z-0 h-full w-full"
            preserveAspectRatio="none"
            viewBox="0 0 300 2000"
            style={{ pointerEvents: 'none' }}
          >
            {/* Draw connecting lines between nodes */}
            {modules.map((_, index) => {
              if (index === modules.length - 1) return null;

              const nodeHeight = 180;
              const startY = index * nodeHeight + 80;
              const endY = (index + 1) * nodeHeight + 80;

              return (
                <g key={`line-${index}`}>
                  {/* Path line with gradient */}
                  <defs>
                    <linearGradient
                      id={`gradient-${index}`}
                      x1="0%"
                      y1="0%"
                      x2="0%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#818cf8" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#c084fc" stopOpacity="0.3" />
                    </linearGradient>
                  </defs>
                  <path
                    d={`M 150 ${startY} Q 100 ${(startY + endY) / 2} 150 ${endY}`}
                    stroke={`url(#gradient-${index})`}
                    strokeWidth="3"
                    fill="none"
                    strokeDasharray="5,5"
                  />
                </g>
              );
            })}
          </svg>

          {/* Nodes Container */}
          <div className="relative z-10 space-y-12 px-2 sm:px-4">
            {modules.map((module, index) => {
              const status = getModuleStatus(module.id);
              const position = index % 2 === 0 ? 'left' : 'right';
              const isCurrentModule = module.id === currentModuleId;

              return (
                <div key={module.id} className="relative">
                  {/* Show avatar on current module */}
                  {isCurrentModule && (
                    <div className="absolute left-1/2 top-1/4 -translate-x-1/2 transform">
                      <div className="pointer-events-none">
                        <AvatarMarker position={position} />
                      </div>
                    </div>
                  )}

                  {/* Level Node */}
                  <div className={cn('flex', position === 'right' ? 'justify-end' : 'justify-start')}>
                    <LevelNode
                      moduleId={module.id}
                      moduleNumber={module.orderIndex}
                      moduleTitle={module.title}
                      status={status}
                      position={position}
                      onClick={handleNodeClick}
                    />
                  </div>

                  {/* Module description on hover */}
                  {status !== 'locked' && (
                    <p className="mt-2 text-xs text-slate-600 sm:text-sm">
                      {module.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Progress Summary */}
        <div className="mt-16 rounded-lg bg-gradient-to-r from-indigo-50 to-purple-50 p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-indigo-950 sm:text-xl">
            📊 Progress Summary
          </h2>
          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-600 sm:text-3xl">
                {modules.filter((m) => getModuleStatus(m.id) === 'completed').length}
              </div>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">Completed</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600 sm:text-3xl">
                {modules.filter((m) => getModuleStatus(m.id) === 'unlocked').length}
              </div>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">Unlocked</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-slate-400 sm:text-3xl">
                {modules.filter((m) => getModuleStatus(m.id) === 'locked').length}
              </div>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">Locked</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
