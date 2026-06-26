'use client';

import { useRouter } from 'next/navigation';
import { StrokeLesson } from './StrokeLesson';
import { PhoneticLesson } from './PhoneticLesson';
import { VocabCard } from './VocabCard';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useProgress } from '@/hooks/useProgress';
import type { Lesson, StrokeLessonData, PhoneticLessonData, VocabularyLessonData } from '@/types/lesson';

export interface LessonPlayerProps {
  lesson: Lesson;
  allLessons: Lesson[];
  moduleId: string;
  onLessonComplete: (lessonId: string) => void;
}

export function LessonPlayer({
  lesson,
  allLessons,
  moduleId,
  onLessonComplete,
}: LessonPlayerProps) {
  const router = useRouter();
  const { setCurrentLessonId } = useProgress();
  const currentLessonIndex = allLessons.findIndex((l) => l.id === lesson.id);
  const totalLessons = allLessons.length;
  const hasNextLesson = currentLessonIndex < totalLessons - 1;
  const nextLesson = hasNextLesson ? allLessons[currentLessonIndex + 1] : null;
  const hasPreviousLesson = currentLessonIndex > 0;
  const previousLesson = hasPreviousLesson ? allLessons[currentLessonIndex - 1] : null;

  const handleLessonComplete = () => {
    // Update lesson completion
    setCurrentLessonId(lesson.id);
    onLessonComplete(lesson.id);

    // Navigate to next lesson or back to module
    if (hasNextLesson && nextLesson) {
      router.push(`/module/${moduleId}/lesson/${nextLesson.id}`);
    } else {
      // Lesson sequence complete, go back to module
      router.push(`/module/${moduleId}`);
    }
  };

  const handleNavigateToLesson = (lessonId: string) => {
    router.push(`/module/${moduleId}/lesson/${lessonId}`);
  };

  const handleBackToModule = () => {
    router.push(`/module/${moduleId}`);
  };

  return (
    <div>
      {/* Lesson Header with Navigation */}
      <div className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto w-full max-w-4xl px-4 py-4">
          <div className="flex items-center justify-between gap-4 sm:gap-0">
            {/* Back Button */}
            <Button
              variant="outline"
              onClick={handleBackToModule}
              className="gap-2"
            >
              ← Module
            </Button>

            {/* Lesson Counter */}
            <div className="hidden text-center text-sm font-medium text-slate-600 sm:block">
              Lesson {currentLessonIndex + 1} of {totalLessons}
            </div>

            {/* Empty space for layout */}
            <div className="w-24" />
          </div>

          {/* Progress Bar */}
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300"
              style={{
                width: `${((currentLessonIndex + 1) / totalLessons) * 100}%`,
              }}
            />
          </div>

          {/* Mobile Lesson Counter */}
          <p className="mt-2 text-center text-xs font-medium text-slate-600 sm:hidden">
            Lesson {currentLessonIndex + 1} of {totalLessons}
          </p>
        </div>
      </div>

      {/* Main Lesson Content */}
      <div>
        {lesson.type === 'stroke' && (
          <StrokeLesson
            lesson={lesson.content as StrokeLessonData}
            onComplete={handleLessonComplete}
          />
        )}

        {lesson.type === 'phonetic' && (
          <PhoneticLesson
            lesson={lesson.content as PhoneticLessonData}
            onComplete={handleLessonComplete}
          />
        )}

        {lesson.type === 'vocabulary' && (
          <VocabCard
            lesson={lesson.content as VocabularyLessonData}
            onComplete={handleLessonComplete}
          />
        )}
      </div>

      {/* Footer Navigation */}
      <div className="border-t border-slate-200 bg-slate-50 py-8">
        <div className="mx-auto w-full max-w-4xl px-4">
          <div className="grid gap-4 sm:grid-cols-3">
            {/* Previous Lesson */}
            {previousLesson && (
              <Button
                variant="outline"
                fullWidth
                onClick={() => handleNavigateToLesson(previousLesson.id)}
              >
                ← Previous
              </Button>
            )}

            {/* Spacer */}
            {!previousLesson && <div />}

            {/* Progress Summary */}
            <Card className="flex flex-col items-center justify-center bg-indigo-50">
              <div className="text-center">
                <p className="text-2xl font-bold text-indigo-600">
                  {currentLessonIndex + 1}/{totalLessons}
                </p>
                <p className="text-xs text-indigo-700">Lessons completed</p>
              </div>
            </Card>

            {/* Next Lesson */}
            {nextLesson && (
              <Button
                fullWidth
                onClick={() => handleNavigateToLesson(nextLesson.id)}
              >
                Next →
              </Button>
            )}

            {!nextLesson && <div />}
          </div>

          {/* Completion Message */}
          {!hasNextLesson && (
            <Card className="mt-4 bg-gradient-to-r from-green-50 to-emerald-50">
              <div className="flex items-center gap-3">
                <span className="text-3xl">🎉</span>
                <div>
                  <h3 className="font-bold text-green-900">Module Complete!</h3>
                  <p className="text-sm text-green-800">
                    Great job! You&apos;ve completed all lessons in this module.
                  </p>
                </div>
              </div>
              <Button
                fullWidth
                onClick={handleBackToModule}
                className="mt-4"
              >
                Return to Module Overview
              </Button>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
