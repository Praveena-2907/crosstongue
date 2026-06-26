'use client';

import { useEffect, useState } from 'react';
import { LessonPlayer } from '@/components/lesson/LessonPlayer';
import { Card } from '@/components/ui/Card';
import { mockLessons } from '@/types/lesson';
import { useProgressStore } from '@/store/progressStore';

type LessonPageProps = {
  params: Promise<{
    moduleId: string;
    lessonId: string;
  }>;
};

export default function LessonPage({ params }: LessonPageProps) {
  const [moduleId, setModuleId] = useState<string | null>(null);
  const [lessonId, setLessonId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { setCurrentLessonId, setCompletedLessonIds, completedLessonIds } =
    useProgressStore();

  useEffect(() => {
    params.then((p) => {
      setModuleId(p.moduleId);
      setLessonId(p.lessonId);
      setIsLoading(false);
    });
  }, [params]);

  if (isLoading || !moduleId || !lessonId) {
    return (
      <div className="flex min-h-screen items-center justify-center py-8">
        <Card className="w-full max-w-md text-center">
          <div className="space-y-4">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600 mx-auto" />
            <p className="text-slate-600">Loading lesson...</p>
          </div>
        </Card>
      </div>
    );
  }

  const moduleLessons = mockLessons[moduleId];

  if (!moduleLessons) {
    return (
      <div className="flex min-h-screen items-center justify-center py-8">
        <Card className="w-full max-w-md">
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-bold text-red-600">Module Not Found</h1>
            <p className="text-slate-600">
              The module with ID &quot;{moduleId}&quot; doesn&apos;t exist.
            </p>
          </div>
        </Card>
      </div>
    );
  }

  const lesson = moduleLessons.find((l) => l.id === lessonId);

  if (!lesson) {
    return (
      <div className="flex min-h-screen items-center justify-center py-8">
        <Card className="w-full max-w-md">
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-bold text-red-600">Lesson Not Found</h1>
            <p className="text-slate-600">
              The lesson with ID &quot;{lessonId}&quot; doesn&apos;t exist in this module.
            </p>
          </div>
        </Card>
      </div>
    );
  }

  const handleLessonComplete = (completedLessonId: string) => {
    if (!completedLessonIds.includes(completedLessonId)) {
      setCompletedLessonIds([...completedLessonIds, completedLessonId]);
    }
    setCurrentLessonId(completedLessonId);
  };

  return (
    <LessonPlayer
      lesson={lesson}
      allLessons={moduleLessons}
      moduleId={moduleId}
      onLessonComplete={handleLessonComplete}
    />
  );
}
