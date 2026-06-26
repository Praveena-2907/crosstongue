'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/Button';

export interface AudioPlayerProps {
  audioUrl: string;
  onPlay?: () => void;
  onPause?: () => void;
  showLabel?: boolean;
  label?: string;
  compact?: boolean;
}

export function AudioPlayer({
  audioUrl,
  onPlay,
  onPause,
  showLabel = true,
  label = 'Play Audio',
  compact = false,
}: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const handlePlayPause = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
        onPause?.();
      } else {
        setIsLoading(true);
        await audio.play();
        setIsPlaying(true);
        onPlay?.();
      }
    } catch (error) {
      console.error('Audio playback error:', error);
      setIsPlaying(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReplay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      audio.currentTime = 0;
      setIsLoading(true);
      await audio.play();
      setIsPlaying(true);
      onPlay?.();
    } catch (error) {
      console.error('Audio playback error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audio.currentTime = percent * duration;
  };

  const formatTime = (time: number): string => {
    if (!Number.isFinite(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <audio ref={audioRef} src={audioUrl} />
        <Button
          variant="primary"
          onClick={handlePlayPause}
          disabled={isLoading}
          className="gap-2"
        >
          {isPlaying ? '⏸' : '▶'} {showLabel ? label : ''}
        </Button>
        <Button
          variant="outline"
          onClick={handleReplay}
          disabled={isLoading}
        >
          🔄
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full space-y-3">
      <audio ref={audioRef} src={audioUrl} />

      {showLabel && <p className="text-sm font-medium text-slate-700">{label}</p>}

      {/* Progress Bar */}
      <div
        onClick={handleProgressClick}
        className="h-2 w-full cursor-pointer rounded-full bg-slate-200"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-100"
          style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
        />
      </div>

      {/* Time Display */}
      <div className="flex items-center justify-between text-xs text-slate-600">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-3">
        <Button
          variant="primary"
          onClick={handlePlayPause}
          disabled={isLoading}
          className="gap-2"
        >
          {isLoading ? '⏳' : isPlaying ? '⏸' : '▶'}
          {isPlaying ? 'Pause' : 'Play'}
        </Button>

        <Button
          variant="outline"
          onClick={handleReplay}
          disabled={isLoading}
          className="gap-2"
        >
          🔄 Replay
        </Button>
      </div>

      {/* Fallback message for unsupported audio */}
      <p className="text-xs text-slate-500">
        {!audioUrl && 'Audio not available'}
      </p>
    </div>
  );
}
