'use client';

import { AudioPlayer } from './AudioPlayer';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import type { PhoneticLessonData } from '@/types/lesson';

export interface PhoneticLessonProps {
  lesson: PhoneticLessonData;
  onComplete: () => void;
}

export function PhoneticLesson({
  lesson,
  onComplete,
}: PhoneticLessonProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-purple-50 py-8">
      <div className="mx-auto w-full max-w-2xl px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-indigo-950 sm:text-4xl">
            Pronunciation Lesson
          </h1>
          <p className="mt-2 text-slate-600">
            Learn how to pronounce &quot;{lesson.word}&quot; correctly
          </p>
        </div>

        {/* Character/Word Display */}
        <Card className="mb-8 overflow-hidden border-2 border-purple-200">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-12 text-center">
            <div className="text-6xl font-bold text-white drop-shadow-lg sm:text-7xl">
              {lesson.character || lesson.word}
            </div>
          </div>
        </Card>

        {/* IPA and Pronunciation */}
        <Card className="mb-8 space-y-6">
          {/* Word */}
          <div className="rounded-lg bg-slate-100 p-6 text-center">
            <p className="text-sm font-medium text-slate-600 sm:text-base">Word</p>
            <p className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              {lesson.word}
            </p>
          </div>

          {/* IPA Notation */}
          <div className="rounded-lg bg-indigo-50 p-6">
            <p className="text-sm font-medium text-indigo-900 sm:text-base">
              IPA Pronunciation
            </p>
            <p className="mt-3 font-mono text-2xl font-semibold text-indigo-600 sm:text-3xl">
              {lesson.ipa}
            </p>
            <p className="mt-2 text-xs text-indigo-700 sm:text-sm">
              International Phonetic Alphabet (IPA)
            </p>
          </div>

          {/* Audio Player */}
          <div>
            <AudioPlayer
              audioUrl={lesson.audioUrl}
              label="Listen to Pronunciation"
              showLabel
            />
          </div>
        </Card>

        {/* Learning Guide */}
        <Card className="mb-8 border-l-4 border-purple-400">
          <h3 className="mb-4 text-lg font-semibold text-indigo-950 sm:text-xl">
            📖 How to Learn Pronunciation
          </h3>
          <ol className="space-y-3 text-sm text-slate-700 sm:text-base">
            <li className="flex gap-3">
              <span className="font-bold text-purple-600">1.</span>
              <span>Listen to the audio carefully, focusing on each sound</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-purple-600">2.</span>
              <span>Study the IPA symbols to understand the exact sounds</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-purple-600">3.</span>
              <span>Replay the audio multiple times</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-purple-600">4.</span>
              <span>Practice saying the word out loud until it sounds similar</span>
            </li>
          </ol>
        </Card>

        {/* Tips Card */}
        <Card className="mb-8 bg-blue-50">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div>
              <h3 className="font-semibold text-blue-900">Pro Tip</h3>
              <p className="mt-1 text-sm text-blue-800">
                Don&apos;t worry if you can&apos;t pronounce it perfectly at first.
                Native speakers learn pronunciation through repeated exposure and practice.
                Keep listening and repeating!
              </p>
            </div>
          </div>
        </Card>

        {/* Navigation */}
        <Button
          fullWidth
          onClick={onComplete}
          className="gap-2"
        >
          Complete Lesson ✓
        </Button>
      </div>
    </div>
  );
}
