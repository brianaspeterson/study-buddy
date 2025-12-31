'use client';

import { useEffect } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { useStudyStore, formatTime } from '../store';
import clsx from 'clsx';

interface TimerProps {
  targetTime?: number; // Optional target time in minutes
}

export default function Timer({ targetTime }: TimerProps) {
  const { 
    timerRunning, 
    timerSeconds, 
    startTimer, 
    pauseTimer, 
    resetTimer, 
    tickTimer 
  } = useStudyStore();

  // Tick every second
  useEffect(() => {
    const interval = setInterval(() => {
      tickTimer();
    }, 1000);

    return () => clearInterval(interval);
  }, [tickTimer]);

  const targetSeconds = targetTime ? targetTime * 60 : null;
  const isOverTime = targetSeconds && timerSeconds > targetSeconds;
  const progress = targetSeconds 
    ? Math.min((timerSeconds / targetSeconds) * 100, 100) 
    : 0;

  return (
    <div className="flex items-center gap-4">
      {/* Timer display */}
      <div className="relative">
        {targetSeconds && (
          <svg className="absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)] -rotate-90">
            <circle
              cx="50%"
              cy="50%"
              r="calc(50% - 2px)"
              fill="none"
              stroke="var(--bg-tertiary)"
              strokeWidth="3"
            />
            <circle
              cx="50%"
              cy="50%"
              r="calc(50% - 2px)"
              fill="none"
              stroke={isOverTime ? 'var(--error)' : 'var(--accent-primary)'}
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={`${progress * 2.51} 251`}
              className="transition-all duration-1000"
            />
          </svg>
        )}
        <div 
          className={clsx(
            'font-mono text-2xl font-bold px-4 py-2 rounded-lg',
            timerRunning && 'animate-pulse-glow',
            isOverTime ? 'text-red-500' : 'text-[var(--text-primary)]'
          )}
        >
          {formatTime(timerSeconds)}
        </div>
      </div>

      {/* Target time indicator */}
      {targetTime && (
        <span className="text-sm text-[var(--text-tertiary)]">
          / {targetTime}:00
        </span>
      )}

      {/* Controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={timerRunning ? pauseTimer : startTimer}
          className={clsx(
            'p-2 rounded-lg transition-all',
            timerRunning 
              ? 'bg-amber-500/20 text-amber-500 hover:bg-amber-500/30'
              : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
          )}
          aria-label={timerRunning ? 'Pause timer' : 'Start timer'}
        >
          {timerRunning ? (
            <Pause className="w-4 h-4" />
          ) : (
            <Play className="w-4 h-4" />
          )}
        </button>
        <button
          onClick={resetTimer}
          className="p-2 rounded-lg bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-all"
          aria-label="Reset timer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

