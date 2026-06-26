'use client';

import React, { useMemo, useState } from 'react';
import MCQQuestion, { MCQ } from './MCQQuestion';
import ScoreSummary from './ScoreSummary';
import { Button } from '@/components/ui/Button';
import { usePointsStore } from '@/store/pointsStore';
import { useProgressStore } from '@/store/progressStore';
import { MODULE_COMPLETION_POINTS, TEST_COMPLETION_POINTS, PERFECT_SCORE_BONUS } from '@/types/points';

interface Props {
  moduleId: string;
  questions: MCQ[];
}

export function TestPlayer({ moduleId, questions }: Props) {
  const total = questions.length;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const pointsStore = usePointsStore();
  const progressStore = useProgressStore();

  const current = questions[index];
  const selected = answers[current.id] ?? null;

  const handleSelect = (selectedIndex: number) => {
    setAnswers((prev) => ({ ...prev, [current.id]: selectedIndex }));
  };

  const handleNext = () => {
    if (selected === null || selected === undefined) {
      alert('Please select an answer before moving on.');
      return;
    }

    if (index < total - 1) {
      setIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (index > 0) setIndex((prev) => prev - 1);
  };

  const score = useMemo(() => {
    return questions.reduce((count, question) => {
      return question.correctIndex === answers[question.id] ? count + 1 : count;
    }, 0);
  }, [answers, questions]);

  const handleSubmit = () => {
    if (Object.keys(answers).length < total) {
      alert('Please answer all questions before submitting.');
      return;
    }

    const correct = score;
    const bonus = correct === total ? PERFECT_SCORE_BONUS : 0;

    pointsStore.addTestPoints(moduleId, TEST_COMPLETION_POINTS, bonus);
    pointsStore.addModulePoints(moduleId, MODULE_COMPLETION_POINTS);
    progressStore.recordTestResult(moduleId, Math.round((correct / total) * 100));
    setSubmitted(true);
  };

  const handleContinue = () => {
    window.location.href = `/module/${moduleId}`;
  };

  if (submitted) {
    const correct = score;
    const bonus = correct === total ? PERFECT_SCORE_BONUS : 0;
    const totalPoints = usePointsStore.getState().totalPoints;

    return (
      <ScoreSummary
        correct={correct}
        total={total}
        pointsEarned={TEST_COMPLETION_POINTS}
        bonusEarned={bonus}
        totalPoints={totalPoints}
        onContinue={handleContinue}
        onReturnToMap={handleContinue}
      />
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="mx-auto w-full max-w-3xl px-4">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-amber-600">Optional Test</p>
            <h2 className="text-2xl font-bold text-indigo-900">Test your module knowledge</h2>
          </div>
          <div className="rounded-3xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700">
            Question {index + 1} / {total}
          </div>
        </div>

        <div className="mb-6">
          <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300"
              style={{ width: `${((index + 1) / total) * 100}%` }}
            />
          </div>
        </div>

        <MCQQuestion question={current} selectedIndex={selected} onSelect={handleSelect} />

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button variant="outline" fullWidth onClick={handlePrev} disabled={index === 0}>
            ← Previous
          </Button>
          <Button fullWidth onClick={index === total - 1 ? handleSubmit : handleNext}>
            {index === total - 1 ? 'Submit Test' : 'Next →'}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default TestPlayer;
