'use client';

import Link from 'next/link';
import { Clock, Building2, CheckCircle2, Circle, RefreshCw, PlayCircle } from 'lucide-react';
import { Question, QuestionStatus } from '../types';
import { useStudyStore, getCompanyById } from '../store';
import clsx from 'clsx';

interface QuestionCardProps {
  question: Question;
  index?: number;
}

const statusConfig: Record<QuestionStatus, { icon: typeof Circle; color: string; label: string }> = {
  'not-started': { icon: Circle, color: 'text-[var(--text-tertiary)]', label: 'Not Started' },
  'in-progress': { icon: PlayCircle, color: 'text-blue-500', label: 'In Progress' },
  'completed': { icon: CheckCircle2, color: 'text-emerald-500', label: 'Completed' },
  'needs-review': { icon: RefreshCw, color: 'text-amber-500', label: 'Needs Review' },
};

const categoryLabels: Record<string, string> = {
  'javascript': 'JavaScript',
  'react': 'React',
  'dsa': 'DSA',
  'system-design': 'System Design',
};

export default function QuestionCard({ question, index = 0 }: QuestionCardProps) {
  const { getProgress, studyPlan } = useStudyStore();
  const progress = getProgress(question.id);
  const status = statusConfig[progress.status];
  const StatusIcon = status.icon;

  // Get company colors for target companies
  const targetCompanyMatches = question.companies.filter(c => 
    studyPlan.targetCompanies.includes(c)
  );

  return (
    <Link href={`/practice/${question.id}`}>
      <div 
        className={clsx(
          'card group cursor-pointer animate-slide-up',
          progress.status === 'completed' && 'opacity-75'
        )}
        style={{ animationDelay: `${index * 0.05}s` }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {/* Header */}
            <div className="flex items-center gap-3 mb-2">
              <StatusIcon className={clsx('w-5 h-5 flex-shrink-0', status.color)} />
              <h3 className="font-semibold text-[var(--text-primary)] truncate group-hover:text-amber-500 transition-colors">
                {question.title}
              </h3>
            </div>

            {/* Tags row */}
            <div className="flex flex-wrap items-center gap-2 mt-3">
              {/* Category badge */}
              <span className={clsx(
                'px-2.5 py-1 rounded-md text-xs font-medium',
                `badge-${question.category}`
              )}>
                {categoryLabels[question.category]}
              </span>

              {/* Difficulty */}
              <span className={clsx(
                'text-xs font-medium',
                `difficulty-${question.difficulty}`
              )}>
                {question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1)}
              </span>

              {/* Time estimate */}
              <span className="flex items-center gap-1 text-xs text-[var(--text-tertiary)]">
                <Clock className="w-3.5 h-3.5" />
                {question.estimatedTime}m
              </span>

              {/* Must know badge */}
              {question.tags.includes('must-know') && (
                <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-amber-500/15 text-amber-500 border border-amber-500/30">
                  Must Know
                </span>
              )}
            </div>

            {/* Companies */}
            {targetCompanyMatches.length > 0 && (
              <div className="flex items-center gap-2 mt-3">
                <Building2 className="w-3.5 h-3.5 text-[var(--text-tertiary)]" />
                <div className="flex gap-1.5">
                  {targetCompanyMatches.slice(0, 4).map(companyId => {
                    const company = getCompanyById(companyId);
                    if (!company) return null;
                    return (
                      <span
                        key={companyId}
                        className="text-sm"
                        title={company.name}
                      >
                        {company.logo}
                      </span>
                    );
                  })}
                  {targetCompanyMatches.length > 4 && (
                    <span className="text-xs text-[var(--text-tertiary)]">
                      +{targetCompanyMatches.length - 4}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right side - progress indicator */}
          <div className="flex flex-col items-end gap-2">
            {progress.attempts > 0 && (
              <span className="text-xs text-[var(--text-tertiary)]">
                {progress.attempts} attempt{progress.attempts !== 1 ? 's' : ''}
              </span>
            )}
            {progress.timeSpent > 0 && (
              <span className="text-xs text-[var(--text-tertiary)]">
                {Math.floor(progress.timeSpent / 60)}m spent
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

