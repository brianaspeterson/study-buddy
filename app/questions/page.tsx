'use client';

import { useStudyStore } from '../store';
import QuestionCard from '../components/QuestionCard';
import FilterBar from '../components/FilterBar';
import { BookOpen } from 'lucide-react';

export default function QuestionsPage() {
  const { getFilteredQuestions } = useStudyStore();
  const questions = getFilteredQuestions();

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)] flex items-center gap-3">
          <BookOpen className="w-7 h-7 text-amber-500" />
          Question Bank
        </h1>
        <p className="text-[var(--text-secondary)] mt-1">
          Browse and filter questions by category, difficulty, and company
        </p>
      </div>

      {/* Filters */}
      <FilterBar />

      {/* Questions Grid */}
      {questions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {questions.map((question, index) => (
            <QuestionCard key={question.id} question={question} index={index} />
          ))}
        </div>
      ) : (
        <div className="card text-center py-12">
          <BookOpen className="w-12 h-12 text-[var(--text-tertiary)] mx-auto mb-4" />
          <h3 className="text-lg font-medium text-[var(--text-primary)] mb-2">
            No questions found
          </h3>
          <p className="text-[var(--text-secondary)]">
            Try adjusting your filters to see more questions
          </p>
        </div>
      )}
    </div>
  );
}

