'use client';

import { LucideIcon } from 'lucide-react';
import clsx from 'clsx';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color?: 'amber' | 'emerald' | 'blue' | 'purple';
  className?: string;
}

const colorMap = {
  amber: {
    bg: 'bg-amber-500/10',
    text: 'text-amber-500',
    ring: 'ring-amber-500/20',
  },
  emerald: {
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-500',
    ring: 'ring-emerald-500/20',
  },
  blue: {
    bg: 'bg-blue-500/10',
    text: 'text-blue-500',
    ring: 'ring-blue-500/20',
  },
  purple: {
    bg: 'bg-purple-500/10',
    text: 'text-purple-500',
    ring: 'ring-purple-500/20',
  },
};

export default function StatsCard({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  trend,
  color = 'amber',
  className 
}: StatsCardProps) {
  const colors = colorMap[color];

  return (
    <div className={clsx('card', className)}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-[var(--text-tertiary)] mb-1">{title}</p>
          <p className="text-3xl font-bold text-[var(--text-primary)]">{value}</p>
          {subtitle && (
            <p className="text-sm text-[var(--text-secondary)] mt-1">{subtitle}</p>
          )}
          {trend && (
            <p className={clsx(
              'text-sm font-medium mt-2',
              trend.isPositive ? 'text-emerald-500' : 'text-red-500'
            )}>
              {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
              <span className="text-[var(--text-tertiary)] font-normal"> vs last week</span>
            </p>
          )}
        </div>
        <div className={clsx(
          'p-3 rounded-xl ring-1',
          colors.bg,
          colors.ring
        )}>
          <Icon className={clsx('w-6 h-6', colors.text)} />
        </div>
      </div>
    </div>
  );
}

