"use client";

import { useState } from 'react';
import { AudioPlayer } from './AudioPlayer';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import type { MicroStoryData } from '@/types/lesson';

export interface MicroStoryProps {
  story: MicroStoryData;
  onContinue: () => void;
}

export function MicroStory({
  story,
  onContinue,
}: MicroStoryProps) {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [hasSkipped, setHasSkipped] = useState(false);

  const displayText = story.text;

  const handleSkip = () => setHasSkipped(true);
  const handleContinue = () => onContinue();

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-purple-50 py-8">
      <div className="mx-auto w-full max-w-2xl px-4">
        {/* Story Card */}
        <Card className="overflow-hidden border-2 border-purple-200 bg-white shadow-lg">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-500 px-6 py-8">
            <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">
              ✨ {story.title}
            </h2>
            <p className="mt-2 text-center text-sm text-indigo-100">
              Narrated by {story.characterName || 'Luna'}
            </p>
          </div>

          <div className="p-6 sm:p-8">
            {/* Avatar Section */}
            <div className="mb-8 flex flex-col items-center">
              {/* Avatar Placeholder */}
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 text-5xl shadow-lg">
                🧑
              </div>

              {/* Audio Narration Player */}
              <div className="mt-6 w-full">
                <AudioPlayer
                  audioUrl={story.narrationUrl}
                  label="Listen to Story"
                  onPlay={() => setIsAudioPlaying(true)}
                  onPause={() => setIsAudioPlaying(false)}
                />
              </div>

              {/* Playing indicator */}
              {isAudioPlaying && (
                <div className="mt-4 flex items-center gap-2">
                  <span className="text-sm font-medium text-indigo-600">Now playing...</span>
                  <div className="flex gap-0.5">
                    <div className="h-2 w-0.5 animate-bounce bg-indigo-600" />
                    <div className="h-2 w-0.5 animate-bounce bg-indigo-600" style={{ animationDelay: '0.1s' }} />
                    <div className="h-2 w-0.5 animate-bounce bg-indigo-600" style={{ animationDelay: '0.2s' }} />
                  </div>
                </div>
              )}
            </div>

            {/* Story Text */}
            <div className="rounded-lg bg-slate-50 p-6">
              <p className="whitespace-pre-wrap text-base leading-relaxed text-slate-800 sm:text-lg">
                {displayText}
              </p>

              {/* Read Along Prompt */}
              {!isAudioPlaying && !hasSkipped && (
                <p className="mt-4 text-sm text-slate-600">💡 Tip: Play the audio to hear the story narrated while you read along!</p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button variant="outline" fullWidth onClick={handleSkip} disabled={hasSkipped}>
                {hasSkipped ? '✓ Skipped' : 'Skip Story'}
              </Button>
              <Button fullWidth onClick={handleContinue}>Continue to Lesson →</Button>
            </div>
          </div>
        </Card>

        {/* Optional: Show reading progress */}
        {isAudioPlaying && (
          <div className="mt-6 rounded-lg bg-white p-4 text-center">
            <p className="text-sm text-slate-600">📖 Keep reading along with the narration...</p>
          </div>
        )}
      </div>
    </div>
  );
}
