'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { 
  Calendar, 
  Clock, 
  ChevronRight, 
  CheckCircle2,
  BookOpen,
  Sparkles,
  Zap,
  TrendingUp,
  ArrowRight,
  Download,
  Copy,
  Check,
  FileText
} from 'lucide-react';
import { studyPlans, StudyPlanTemplate, StudyWeek } from '../data/study-plans';
import { useStudyStore, getCompanyById } from '../store';
import clsx from 'clsx';

const categoryColors: Record<string, string> = {
  javascript: 'bg-yellow-500/15 text-yellow-500 border-yellow-500/30',
  react: 'bg-cyan-500/15 text-cyan-500 border-cyan-500/30',
  'system-design': 'bg-orange-500/15 text-orange-500 border-orange-500/30',
  dsa: 'bg-purple-500/15 text-purple-500 border-purple-500/30',
};

const planIcons: Record<string, React.ReactNode> = {
  'intensive-8-week': <Calendar className="w-6 h-6" />,
  'sprint-4-week': <Zap className="w-6 h-6" />,
  'daily-maintenance': <TrendingUp className="w-6 h-6" />,
};

export default function StudyPlanPage() {
  const [selectedPlan, setSelectedPlan] = useState<StudyPlanTemplate | null>(null);
  const [expandedWeek, setExpandedWeek] = useState<number | null>(null);
  const [showExportModal, setShowExportModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const { questions, studyPlan: userStudyPlan } = useStudyStore();

  const getQuestionTitle = (id: string) => {
    const question = questions.find(q => q.id === id);
    return question?.title || id;
  };

  const getQuestionCategory = (id: string) => {
    const question = questions.find(q => q.id === id);
    return question?.category || 'javascript';
  };

  const getQuestionDifficulty = (id: string) => {
    const question = questions.find(q => q.id === id);
    return question?.difficulty || 'medium';
  };

  const getQuestionTime = (id: string) => {
    const question = questions.find(q => q.id === id);
    return question?.estimatedTime || 20;
  };

  const getQuestionSourceUrls = (id: string) => {
    const question = questions.find(q => q.id === id);
    return question?.sourceUrls || {};
  };

  const getQuestionSources = (id: string) => {
    const question = questions.find(q => q.id === id);
    return question?.sources || [];
  };

  // Generate markdown export with checkboxes
  const generateMarkdown = useCallback((plan: StudyPlanTemplate) => {
    const companies = userStudyPlan.targetCompanies
      .map(id => getCompanyById(id)?.name)
      .filter(Boolean)
      .join(', ');

    let md = `# 📚 ${plan.name} Study Plan\n\n`;
    md += `**Duration:** ${plan.duration}\n`;
    md += `**Target Companies:** ${companies}\n`;
    md += `**Total Questions:** ${plan.weeks.reduce((sum, w) => sum + w.questions.length, 0)}\n\n`;
    md += `---\n\n`;

    // Category breakdown
    md += `## 📊 Category Focus\n\n`;
    Object.entries(plan.categoryWeights).forEach(([category, weight]) => {
      const emoji = category === 'javascript' ? '🟡' : 
                   category === 'react' ? '🔵' : 
                   category === 'system-design' ? '🟠' : '🟣';
      md += `- ${emoji} **${category.replace('-', ' ')}**: ${Math.round(weight * 100)}%\n`;
    });
    md += `\n---\n\n`;

    // Weekly breakdown with checkboxes
    plan.weeks.forEach(week => {
      md += `## Week ${week.week}: ${week.theme}\n\n`;
      md += `> ${week.focus}\n\n`;
      md += `**Daily Goal:** ${week.dailyGoal} questions/day\n\n`;

      md += `### Questions\n\n`;
      week.questions.forEach(qId => {
        const title = getQuestionTitle(qId);
        const category = getQuestionCategory(qId);
        const difficulty = getQuestionDifficulty(qId);
        const time = getQuestionTime(qId);
        const sourceUrls = getQuestionSourceUrls(qId);
        const sources = getQuestionSources(qId);
        const diffEmoji = difficulty === 'easy' ? '🟢' : difficulty === 'medium' ? '🟡' : '🔴';
        
        // Build source links
        const sourceLinks = sources.map(source => {
          const url = sourceUrls[source];
          if (url) {
            return `[${source}](${url})`;
          }
          // Fallback URLs for common sources without specific URLs
          if (source === 'GreatFrontEnd') {
            return `[GFE](https://www.greatfrontend.com/questions)`;
          }
          if (source === 'LeetCode') {
            return `[LC](https://leetcode.com/problemset/)`;
          }
          if (source === 'FrontendLead') {
            return `[FL](https://frontendlead.com/coding-questions)`;
          }
          return source;
        }).join(' · ');
        
        md += `- [ ] **${title}** ${diffEmoji} (${category}, ~${time}min)`;
        if (sourceLinks) {
          md += ` — ${sourceLinks}`;
        }
        md += `\n`;
      });

      md += `\n### 💡 Tips\n\n`;
      week.tips.forEach(tip => {
        md += `- ${tip}\n`;
      });

      md += `\n---\n\n`;
    });

    // Progress tracking section
    md += `## 📈 Progress Tracking\n\n`;
    md += `| Week | Theme | Questions | Completed |\n`;
    md += `|------|-------|-----------|----------|\n`;
    plan.weeks.forEach(week => {
      md += `| W${week.week} | ${week.theme} | ${week.questions.length} | ☐ |\n`;
    });

    md += `\n---\n\n`;
    md += `## 📝 Notes\n\n`;
    md += `<!-- Add your study notes here -->\n\n`;
    md += `\n---\n\n`;
    md += `*Generated by StudyBuddy on ${new Date().toLocaleDateString()}*\n`;

    return md;
  }, [userStudyPlan.targetCompanies, getQuestionTitle, getQuestionCategory]);

  const handleCopyToClipboard = useCallback(async () => {
    if (!selectedPlan) return;
    const markdown = generateMarkdown(selectedPlan);
    await navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [selectedPlan, generateMarkdown]);

  const handleDownload = useCallback(() => {
    if (!selectedPlan) return;
    const markdown = generateMarkdown(selectedPlan);
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `study-plan-${selectedPlan.id}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [selectedPlan, generateMarkdown]);

  return (
    <div className="animate-fade-in max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2 flex items-center gap-3">
          <Sparkles className="w-8 h-8 text-amber-500" />
          Study Plans
        </h1>
        <p className="text-[var(--text-secondary)]">
          Structured learning paths optimized for your target companies
        </p>
      </div>

      {/* Current targets */}
      <div className="card mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">Your Target Companies</h2>
          <Link href="/companies" className="text-sm text-amber-500 hover:text-amber-400 flex items-center gap-1">
            Edit <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="flex flex-wrap gap-3">
          {userStudyPlan.targetCompanies.map(companyId => {
            const company = getCompanyById(companyId);
            if (!company) return null;
            return (
              <div 
                key={companyId}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-subtle)]"
              >
                <span className="text-xl">{company.logo}</span>
                <span className="font-medium text-[var(--text-primary)]">{company.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {!selectedPlan ? (
        /* Plan Selection */
        <div className="grid gap-6 md:grid-cols-3">
          {studyPlans.map(plan => (
            <button
              key={plan.id}
              onClick={() => setSelectedPlan(plan)}
              className="card text-left hover:border-amber-500/50 transition-all group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-amber-500/10 text-amber-500 group-hover:bg-amber-500/20 transition-colors">
                  {planIcons[plan.id]}
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--text-primary)]">{plan.name}</h3>
                  <p className="text-sm text-[var(--text-tertiary)]">{plan.duration}</p>
                </div>
              </div>
              <p className="text-sm text-[var(--text-secondary)] mb-4">
                {plan.description}
              </p>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1 text-[var(--text-tertiary)]">
                    <BookOpen className="w-4 h-4" />
                    {plan.weeks.reduce((sum, w) => sum + w.questions.length, 0)} questions
                  </span>
                  <span className="flex items-center gap-1 text-[var(--text-tertiary)]">
                    <Clock className="w-4 h-4" />
                    {plan.weeks.length} weeks
                  </span>
                </div>
                <ArrowRight className="w-5 h-5 text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </button>
          ))}
        </div>
      ) : (
        /* Plan Detail View */
        <div>
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setSelectedPlan(null)}
              className="btn btn-ghost"
            >
              ← Back to Plans
            </button>
            
            {/* Export buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowExportModal(true)}
                className="btn btn-secondary"
              >
                <FileText className="w-4 h-4" />
                Preview
              </button>
              <button
                onClick={handleCopyToClipboard}
                className="btn btn-secondary"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
              <button
                onClick={handleDownload}
                className="btn btn-primary"
              >
                <Download className="w-4 h-4" />
                Export .md
              </button>
            </div>
          </div>

          <div className="card mb-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="p-4 rounded-xl bg-amber-500/10 text-amber-500">
                  {planIcons[selectedPlan.id]}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-[var(--text-primary)]">{selectedPlan.name}</h2>
                  <p className="text-[var(--text-secondary)]">{selectedPlan.description}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-amber-500">{selectedPlan.duration}</div>
                <div className="text-sm text-[var(--text-tertiary)]">
                  {selectedPlan.weeks.reduce((sum, w) => sum + w.questions.length, 0)} total questions
                </div>
              </div>
            </div>

            {/* Category weights */}
            <div className="grid grid-cols-4 gap-3 pt-4 border-t border-[var(--border-subtle)]">
              {Object.entries(selectedPlan.categoryWeights).map(([category, weight]) => (
                <div key={category} className="text-center">
                  <div className={clsx(
                    'text-xs font-medium px-2 py-1 rounded-md mb-1 inline-block border',
                    categoryColors[category]
                  )}>
                    {category.replace('-', ' ')}
                  </div>
                  <div className="text-lg font-bold text-[var(--text-primary)]">{Math.round(weight * 100)}%</div>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly breakdown */}
          <div className="space-y-4">
            {selectedPlan.weeks.map((week) => (
              <WeekCard
                key={week.week}
                week={week}
                isExpanded={expandedWeek === week.week}
                onToggle={() => setExpandedWeek(expandedWeek === week.week ? null : week.week)}
                getQuestionTitle={getQuestionTitle}
                getQuestionCategory={getQuestionCategory}
              />
            ))}
          </div>
        </div>
      )}

      {/* Export Preview Modal */}
      {showExportModal && selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-[var(--bg-secondary)] rounded-2xl border border-[var(--border-subtle)] w-full max-w-4xl max-h-[80vh] flex flex-col shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-[var(--border-subtle)]">
              <h3 className="text-lg font-semibold text-[var(--text-primary)] flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-500" />
                Export Preview (Markdown)
              </h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyToClipboard}
                  className="btn btn-secondary py-1.5 px-3"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
                <button
                  onClick={handleDownload}
                  className="btn btn-primary py-1.5 px-3"
                >
                  <Download className="w-4 h-4" />
                  Download
                </button>
                <button
                  onClick={() => setShowExportModal(false)}
                  className="btn btn-ghost py-1.5 px-3"
                >
                  Close
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto p-4">
              <pre className="text-sm font-mono text-[var(--text-secondary)] whitespace-pre-wrap bg-[var(--bg-tertiary)] p-4 rounded-lg">
                {generateMarkdown(selectedPlan)}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function WeekCard({ 
  week, 
  isExpanded, 
  onToggle,
  getQuestionTitle,
  getQuestionCategory
}: { 
  week: StudyWeek; 
  isExpanded: boolean;
  onToggle: () => void;
  getQuestionTitle: (id: string) => string;
  getQuestionCategory: (id: string) => string;
}) {
  return (
    <div className="card overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full text-left flex items-center justify-between"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 font-bold text-lg">
            W{week.week}
          </div>
          <div>
            <h3 className="font-semibold text-[var(--text-primary)]">{week.theme}</h3>
            <p className="text-sm text-[var(--text-secondary)]">{week.focus}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-sm font-medium text-[var(--text-primary)]">
              {week.questions.length} questions
            </div>
            <div className="text-xs text-[var(--text-tertiary)]">
              {week.dailyGoal}/day goal
            </div>
          </div>
          <ChevronRight className={clsx(
            'w-5 h-5 text-[var(--text-tertiary)] transition-transform',
            isExpanded && 'rotate-90'
          )} />
        </div>
      </button>

      {isExpanded && (
        <div className="mt-6 pt-6 border-t border-[var(--border-subtle)]">
          {/* Questions */}
          <div className="mb-6">
            <h4 className="text-sm font-medium text-[var(--text-tertiary)] uppercase tracking-wider mb-3">
              Questions to Practice
            </h4>
            <div className="grid gap-2 md:grid-cols-2">
              {week.questions.map((qId) => {
                const category = getQuestionCategory(qId);
                return (
                  <Link
                    key={qId}
                    href={`/practice/${qId}`}
                    className="flex items-center gap-3 p-3 rounded-lg bg-[var(--bg-tertiary)] hover:bg-[var(--bg-elevated)] transition-colors group"
                  >
                    <div className={clsx(
                      'w-2 h-2 rounded-full',
                      category === 'javascript' && 'bg-yellow-500',
                      category === 'react' && 'bg-cyan-500',
                      category === 'system-design' && 'bg-orange-500',
                      category === 'dsa' && 'bg-purple-500',
                    )} />
                    <span className="text-sm text-[var(--text-primary)] group-hover:text-amber-500 transition-colors">
                      {getQuestionTitle(qId)}
                    </span>
                    <ChevronRight className="w-4 h-4 text-[var(--text-tertiary)] ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Tips */}
          <div>
            <h4 className="text-sm font-medium text-[var(--text-tertiary)] uppercase tracking-wider mb-3">
              Week Tips
            </h4>
            <div className="space-y-2">
              {week.tips.map((tip, idx) => (
                <div key={idx} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                  {tip}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

