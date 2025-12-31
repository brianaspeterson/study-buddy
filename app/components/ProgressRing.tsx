'use client';

import clsx from 'clsx';

interface ProgressRingProps {
  progress: number; // 0-100
  size?: number;
  strokeWidth?: number;
  label?: string;
  sublabel?: string;
  color?: 'amber' | 'emerald' | 'blue' | 'purple';
}

const colorMap = {
  amber: 'stroke-amber-500',
  emerald: 'stroke-emerald-500',
  blue: 'stroke-blue-500',
  purple: 'stroke-purple-500',
};

export default function ProgressRing({
  progress,
  size = 120,
  strokeWidth = 8,
  label,
  sublabel,
  color = 'amber',
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg
        className="-rotate-90"
        width={size}
        height={size}
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--bg-tertiary)"
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          className={clsx(colorMap[color], 'transition-all duration-700 ease-out')}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {label && (
          <span className="text-2xl font-bold text-[var(--text-primary)]">{label}</span>
        )}
        {sublabel && (
          <span className="text-xs text-[var(--text-tertiary)]">{sublabel}</span>
        )}
      </div>
    </div>
  );
}

