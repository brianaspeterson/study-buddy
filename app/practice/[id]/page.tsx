'use client';

import { useEffect, useState, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  Clock, 
  Building2, 
  Lightbulb, 
  CheckCircle2, 
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  BookOpen,
  MessageSquare,
  PartyPopper,
  ExternalLink
} from 'lucide-react';
import Link from 'next/link';
import { useStudyStore, getCompanyById, formatTime } from '../../store';
import { solutions } from '../../data/questions';
import Timer from '../../components/Timer';
import CodeEditor, { TestResult } from '../../components/CodeEditor';
import clsx from 'clsx';

const categoryLabels: Record<string, string> = {
  'javascript': 'JavaScript',
  'react': 'React',
  'dsa': 'DSA',
  'system-design': 'System Design',
};

export default function PracticePage() {
  const params = useParams();
  const router = useRouter();
  const questionId = params.id as string;
  
  const { 
    questions, 
    getProgress, 
    saveUserCode, 
    markAsCompleted, 
    markAsNeedsReview,
    setActiveQuestion,
    timerSeconds
  } = useStudyStore();
  
  const question = questions.find(q => q.id === questionId);
  const progress = getProgress(questionId);
  const solution = solutions.find(s => s.questionId === questionId);
  
  const [code, setCode] = useState(progress.userCode || question?.starterCode || '');
  const [showHints, setShowHints] = useState(false);
  const [revealedHints, setRevealedHints] = useState<number[]>([]);
  const [showSolution, setShowSolution] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'solution'>('description');
  const [showSuccess, setShowSuccess] = useState(false);
  const [lastTestResults, setLastTestResults] = useState<TestResult[]>([]);

  // Set active question on mount
  useEffect(() => {
    if (questionId) {
      setActiveQuestion(questionId);
    }
    return () => setActiveQuestion(null);
  }, [questionId, setActiveQuestion]);

  // Auto-save code
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (code !== question?.starterCode) {
        saveUserCode(questionId, code);
      }
    }, 1000);
    return () => clearTimeout(timeout);
  }, [code, questionId, question?.starterCode, saveUserCode]);

  if (!question) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
          Question not found
        </h2>
        <p className="text-[var(--text-secondary)] mb-4">
          The question you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link href="/questions" className="btn btn-primary">
          Back to Questions
        </Link>
      </div>
    );
  }

  const handleComplete = useCallback(() => {
    markAsCompleted(questionId);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  }, [questionId, markAsCompleted]);

  const handleNeedsReview = () => {
    markAsNeedsReview(questionId);
  };

  // Handle test completion - auto-mark as complete if all tests pass
  const handleTestComplete = useCallback((allPassed: boolean, results: TestResult[]) => {
    setLastTestResults(results);
    if (allPassed && results.length > 0) {
      // Auto-mark as complete when all tests pass
      handleComplete();
    }
  }, [handleComplete]);

  const revealHint = (index: number) => {
    if (!revealedHints.includes(index)) {
      setRevealedHints([...revealedHints, index]);
    }
  };

  return (
    <div className="animate-fade-in relative">
      {/* Success celebration overlay */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
          <div className="bg-emerald-500/95 text-white px-8 py-6 rounded-2xl shadow-2xl animate-bounce-in flex items-center gap-4">
            <PartyPopper className="w-10 h-10" />
            <div>
              <h3 className="text-xl font-bold">All Tests Passed! 🎉</h3>
              <p className="text-emerald-100">Question marked as complete</p>
            </div>
          </div>
        </div>
      )}

      {/* Back button and header */}
      <div className="flex items-center justify-between mb-6">
        <button 
          onClick={() => router.back()}
          className="btn btn-ghost"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <Timer targetTime={question.estimatedTime} />
      </div>

      {/* Main layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left side - Question details */}
        <div className="space-y-4">
          {/* Question header */}
          <div className="card">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className={clsx(
                    'px-2.5 py-1 rounded-md text-xs font-medium',
                    `badge-${question.category}`
                  )}>
                    {categoryLabels[question.category]}
                  </span>
                  <span className={clsx(
                    'text-xs font-medium',
                    `difficulty-${question.difficulty}`
                  )}>
                    {question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1)}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-[var(--text-tertiary)]">
                    <Clock className="w-3.5 h-3.5" />
                    {question.estimatedTime}m
                  </span>
                </div>
                <h1 className="text-xl font-bold text-[var(--text-primary)]">
                  {question.title}
                </h1>
              </div>

              {/* Status indicator */}
              <div className={clsx(
                'px-3 py-1.5 rounded-full text-xs font-medium',
                progress.status === 'completed' && 'bg-emerald-500/15 text-emerald-500',
                progress.status === 'in-progress' && 'bg-blue-500/15 text-blue-500',
                progress.status === 'needs-review' && 'bg-amber-500/15 text-amber-500',
                progress.status === 'not-started' && 'bg-[var(--bg-tertiary)] text-[var(--text-tertiary)]'
              )}>
                {progress.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </div>
            </div>

            {/* Companies */}
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="w-4 h-4 text-[var(--text-tertiary)]" />
              <div className="flex gap-2">
                {question.companies.map(companyId => {
                  const company = getCompanyById(companyId);
                  if (!company) return null;
                  return (
                    <span
                      key={companyId}
                      className="text-lg"
                      title={company.name}
                    >
                      {company.logo}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {question.tags.map(tag => (
                <span
                  key={tag}
                  className="px-2 py-1 rounded-md text-xs bg-[var(--bg-tertiary)] text-[var(--text-secondary)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Source Links */}
            {question.sources && question.sources.length > 0 && (
              <div className="mt-4 pt-4 border-t border-[var(--border-subtle)]">
                <div className="flex items-center gap-2 mb-2">
                  <ExternalLink className="w-4 h-4 text-[var(--text-tertiary)]" />
                  <span className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wider">
                    Practice on
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {question.sources.map(source => {
                    const url = question.sourceUrls?.[source];
                    const sourceColors: Record<string, string> = {
                      'GreatFrontEnd': 'bg-emerald-500/15 text-emerald-500 hover:bg-emerald-500/25',
                      'LeetCode': 'bg-amber-500/15 text-amber-500 hover:bg-amber-500/25',
                      'FrontendLead': 'bg-purple-500/15 text-purple-500 hover:bg-purple-500/25',
                    };
                    const colorClass = sourceColors[source] || 'bg-blue-500/15 text-blue-500 hover:bg-blue-500/25';
                    
                    if (url) {
                      return (
                        <a
                          key={source}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={clsx(
                            'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5',
                            colorClass
                          )}
                        >
                          {source}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      );
                    }
                    
                    // Fallback for sources without specific URLs
                    const fallbackUrls: Record<string, string> = {
                      'GreatFrontEnd': 'https://www.greatfrontend.com/questions',
                      'LeetCode': 'https://leetcode.com/problemset/',
                      'FrontendLead': 'https://frontendlead.com/coding-questions',
                    };
                    const fallbackUrl = fallbackUrls[source];
                    
                    if (fallbackUrl) {
                      return (
                        <a
                          key={source}
                          href={fallbackUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={clsx(
                            'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5',
                            colorClass
                          )}
                        >
                          {source}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      );
                    }
                    
                    return (
                      <span
                        key={source}
                        className={clsx(
                          'px-3 py-1.5 rounded-lg text-xs font-medium',
                          colorClass
                        )}
                      >
                        {source}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Tabs */}
          <div className="flex gap-1 p-1 bg-[var(--bg-secondary)] rounded-lg border border-[var(--border-subtle)]">
            <button
              onClick={() => setActiveTab('description')}
              className={clsx(
                'flex-1 px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center justify-center gap-2',
                activeTab === 'description'
                  ? 'bg-[var(--bg-tertiary)] text-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              )}
            >
              <BookOpen className="w-4 h-4" />
              Description
            </button>
            <button
              onClick={() => setActiveTab('solution')}
              className={clsx(
                'flex-1 px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center justify-center gap-2',
                activeTab === 'solution'
                  ? 'bg-[var(--bg-tertiary)] text-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              )}
            >
              <Eye className="w-4 h-4" />
              Solution
            </button>
          </div>

          {/* Tab content */}
          <div className="card overflow-hidden">
            {activeTab === 'description' ? (
              <div className="markdown-content">
                <div className="whitespace-pre-wrap text-[var(--text-secondary)]">
                  {question.description}
                </div>
              </div>
            ) : (
              <div>
                {solution ? (
                  <>
                    {!showSolution ? (
                      <div className="text-center py-8">
                        <EyeOff className="w-12 h-12 text-[var(--text-tertiary)] mx-auto mb-4" />
                        <p className="text-[var(--text-secondary)] mb-4">
                          Are you sure you want to see the solution?
                        </p>
                        <button
                          onClick={() => setShowSolution(true)}
                          className="btn btn-secondary"
                        >
                          Reveal Solution
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div>
                          <h3 className="font-semibold text-[var(--text-primary)] mb-2">
                            Approach: {solution.approach}
                          </h3>
                          <pre className="bg-[var(--bg-tertiary)] p-4 rounded-lg overflow-x-auto text-sm">
                            <code>{solution.code}</code>
                          </pre>
                        </div>
                        <div className="markdown-content whitespace-pre-wrap text-sm text-[var(--text-secondary)]">
                          {solution.explanation}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <p className="text-[var(--text-tertiary)] text-center py-8">
                    No solution available yet.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Hints */}
          {question.hints && question.hints.length > 0 && (
            <div className="card">
              <button
                onClick={() => setShowHints(!showHints)}
                className="flex items-center justify-between w-full text-left"
              >
                <span className="flex items-center gap-2 font-medium text-[var(--text-primary)]">
                  <Lightbulb className="w-5 h-5 text-amber-500" />
                  Hints ({question.hints.length})
                </span>
                {showHints ? (
                  <ChevronUp className="w-5 h-5 text-[var(--text-tertiary)]" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-[var(--text-tertiary)]" />
                )}
              </button>
              
              {showHints && (
                <div className="mt-4 space-y-2">
                  {question.hints.map((hint, index) => (
                    <div 
                      key={index}
                      className="p-3 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-subtle)]"
                    >
                      {revealedHints.includes(index) ? (
                        <p className="text-sm text-[var(--text-secondary)]">{hint}</p>
                      ) : (
                        <button
                          onClick={() => revealHint(index)}
                          className="text-sm text-amber-500 hover:text-amber-400"
                        >
                          Click to reveal hint {index + 1}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right side - Code editor */}
        <div className="space-y-4">
          <div className="card p-0 overflow-hidden editor-container h-[500px]">
            <CodeEditor
              code={code}
              onChange={setCode}
              language="javascript"
              height="100%"
              testCases={question.testCases}
              onTestComplete={handleTestComplete}
            />
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleComplete}
              className="btn btn-primary flex-1"
            >
              <CheckCircle2 className="w-4 h-4" />
              Mark as Complete
            </button>
            <button
              onClick={handleNeedsReview}
              className="btn btn-secondary flex-1"
            >
              <RefreshCw className="w-4 h-4" />
              Needs Review
            </button>
          </div>

          {/* Session info */}
          <div className="card bg-[var(--bg-tertiary)] border-[var(--border-subtle)]">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--text-tertiary)]">This session</span>
              <span className="text-[var(--text-primary)] font-mono">{formatTime(timerSeconds)}</span>
            </div>
            {progress.attempts > 0 && (
              <div className="flex items-center justify-between text-sm mt-2">
                <span className="text-[var(--text-tertiary)]">Previous attempts</span>
                <span className="text-[var(--text-primary)]">{progress.attempts}</span>
              </div>
            )}
            {progress.timeSpent > 0 && (
              <div className="flex items-center justify-between text-sm mt-2">
                <span className="text-[var(--text-tertiary)]">Total time spent</span>
                <span className="text-[var(--text-primary)] font-mono">{formatTime(progress.timeSpent)}</span>
              </div>
            )}
          </div>

          {/* AI Help placeholder */}
          <div className="card bg-gradient-to-br from-purple-500/5 to-blue-500/5 border-purple-500/20">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-500/10">
                <MessageSquare className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <h3 className="font-medium text-[var(--text-primary)]">AI Assistant</h3>
                <p className="text-xs text-[var(--text-tertiary)]">
                  Get hints, explanations, and debugging help
                </p>
              </div>
            </div>
            <button className="btn btn-secondary w-full mt-4" disabled>
              Coming Soon
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

