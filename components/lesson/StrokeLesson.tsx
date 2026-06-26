'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import type { StrokeLessonData } from '@/types/lesson';

export interface StrokeLessonProps {
  lesson: StrokeLessonData;
  onComplete: () => void;
}

export function StrokeLesson({
  lesson,
  onComplete,
}: StrokeLessonProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const totalSteps = lesson.steps.length;
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;

  const handlePreviousStep = () => {
    if (!isFirstStep) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleNextStep = () => {
    if (isLastStep) {
      onComplete();
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
  };

  const currentStepData = lesson.steps[currentStep];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-indigo-50 py-8">
      <div className="mx-auto w-full max-w-2xl px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-indigo-950 sm:text-4xl">
            {lesson.title}
          </h1>
          <p className="mt-2 text-slate-600">
            Learn the stroke-by-stroke writing technique
          </p>
        </div>

        {/* Character Display Card */}
        <Card className="mb-8 overflow-hidden border-2 border-indigo-200">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-500 px-6 py-12 text-center">
            <div className="text-9xl font-bold text-white drop-shadow-lg">
              {lesson.character}
            </div>
          </div>
        </Card>

        {/* Step Content */}
        <Card className="mb-8">
          <div className="space-y-6">
            {/* Step Visual */}
            {currentStepData.imageUrl && (
              <div className="flex justify-center rounded-lg bg-slate-100 p-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={currentStepData.imageUrl}
                  alt={`Step ${currentStep + 1}`}
                  className="max-h-64 w-full rounded-lg object-contain"
                />
              </div>
            )}

            {/* Step Description */}
            <div className="rounded-lg bg-indigo-50 p-6">
              <h2 className="mb-3 text-lg font-semibold text-indigo-950 sm:text-xl">
                Step {currentStep + 1} of {totalSteps}
              </h2>
              <p className="text-base leading-relaxed text-slate-800 sm:text-lg">
                {currentStepData.description}
              </p>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">Progress</span>
                <span className="text-sm font-semibold text-indigo-600">
                  {currentStep + 1}/{totalSteps}
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300"
                  style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Step Navigation Controls */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={handlePreviousStep}
              disabled={isFirstStep}
            >
              ← Previous
            </Button>
            <Button
              variant="outline"
              onClick={handleRestart}
              className="gap-2"
            >
              🔄 Restart
            </Button>
          </div>

          <Button
            fullWidth
            onClick={handleNextStep}
            className="sm:w-auto"
          >
            {isLastStep ? 'Complete Lesson ✓' : 'Next Step →'}
          </Button>
        </div>

        {/* Practice Tip */}
        <Card className="mt-8 bg-amber-50">
          <div className="flex items-start gap-3">
            <span className="text-2xl">✏️</span>
            <div>
              <h3 className="font-semibold text-amber-900">Practice Tip</h3>
              <p className="mt-1 text-sm text-amber-800">
                Try writing this character on paper while following the steps.
                The more you practice, the better your handwriting will become!
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
