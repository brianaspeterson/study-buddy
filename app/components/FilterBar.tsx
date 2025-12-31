'use client';

import { Search, X, Filter, ChevronDown } from 'lucide-react';
import { useStudyStore } from '../store';
import { companies } from '../data/companies';
import { Category, Difficulty, QuestionStatus } from '../types';
import clsx from 'clsx';
import { useState } from 'react';

const categories: { value: Category; label: string }[] = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'react', label: 'React' },
  { value: 'dsa', label: 'DSA' },
  { value: 'system-design', label: 'System Design' },
];

const difficulties: { value: Difficulty; label: string; color: string }[] = [
  { value: 'easy', label: 'Easy', color: 'text-emerald-500' },
  { value: 'medium', label: 'Medium', color: 'text-yellow-500' },
  { value: 'hard', label: 'Hard', color: 'text-red-500' },
];

const statuses: { value: QuestionStatus; label: string }[] = [
  { value: 'not-started', label: 'Not Started' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'needs-review', label: 'Needs Review' },
];

export default function FilterBar() {
  const { filters, setFilters, clearFilters, getFilteredQuestions, questions } = useStudyStore();
  const [showFilters, setShowFilters] = useState(false);
  
  const filteredCount = getFilteredQuestions().length;
  const hasFilters = 
    filters.categories.length > 0 || 
    filters.difficulties.length > 0 || 
    filters.companies.length > 0 ||
    filters.statuses.length > 0 ||
    filters.searchQuery;

  const toggleCategory = (category: Category) => {
    const updated = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category];
    setFilters({ categories: updated });
  };

  const toggleDifficulty = (difficulty: Difficulty) => {
    const updated = filters.difficulties.includes(difficulty)
      ? filters.difficulties.filter(d => d !== difficulty)
      : [...filters.difficulties, difficulty];
    setFilters({ difficulties: updated });
  };

  const toggleCompany = (companyId: string) => {
    const updated = filters.companies.includes(companyId)
      ? filters.companies.filter(c => c !== companyId)
      : [...filters.companies, companyId];
    setFilters({ companies: updated });
  };

  const toggleStatus = (status: QuestionStatus) => {
    const updated = filters.statuses.includes(status)
      ? filters.statuses.filter(s => s !== status)
      : [...filters.statuses, status];
    setFilters({ statuses: updated });
  };

  return (
    <div className="space-y-4">
      {/* Search and toggle */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-tertiary)]" />
          <input
            type="text"
            placeholder="Search questions..."
            value={filters.searchQuery}
            onChange={(e) => setFilters({ searchQuery: e.target.value })}
            className="input pl-10"
          />
          {filters.searchQuery && (
            <button
              onClick={() => setFilters({ searchQuery: '' })}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={clsx(
            'btn btn-secondary gap-2',
            hasFilters && 'ring-2 ring-amber-500/30'
          )}
        >
          <Filter className="w-4 h-4" />
          Filters
          {hasFilters && (
            <span className="px-1.5 py-0.5 text-xs rounded-full bg-amber-500 text-black">
              {filters.categories.length + filters.difficulties.length + filters.companies.length + filters.statuses.length}
            </span>
          )}
          <ChevronDown className={clsx('w-4 h-4 transition-transform', showFilters && 'rotate-180')} />
        </button>
      </div>

      {/* Filter panels */}
      {showFilters && (
        <div className="card animate-slide-up space-y-4">
          {/* Categories */}
          <div>
            <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wider mb-2">
              Category
            </p>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat.value}
                  onClick={() => toggleCategory(cat.value)}
                  className={clsx(
                    'px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
                    filters.categories.includes(cat.value)
                      ? `badge-${cat.value}`
                      : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]'
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div>
            <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wider mb-2">
              Difficulty
            </p>
            <div className="flex flex-wrap gap-2">
              {difficulties.map(diff => (
                <button
                  key={diff.value}
                  onClick={() => toggleDifficulty(diff.value)}
                  className={clsx(
                    'px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
                    filters.difficulties.includes(diff.value)
                      ? `bg-[var(--bg-elevated)] ${diff.color} ring-1 ring-current`
                      : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]'
                  )}
                >
                  {diff.label}
                </button>
              ))}
            </div>
          </div>

          {/* Status */}
          <div>
            <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wider mb-2">
              Status
            </p>
            <div className="flex flex-wrap gap-2">
              {statuses.map(stat => (
                <button
                  key={stat.value}
                  onClick={() => toggleStatus(stat.value)}
                  className={clsx(
                    'px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
                    filters.statuses.includes(stat.value)
                      ? 'bg-amber-500/20 text-amber-500 ring-1 ring-amber-500/30'
                      : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]'
                  )}
                >
                  {stat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Companies */}
          <div>
            <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wider mb-2">
              Companies
            </p>
            <div className="flex flex-wrap gap-2">
              {companies.map(company => (
                <button
                  key={company.id}
                  onClick={() => toggleCompany(company.id)}
                  className={clsx(
                    'px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2',
                    filters.companies.includes(company.id)
                      ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] ring-1 ring-[var(--border-strong)]'
                      : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]'
                  )}
                >
                  <span>{company.logo}</span>
                  {company.name}
                </button>
              ))}
            </div>
          </div>

          {/* Clear and results */}
          <div className="flex items-center justify-between pt-2 border-t border-[var(--border-subtle)]">
            <p className="text-sm text-[var(--text-secondary)]">
              Showing <span className="text-[var(--text-primary)] font-medium">{filteredCount}</span> of {questions.length} questions
            </p>
            {hasFilters && (
              <button
                onClick={clearFilters}
                className="text-sm text-amber-500 hover:text-amber-400 font-medium"
              >
                Clear all filters
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

