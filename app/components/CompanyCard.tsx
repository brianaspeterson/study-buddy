'use client';

import { Check } from 'lucide-react';
import { Company } from '../types';
import { useStudyStore } from '../store';
import clsx from 'clsx';

interface CompanyCardProps {
  company: Company;
  showDetails?: boolean;
}

export default function CompanyCard({ company, showDetails = false }: CompanyCardProps) {
  const { studyPlan, toggleCompany, getCompanyQuestions } = useStudyStore();
  const isSelected = studyPlan.targetCompanies.includes(company.id);
  const questions = getCompanyQuestions(company.id);

  return (
    <div
      onClick={() => toggleCompany(company.id)}
      className={clsx(
        'card cursor-pointer relative overflow-hidden',
        isSelected && 'ring-2 ring-amber-500/50 border-amber-500/30'
      )}
    >
      {/* Selection indicator */}
      {isSelected && (
        <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center">
          <Check className="w-4 h-4 text-black" />
        </div>
      )}

      {/* Company header */}
      <div className="flex items-center gap-3 mb-3">
        <span className="text-3xl">{company.logo}</span>
        <div>
          <h3 className="font-semibold text-[var(--text-primary)]">{company.name}</h3>
          <p className="text-xs text-[var(--text-tertiary)]">{questions.length} questions</p>
        </div>
      </div>

      {showDetails && (
        <>
          {/* Interview format */}
          <p className="text-sm text-[var(--text-secondary)] mb-3">
            {company.interviewFormat}
          </p>

          {/* Focus areas */}
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wider">
              Focus Areas
            </p>
            <div className="flex flex-wrap gap-1.5">
              {company.focusAreas.slice(0, 4).map((area, i) => (
                <span
                  key={i}
                  className="px-2 py-1 rounded-md text-xs bg-[var(--bg-tertiary)] text-[var(--text-secondary)]"
                >
                  {area}
                </span>
              ))}
              {company.focusAreas.length > 4 && (
                <span className="px-2 py-1 text-xs text-[var(--text-tertiary)]">
                  +{company.focusAreas.length - 4} more
                </span>
              )}
            </div>
          </div>

          {/* Category weights */}
          <div className="mt-4 pt-4 border-t border-[var(--border-subtle)]">
            <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wider mb-2">
              Interview Weight
            </p>
            <div className="space-y-2">
              {Object.entries(company.questionWeights).map(([category, weight]) => (
                <div key={category} className="flex items-center gap-2">
                  <span className="text-xs w-24 text-[var(--text-secondary)] capitalize">
                    {category.replace('-', ' ')}
                  </span>
                  <div className="flex-1 progress-bar h-1.5">
                    <div 
                      className="progress-bar-fill h-full"
                      style={{ width: `${weight * 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-[var(--text-tertiary)] w-8 text-right">
                    {Math.round(weight * 100)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Accent line */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-1"
        style={{ 
          background: isSelected 
            ? `linear-gradient(90deg, ${company.color}, transparent)`
            : 'transparent'
        }}
      />
    </div>
  );
}

