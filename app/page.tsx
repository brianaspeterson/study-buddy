"use client";

import {
  Target,
  Clock,
  CheckCircle2,
  BookOpen,
  Flame,
  TrendingUp,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useStudyStore, formatDuration, getCompanyById } from "./store";
import StatsCard from "./components/StatsCard";
import ProgressRing from "./components/ProgressRing";
import QuestionCard from "./components/QuestionCard";
import { differenceInDays, format } from "date-fns";

export default function Dashboard() {
  const { studyPlan, getOverallStats, getRecommendedQuestions } =
    useStudyStore();

  const stats = getOverallStats();
  const recommendedQuestions = getRecommendedQuestions(5);
  const daysUntilTarget = differenceInDays(studyPlan.targetDate, new Date());

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text-primary)]">
            Welcome back! 👋
          </h1>
          <p className="text-[var(--text-secondary)] mt-1">
            {daysUntilTarget > 0
              ? `${daysUntilTarget} days until your target date (${format(
                  studyPlan.targetDate,
                  "MMM d, yyyy"
                )})`
              : "Your target date has passed. Keep practicing!"}
          </p>
        </div>
        <Link href="/questions" className="btn btn-primary">
          <Sparkles className="w-4 h-4" />
          Start Practicing
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Questions Completed"
          value={stats.completed}
          subtitle={`of ${stats.totalQuestions} total`}
          icon={CheckCircle2}
          color="emerald"
        />
        <StatsCard
          title="In Progress"
          value={stats.inProgress}
          subtitle={`${stats.needsReview} need review`}
          icon={BookOpen}
          color="blue"
        />
        <StatsCard
          title="Time Studied"
          value={formatDuration(stats.totalTimeSpent)}
          subtitle="total practice time"
          icon={Clock}
          color="purple"
        />
        <StatsCard
          title="Current Streak"
          value={studyPlan.currentStreak}
          subtitle={
            studyPlan.currentStreak > 0 ? "days in a row!" : "Start today!"
          }
          icon={Flame}
          color="amber"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Progress Overview */}
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              Progress by Category
            </h2>
            <Link
              href="/questions"
              className="text-sm text-amber-500 hover:text-amber-400 flex items-center gap-1"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Object.entries(stats.byCategory).map(([category, data]) => (
              <div key={category} className="text-center">
                <ProgressRing
                  progress={
                    data.total > 0 ? (data.completed / data.total) * 100 : 0
                  }
                  size={80}
                  strokeWidth={6}
                  label={`${data.completed}`}
                  sublabel={`/ ${data.total}`}
                  color={
                    category === "javascript"
                      ? "amber"
                      : category === "react"
                      ? "blue"
                      : category === "dsa"
                      ? "purple"
                      : "amber"
                  }
                />
                <p className="mt-2 text-sm text-[var(--text-secondary)] capitalize">
                  {category.replace("-", " ")}
                </p>
              </div>
            ))}
          </div>

          {/* Difficulty breakdown */}
          <div className="mt-8 pt-6 border-t border-[var(--border-subtle)]">
            <h3 className="text-sm font-medium text-[var(--text-tertiary)] uppercase tracking-wider mb-4">
              By Difficulty
            </h3>
            <div className="space-y-3">
              {Object.entries(stats.byDifficulty).map(([difficulty, data]) => (
                <div key={difficulty} className="flex items-center gap-3">
                  <span
                    className={`text-sm w-16 capitalize difficulty-${difficulty}`}
                  >
                    {difficulty}
                  </span>
                  <div className="flex-1 progress-bar h-2">
                    <div
                      className="progress-bar-fill h-full"
                      style={{
                        width: `${
                          data.total > 0
                            ? (data.completed / data.total) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                  <span className="text-sm text-[var(--text-tertiary)] w-12 text-right">
                    {data.completed}/{data.total}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Target Companies */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              Target Companies
            </h2>
            <Link
              href="/companies"
              className="text-sm text-amber-500 hover:text-amber-400 flex items-center gap-1"
            >
              Edit <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-3">
            {studyPlan.targetCompanies.slice(0, 5).map((companyId) => {
              const company = getCompanyById(companyId);
              if (!company) return null;

              return (
                <div
                  key={companyId}
                  className="flex items-center gap-3 p-3 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-subtle)]"
                >
                  <span className="text-2xl">{company.logo}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-[var(--text-primary)] truncate">
                      {company.name}
                    </p>
                    <p className="text-xs text-[var(--text-tertiary)] truncate">
                      {company.focusAreas[0]}
                    </p>
                  </div>
                </div>
              );
            })}
            {studyPlan.targetCompanies.length === 0 && (
              <p className="text-sm text-[var(--text-tertiary)] text-center py-4">
                No companies selected.{" "}
                <Link href="/companies" className="text-amber-500">
                  Add some!
                </Link>
              </p>
            )}
          </div>

          {/* Daily goal */}
          <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-[var(--text-secondary)]">
                Daily Goal
              </span>
              <span className="text-sm font-medium text-[var(--text-primary)]">
                {studyPlan.dailyGoal} questions
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-amber-500" />
              <span className="text-xs text-[var(--text-tertiary)]">
                Keep it up to maintain your streak!
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Questions */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-[var(--text-primary)] flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-amber-500" />
            Recommended for You
          </h2>
          <Link
            href="/questions"
            className="text-sm text-amber-500 hover:text-amber-400 flex items-center gap-1"
          >
            See all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendedQuestions.map((question, index) => (
            <QuestionCard key={question.id} question={question} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
