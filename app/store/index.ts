import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  Question,
  Progress,
  StudyPlan,
  FilterOptions,
  Category,
  Difficulty,
  QuestionStatus,
  DailyStats,
} from "../types";
import {
  allQuestions as initialQuestions,
  questionStats,
} from "../data/questions";

// Re-export question stats for use in the app
export { questionStats };
import { companies } from "../data/companies";

interface StudyStore {
  // Questions
  questions: Question[];

  // Progress tracking
  progress: Record<string, Progress>;

  // Study plan
  studyPlan: StudyPlan;

  // UI state
  filters: FilterOptions;
  activeQuestionId: string | null;
  timerRunning: boolean;
  timerSeconds: number;

  // Daily stats
  dailyStats: DailyStats[];

  // Actions
  setFilters: (filters: Partial<FilterOptions>) => void;
  clearFilters: () => void;
  setActiveQuestion: (id: string | null) => void;

  // Progress actions
  updateProgress: (questionId: string, updates: Partial<Progress>) => void;
  getProgress: (questionId: string) => Progress;
  markAsCompleted: (questionId: string) => void;
  markAsNeedsReview: (questionId: string) => void;
  saveUserCode: (questionId: string, code: string) => void;

  // Timer actions
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  tickTimer: () => void;

  // Study plan actions
  updateStudyPlan: (updates: Partial<StudyPlan>) => void;
  toggleCompany: (companyId: string) => void;

  // Stats
  getTodayStats: () => DailyStats;
  getOverallStats: () => {
    totalQuestions: number;
    completed: number;
    inProgress: number;
    needsReview: number;
    totalTimeSpent: number;
    byCategory: Record<Category, { total: number; completed: number }>;
    byDifficulty: Record<Difficulty, { total: number; completed: number }>;
  };
  getFilteredQuestions: () => Question[];
  getCompanyQuestions: (companyId: string) => Question[];
  getRecommendedQuestions: (limit?: number) => Question[];
}

const defaultFilters: FilterOptions = {
  categories: [],
  difficulties: [],
  companies: [],
  statuses: [],
  searchQuery: "",
};

const defaultStudyPlan: StudyPlan = {
  targetCompanies: ["openai", "anthropic", "databricks"],
  targetDate: new Date("2026-03-01"),
  dailyGoal: 3,
  currentStreak: 0,
  lastStudyDate: null,
};

const getInitialProgress = (): Record<string, Progress> => {
  const progress: Record<string, Progress> = {};
  initialQuestions.forEach((q) => {
    progress[q.id] = {
      questionId: q.id,
      status: "not-started",
      attempts: 0,
      lastAttempt: null,
      timeSpent: 0,
      notes: "",
      userCode: q.starterCode || "",
    };
  });
  return progress;
};

export const useStudyStore = create<StudyStore>()(
  persist(
    (set, get) => ({
      // Initial state
      questions: initialQuestions,
      progress: getInitialProgress(),
      studyPlan: defaultStudyPlan,
      filters: defaultFilters,
      activeQuestionId: null,
      timerRunning: false,
      timerSeconds: 0,
      dailyStats: [],

      // Filter actions
      setFilters: (newFilters) =>
        set((state) => ({
          filters: { ...state.filters, ...newFilters },
        })),

      clearFilters: () => set({ filters: defaultFilters }),

      setActiveQuestion: (id) =>
        set({ activeQuestionId: id, timerSeconds: 0, timerRunning: false }),

      // Progress actions
      updateProgress: (questionId, updates) =>
        set((state) => {
          const existingProgress = state.progress[questionId] || {
            questionId,
            status: "not-started" as QuestionStatus,
            attempts: 0,
            timeSpent: 0,
            notes: "",
            userCode: "",
          };
          return {
            progress: {
              ...state.progress,
              [questionId]: {
                ...existingProgress,
                ...updates,
                lastAttempt: new Date(),
              },
            },
          };
        }),

      getProgress: (questionId) => {
        const state = get();
        return (
          state.progress[questionId] || {
            questionId,
            status: "not-started" as QuestionStatus,
            attempts: 0,
            lastAttempt: null,
            timeSpent: 0,
            notes: "",
          }
        );
      },

      markAsCompleted: (questionId) => {
        const state = get();
        const currentProgress = state.progress[questionId];
        set({
          progress: {
            ...state.progress,
            [questionId]: {
              questionId,
              status: "completed",
              attempts: (currentProgress?.attempts || 0) + 1,
              lastAttempt: new Date(),
              timeSpent: (currentProgress?.timeSpent || 0) + state.timerSeconds,
              notes: currentProgress?.notes || "",
              userCode: currentProgress?.userCode || "",
            },
          },
        });

        // Update streak
        const lastStudy = state.studyPlan.lastStudyDate;
        const isConsecutive =
          lastStudy &&
          new Date(lastStudy).toDateString() ===
            new Date(Date.now() - 86400000).toDateString();

        set((s) => ({
          studyPlan: {
            ...s.studyPlan,
            lastStudyDate: new Date(),
            currentStreak: isConsecutive ? s.studyPlan.currentStreak + 1 : 1,
          },
        }));
      },

      markAsNeedsReview: (questionId) =>
        set((state) => {
          const existingProgress = state.progress[questionId];
          return {
            progress: {
              ...state.progress,
              [questionId]: {
                questionId,
                status: "needs-review",
                attempts: existingProgress?.attempts || 0,
                timeSpent: existingProgress?.timeSpent || 0,
                notes: existingProgress?.notes || "",
                userCode: existingProgress?.userCode || "",
                lastAttempt: new Date(),
              },
            },
          };
        }),

      saveUserCode: (questionId, code) =>
        set((state) => {
          const existingProgress = state.progress[questionId];
          const currentStatus = existingProgress?.status || "not-started";
          return {
            progress: {
              ...state.progress,
              [questionId]: {
                ...existingProgress,
                questionId,
                userCode: code,
                status:
                  currentStatus === "not-started"
                    ? "in-progress"
                    : currentStatus,
                attempts: existingProgress?.attempts || 0,
                timeSpent: existingProgress?.timeSpent || 0,
                notes: existingProgress?.notes || "",
                lastAttempt: new Date(),
              },
            },
          };
        }),

      // Timer actions
      startTimer: () => set({ timerRunning: true }),
      pauseTimer: () => set({ timerRunning: false }),
      resetTimer: () => set({ timerSeconds: 0, timerRunning: false }),
      tickTimer: () =>
        set((state) => ({
          timerSeconds: state.timerRunning
            ? state.timerSeconds + 1
            : state.timerSeconds,
        })),

      // Study plan actions
      updateStudyPlan: (updates) =>
        set((state) => ({
          studyPlan: { ...state.studyPlan, ...updates },
        })),

      toggleCompany: (companyId) =>
        set((state) => {
          const current = state.studyPlan.targetCompanies;
          const updated = current.includes(companyId)
            ? current.filter((c) => c !== companyId)
            : [...current, companyId];
          return {
            studyPlan: { ...state.studyPlan, targetCompanies: updated },
          };
        }),

      // Stats getters
      getTodayStats: () => {
        const state = get();
        const today = new Date().toISOString().split("T")[0];
        const existing = state.dailyStats.find((s) => s.date === today);
        if (existing) return existing;

        return {
          date: today,
          questionsCompleted: 0,
          timeSpent: 0,
          categories: {
            javascript: 0,
            react: 0,
            "system-design": 0,
            dsa: 0,
          },
        };
      },

      getOverallStats: () => {
        const state = get();
        const questions = state.questions;
        const progress = state.progress;

        const byCategory: Record<
          Category,
          { total: number; completed: number }
        > = {
          javascript: { total: 0, completed: 0 },
          react: { total: 0, completed: 0 },
          "system-design": { total: 0, completed: 0 },
          dsa: { total: 0, completed: 0 },
        };

        const byDifficulty: Record<
          Difficulty,
          { total: number; completed: number }
        > = {
          easy: { total: 0, completed: 0 },
          medium: { total: 0, completed: 0 },
          hard: { total: 0, completed: 0 },
        };

        let completed = 0;
        let inProgress = 0;
        let needsReview = 0;
        let totalTimeSpent = 0;

        questions.forEach((q) => {
          const p = progress[q.id];
          byCategory[q.category].total++;
          byDifficulty[q.difficulty].total++;

          if (p) {
            totalTimeSpent += p.timeSpent;
            if (p.status === "completed") {
              completed++;
              byCategory[q.category].completed++;
              byDifficulty[q.difficulty].completed++;
            } else if (p.status === "in-progress") {
              inProgress++;
            } else if (p.status === "needs-review") {
              needsReview++;
            }
          }
        });

        return {
          totalQuestions: questions.length,
          completed,
          inProgress,
          needsReview,
          totalTimeSpent,
          byCategory,
          byDifficulty,
        };
      },

      getFilteredQuestions: () => {
        const state = get();
        const { filters, questions, progress } = state;

        return questions.filter((q) => {
          // Category filter
          if (
            filters.categories.length > 0 &&
            !filters.categories.includes(q.category)
          ) {
            return false;
          }

          // Difficulty filter
          if (
            filters.difficulties.length > 0 &&
            !filters.difficulties.includes(q.difficulty)
          ) {
            return false;
          }

          // Company filter
          if (
            filters.companies.length > 0 &&
            !filters.companies.some((c) => q.companies.includes(c))
          ) {
            return false;
          }

          // Status filter
          if (filters.statuses.length > 0) {
            const p = progress[q.id];
            if (!p || !filters.statuses.includes(p.status)) {
              return false;
            }
          }

          // Search filter
          if (filters.searchQuery) {
            const query = filters.searchQuery.toLowerCase();
            return (
              q.title.toLowerCase().includes(query) ||
              q.description.toLowerCase().includes(query) ||
              q.tags.some((t) => t.toLowerCase().includes(query))
            );
          }

          return true;
        });
      },

      getCompanyQuestions: (companyId) => {
        const state = get();
        return state.questions.filter((q) => q.companies.includes(companyId));
      },

      getRecommendedQuestions: (limit = 5) => {
        const state = get();
        const { questions, progress, studyPlan } = state;

        // Score questions based on company relevance and progress
        const scored = questions.map((q) => {
          let score = 0;
          const p = progress[q.id];

          // Prioritize questions for target companies
          const companyMatch = q.companies.filter((c) =>
            studyPlan.targetCompanies.includes(c)
          ).length;
          score += companyMatch * 10;

          // Prioritize must-know questions
          if (q.tags.includes("must-know")) {
            score += 15;
          }

          // Prioritize not-started and needs-review
          if (!p || p.status === "not-started") {
            score += 5;
          } else if (p.status === "needs-review") {
            score += 8;
          } else if (p.status === "completed") {
            score -= 20; // Deprioritize completed
          }

          // Balance difficulty
          if (q.difficulty === "medium") {
            score += 3;
          } else if (q.difficulty === "easy") {
            score += 1;
          }

          return { question: q, score };
        });

        return scored
          .sort((a, b) => b.score - a.score)
          .slice(0, limit)
          .map((s) => s.question);
      },
    }),
    {
      name: "study-buddy-storage",
      partialize: (state) => ({
        progress: state.progress,
        studyPlan: state.studyPlan,
        dailyStats: state.dailyStats,
      }),
    }
  )
);

// Utility function to get company by ID
export const getCompanyById = (id: string) =>
  companies.find((c) => c.id === id);

// Format time helper
export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs
    .toString()
    .padStart(2, "0")}`;
};

// Format duration for display
export const formatDuration = (seconds: number): string => {
  if (seconds < 60) return `${seconds}s`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  return `${hours}h ${mins}m`;
};
