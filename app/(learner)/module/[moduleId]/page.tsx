'use client';

import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useProgress } from '@/hooks/useProgress';
import { useProgressStore } from '@/store/progressStore';
import { mockLessons } from '@/types/lesson';
import { useEffect, useState } from 'react';

type ModulePageProps = {
  params: Promise<{
    moduleId: string;
  }>;
};

export default function ModulePage({ params }: ModulePageProps) {
  const router = useRouter();
  const { modules, getModuleStatus } = useProgress();
  const { completedLessonIds, setCurrentModuleId } = useProgressStore();
  const [moduleId, setModuleId] = useState<string | null>(null);

  useEffect(() => {
    params.then((p) => {
      setModuleId(p.moduleId);
      setCurrentModuleId(p.moduleId);
    });
  }, [params, setCurrentModuleId]);

  if (!moduleId) return null;

  const moduleData = modules.find((m) => m.id === moduleId);
  const status = getModuleStatus(moduleId);
  const lessons = mockLessons[moduleId] || [];
  const completedLessonsCount = lessons.filter((l) =>
    completedLessonIds.includes(l.id)
  ).length;
  const progressPercent = lessons.length > 0 ? (completedLessonsCount / lessons.length) * 100 : 0;

  if (!moduleData) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Card className="w-full max-w-md">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-red-600">Module Not Found</h1>
            <p className="mt-2 text-slate-600">
              The module you&apos;re looking for doesn&apos;t exist.
            </p>
            <Button
              onClick={() => router.push('/map')}
              className="mt-4 w-full"
            >
              Back to Map
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const handleStartLearning = () => {
    if (lessons.length > 0) {
      router.push(`/module/${moduleId}/lesson/${lessons[0].id}`);
    }
  };

  const getLessonIcon = (type: string) => {
    switch (type) {
      case 'stroke':
        return '✏️';
      case 'phonetic':
        return '🔤';
      case 'vocabulary':
        return '📖';
      default:
        return '📚';
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="mx-auto w-full max-w-4xl px-4 space-y-8">
        {/* Module Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-indigo-950 sm:text-5xl">
            {moduleData.title}
          </h1>
          <p className="mt-3 text-lg text-slate-600">
            {moduleData.description}
          </p>
        </div>

        {/* Status Card */}
        <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-indigo-950 sm:text-xl">
                  Module Status
                </h2>
                <p className="text-sm text-slate-600 capitalize mt-1">
                  {status === 'completed' && '✅ Completed'}
                  {status === 'unlocked' && '🎮 In Progress'}
                  {status === 'locked' && '🔒 Locked'}
                </p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-indigo-600">
                  {completedLessonsCount}/{lessons.length}
                </p>
                <p className="text-xs text-slate-600">Lessons Done</p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">Progress</span>
                <span className="text-sm font-semibold text-indigo-600">
                  {Math.round(progressPercent)}%
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Lessons List */}
        {lessons.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-indigo-950 sm:text-3xl">
              📚 Lessons
            </h2>

            <div className="grid gap-4">
              {lessons.map((lesson, index) => {
                const isCompleted = completedLessonIds.includes(lesson.id);
                const isCurrentOrNext = index <= Math.floor((completedLessonsCount * lessons.length) / lessons.length);

                return (
                  <Card
                    key={lesson.id}
                    className={`cursor-pointer transition-all duration-200 ${
                      isCompleted
                        ? 'border-green-200 bg-green-50 hover:shadow-md'
                        : isCurrentOrNext
                          ? 'border-indigo-200 bg-indigo-50 hover:shadow-lg hover:border-indigo-400'
                          : 'border-slate-200 opacity-60'
                    }`}
                    onClick={() => {
                      if (isCurrentOrNext) {
                        router.push(`/module/${moduleId}/lesson/${lesson.id}`);
                      }
                    }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="text-3xl">{getLessonIcon(lesson.type)}</div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-slate-900 sm:text-xl">
                            {lesson.title}
                          </h3>
                          {lesson.description && (
                            <p className="mt-1 text-sm text-slate-600">
                              {lesson.description}
                            </p>
                          )}
                          <p className="mt-2 text-xs font-medium text-slate-500 uppercase tracking-wide">
                            Lesson {lesson.orderIndex} • {lesson.type} Lesson
                          </p>
                        </div>
                      </div>

                      {/* Status Badge */}
                      <div className="flex flex-col items-end gap-2">
                        {isCompleted && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-green-600 px-3 py-1 text-xs font-bold text-white">
                            ✓ Done
                          </span>
                        )}
                        {!isCompleted && isCurrentOrNext && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold text-white">
                            ▶ Ready
                          </span>
                        )}
                        {!isCurrentOrNext && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-slate-300 px-3 py-1 text-xs font-bold text-slate-700">
                            🔒 Locked
                          </span>
                        )}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Action Button */}
        {status === 'locked' ? (
          <Card className="border-2 border-amber-200 bg-amber-50">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🔒</span>
              <div>
                <h3 className="font-semibold text-amber-950">Module Locked</h3>
                <p className="text-sm text-amber-800">
                  Complete the previous module to unlock this one.
                </p>
              </div>
            </div>
          </Card>
        ) : (
          <Button
            fullWidth
            onClick={handleStartLearning}
            className="h-14 text-base gap-2"
          >
            {completedLessonsCount > 0 ? 'Continue Learning' : 'Start Learning'} →
          </Button>
        )}

        {/* Module Info */}
        <Card className="bg-blue-50 border-blue-200">
          <div className="flex items-start gap-3">
            <span className="text-2xl">ℹ️</span>
            <div>
              <h3 className="font-semibold text-blue-900">About This Module</h3>
              <p className="mt-2 text-sm text-blue-800">
                This module contains {lessons.length} interactive lessons designed to help
                you master {moduleData.title}. Complete all lessons to unlock the next
                module and continue your learning journey!
              </p>
            </div>
          </div>
        </Card>

        {/* Back Button */}
        <div className="flex justify-center">
          <Button
            variant="outline"
            onClick={() => router.push('/map')}
          >
            ← Back to Progress Map
          </Button>
        </div>
      </div>
    </div>
  );
}
