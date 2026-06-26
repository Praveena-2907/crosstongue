import TestPlayer from '@/components/test/TestPlayer';
import PointsCard from '@/components/dashboard/PointsCard';
import { mockLessons } from '@/types/lesson';
import type { MCQ } from '@/components/test/MCQQuestion';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { notFound } from 'next/navigation';
import { TEST_COMPLETION_POINTS, PERFECT_SCORE_BONUS } from '@/types/points';

type Props = { params: Promise<{ moduleId: string }> };

const moduleTitleMap: Record<string, string> = {
  'tamil-module-1': 'Greetings',
  'tamil-module-2': 'Numbers',
  'english-module-1': 'Letter A & Vocabulary',
};

const moduleQuestionBank: Record<string, MCQ[]> = {
  'tamil-module-1': [
    {
      id: 'tamil-module-1-q1',
      question: 'Which greeting means hello in Tamil?',
      options: ['Vanakkam', 'Namaste', 'Hello', 'Bonjour'],
      correctIndex: 0,
    },
    {
      id: 'tamil-module-1-q2',
      question: 'What kind of lesson is used to introduce the letter அ?',
      options: ['Stroke', 'Vocabulary', 'Listening', 'Grammar'],
      correctIndex: 0,
    },
    {
      id: 'tamil-module-1-q3',
      question: 'What does the word Vanakkam most closely mean?',
      options: ['Goodbye', 'Thank you', 'Hello', 'Yes'],
      correctIndex: 2,
    },
  ],
  'tamil-module-2': [
    {
      id: 'tamil-module-2-q1',
      question: 'Which number word is introduced in this module?',
      options: ['One', 'Two', 'Three', 'Four'],
      correctIndex: 0,
    },
    {
      id: 'tamil-module-2-q2',
      question: 'What lesson type helps practice Tamil number strokes?',
      options: ['Stroke', 'Story', 'Song', 'Match'],
      correctIndex: 0,
    },
    {
      id: 'tamil-module-2-q3',
      question: 'Why is practice repetition important for numbers?',
      options: ['It improves speed', 'It builds muscle memory', 'It makes spelling easier', 'It is optional'],
      correctIndex: 1,
    },
  ],
  'english-module-1': [
    {
      id: 'english-module-1-q1',
      question: 'Which letter is shown in the first English lesson?',
      options: ['A', 'B', 'C', 'D'],
      correctIndex: 0,
    },
    {
      id: 'english-module-1-q2',
      question: 'Which vocabulary word is taught alongside the letter A?',
      options: ['Apple', 'Ant', 'Air', 'Actor'],
      correctIndex: 0,
    },
    {
      id: 'english-module-1-q3',
      question: 'What does the pronunciation guide help with?',
      options: ['Spelling', 'Speaking', 'Reading speed', 'Listening only'],
      correctIndex: 1,
    },
  ],
};

function formatModuleName(moduleId: string) {
  return moduleTitleMap[moduleId] ?? moduleId.replace(/-/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase());
}

export default async function TestPage({ params }: Props) {
  const { moduleId } = await params;
  const questions = moduleQuestionBank[moduleId] ?? [
    {
      id: `${moduleId}-q1`,
      question: 'Which answer best matches the module topic?',
      options: ['Option A', 'Option B', 'Option C', 'Option D'],
      correctIndex: 1,
    },
    {
      id: `${moduleId}-q2`,
      question: 'Which practice method is used in this module?',
      options: ['Reading', 'Writing', 'Listening', 'All of the above'],
      correctIndex: 3,
    },
    {
      id: `${moduleId}-q3`,
      question: 'What does a perfect score award?',
      options: ['Nothing', 'Bonus points', 'A badge', 'A certificate'],
      correctIndex: 1,
    },
  ];

  if (!mockLessons[moduleId]) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-indigo-50 py-8">
      <div className="mx-auto w-full max-w-6xl px-4">
        <div className="mb-8 grid gap-6 xl:grid-cols-[1.6fr_0.9fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-600">Module Test</p>
                <h1 className="mt-2 text-3xl font-bold text-indigo-900 sm:text-4xl">
                  {formatModuleName(moduleId)}
                </h1>
                <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
                  Optional quiz after completing the module. Earn bonus points and show your progress.
                </p>
              </div>
              <div className="rounded-3xl bg-indigo-50 px-5 py-4 text-center shadow-sm">
                <p className="text-sm text-slate-500">Questions</p>
                <p className="mt-2 text-3xl font-bold text-indigo-700">{questions.length}</p>
              </div>
            </div>

            <div className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-slate-100 p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-600">Progress</p>
                  <p className="mt-1 text-lg font-semibold text-slate-900">Question 1 of {questions.length}</p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => window.location.href = '/map'}
                  className="h-12"
                >
                  Back to Map
                </Button>
              </div>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-300">
                <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <PointsCard />
            <Card className="rounded-[1.75rem] border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-semibold text-slate-900">Test rewards</h2>
              <p className="mt-3 text-sm text-slate-600">
                Complete the test to earn {TEST_COMPLETION_POINTS} points and a {PERFECT_SCORE_BONUS}-point perfect score bonus when you answer everything correctly.
              </p>
            </Card>
          </div>
        </div>

        <TestPlayer moduleId={moduleId} questions={questions} />
      </div>
    </div>
  );
}
