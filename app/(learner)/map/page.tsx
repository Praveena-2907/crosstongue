'use client';

import { LevelMap } from '@/components/map/LevelMap';
import { useProgress } from '@/hooks/useProgress';

export default function MapPage() {
  const { modules, currentModuleId, getModuleStatus } = useProgress();

  return (
    <div className="py-8">
      <LevelMap
        modules={modules}
        currentModuleId={currentModuleId}
        getModuleStatus={getModuleStatus}
      />
    </div>
  );
}
