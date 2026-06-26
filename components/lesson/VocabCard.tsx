'use client';

import { useState } from 'react';
import { AudioPlayer } from './AudioPlayer';
import { MicroStory } from './MicroStory';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import type { VocabularyLessonData } from '@/types/lesson';

export interface VocabCardProps {
  lesson: VocabularyLessonData;
  onComplete: () => void;
}

export function VocabCard({
  lesson,
  onComplete,
}: VocabCardProps) {
  const [showStory, setShowStory] = useState(!!lesson.story);
  const [storyCompleted, setStoryCompleted] = useState(false);

  const handleStoryComplete = () => {
    setShowStory(false);
    setStoryCompleted(true);
  };

  if (showStory && lesson.story) {
    return (
      <MicroStory
        story={lesson.story}
        onContinue={handleStoryComplete}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-pink-50 py-8">
      <div className="mx-auto w-full max-w-2xl px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-indigo-950 sm:text-4xl">
            Learn New Vocabulary
          </h1>
          <p className="mt-2 text-slate-600">
            Expand your vocabulary with real-world context
          </p>
        </div>

        {/* Vocabulary Card */}
        <Card className="mb-8 overflow-hidden border-2 border-pink-200 shadow-lg">
          {/* Image Section */}
          {lesson.imageUrl && (
            <div className="flex justify-center bg-slate-100 p-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lesson.imageUrl}
                alt={lesson.word}
                className="max-h-80 rounded-lg object-cover shadow-md"
              />
            </div>
          )}

          {/* Word and Pronunciation */}
          <div className="bg-gradient-to-r from-pink-500 to-rose-500 px-6 py-8 text-center">
            <h2 className="text-4xl font-bold text-white drop-shadow-lg sm:text-5xl">
              {lesson.word}
            </h2>
            <p className="mt-2 text-sm text-pink-100 sm:text-base">
              {lesson.pronunciation}
            </p>
          </div>

          {/* Audio Control */}
          <div className="p-6 sm:p-8">
            <AudioPlayer
              audioUrl={lesson.audioUrl || 'https://example.com/audio/default.mp3'}
              label={`Listen to "${lesson.word}"`}
              showLabel
            />
          </div>
        </Card>

        {/* Content Section */}
        <Card className="mb-8 space-y-6">
          <h3 className="text-lg font-semibold text-indigo-950 sm:text-xl">
            📚 About This Word
          </h3>

          {/* Word Details */}
          <div className="rounded-lg bg-indigo-50 p-6">
            <p className="text-sm font-medium text-indigo-900 mb-2 sm:text-base">
              Pronunciation Guide
            </p>
            <p className="font-mono text-base text-indigo-700 sm:text-lg">
              {lesson.pronunciation}
            </p>
          </div>

          {/* Story Context */}
          {lesson.story && !storyCompleted && (
            <div className="rounded-lg border-2 border-amber-200 bg-amber-50 p-6">
              <p className="text-sm text-amber-900 sm:text-base">
                💡 <strong>Did you know?</strong> This word has a cultural story!
              </p>
              <Button
                variant="secondary"
                fullWidth
                onClick={() => setShowStory(true)}
                className="mt-4"
              >
                Read the Story 📖
              </Button>
            </div>
          )}

          {storyCompleted && lesson.story && (
            <div className="rounded-lg bg-green-50 p-6">
              <div className="flex items-center gap-2">
                <span className="text-2xl">✅</span>
                <span className="text-sm font-medium text-green-800 sm:text-base">
                  Story completed! You now understand the context behind this word.
                </span>
              </div>
            </div>
          )}
        </Card>

        {/* Learning Tips */}
        <Card className="mb-8 bg-blue-50">
          <h3 className="mb-4 text-lg font-semibold text-blue-950 sm:text-xl">
            💭 Learning Tips
          </h3>
          <ul className="space-y-3 text-sm text-blue-900 sm:text-base">
            <li className="flex gap-3">
              <span>🔊</span>
              <span>Listen to the pronunciation multiple times</span>
            </li>
            <li className="flex gap-3">
              <span>📝</span>
              <span>Write the word down to practice spelling</span>
            </li>
            <li className="flex gap-3">
              <span>🗣️</span>
              <span>Say the word out loud several times</span>
            </li>
            <li className="flex gap-3">
              <span>🎯</span>
              <span>Use it in a sentence to remember the context</span>
            </li>
          </ul>
        </Card>

        {/* Complete Button */}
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
