// Study Plan Templates based on target companies and timeline
// Each plan is optimized for the most common frontend interview patterns

import { Category } from "../types";

export interface StudyWeek {
  week: number;
  theme: string;
  focus: string;
  dailyGoal: number;
  questions: string[]; // Question IDs
  tips: string[];
}

export interface StudyPlanTemplate {
  id: string;
  name: string;
  duration: string;
  description: string;
  targetCompanies: string[];
  categoryWeights: Record<Category, number>;
  weeks: StudyWeek[];
}

// 8-Week Intensive Plan for OpenAI, Anthropic, Databricks
export const intensivePlan: StudyPlanTemplate = {
  id: "intensive-8-week",
  name: "8-Week Intensive",
  duration: "8 weeks",
  description:
    "Comprehensive preparation for top AI/tech companies focusing on JavaScript mastery, React patterns, and system design.",
  targetCompanies: ["openai", "anthropic", "databricks"],
  categoryWeights: {
    javascript: 0.35,
    react: 0.25,
    "system-design": 0.25,
    dsa: 0.15,
  },
  weeks: [
    {
      week: 1,
      theme: "JavaScript Foundations",
      focus: "Core JS utilities that appear in every interview",
      dailyGoal: 2,
      questions: [
        "js-debounce",
        "js-throttle",
        "js-promise-all",
        "js-deep-clone",
        "js-flatten-array",
        "js-event-emitter",
        "js-bind",
      ],
      tips: [
        "Master closure patterns - they're the foundation of debounce/throttle",
        "Practice explaining your code out loud as you write",
        "Focus on edge cases: empty inputs, single elements, circular refs",
        "OpenAI loves asking about streaming data patterns",
      ],
    },
    {
      week: 2,
      theme: "Async Patterns & Promises",
      focus: "Async programming is crucial for AI companies handling streaming responses",
      dailyGoal: 2,
      questions: [
        "js-promise-all",
        "js-lru-cache",
        "gfe-js-23", // Promise.race
        "gfe-js-24", // Promise.any
        "gfe-js-25", // Promise.allSettled
        "gfe-js-30", // Async utilities
      ],
      tips: [
        "Anthropic's CodeSignal uses progressive complexity - start simple, add features",
        "Understand Promise internals, not just usage",
        "Practice implementing Promise methods from scratch",
        "Know the difference between microtasks and macrotasks",
      ],
    },
    {
      week: 3,
      theme: "React Component Patterns",
      focus: "Building accessible, reusable components",
      dailyGoal: 2,
      questions: [
        "react-accordion",
        "react-tabs",
        "react-modal",
        "react-star-rating",
        "react-use-debounce",
        "react-infinite-scroll",
      ],
      tips: [
        "Always think about keyboard navigation and ARIA",
        "Compound component pattern is commonly asked",
        "Practice implementing focus traps for modals",
        "Know when to use controlled vs uncontrolled components",
      ],
    },
    {
      week: 4,
      theme: "Complex React & State Management",
      focus: "Real-world component challenges",
      dailyGoal: 2,
      questions: [
        "react-autocomplete",
        "gfe-react-1", // Counter
        "gfe-react-3", // Data Table
        "gfe-react-5", // Form Validation
        "fl-openai-3", // Debounce
        "fl-openai-4", // Event Emitter
      ],
      tips: [
        "Autocomplete is the #1 most common React question",
        "Practice debouncing API calls, not just input values",
        "Learn to handle race conditions in async updates",
        "Databricks focuses on Figma-to-implementation skills",
      ],
    },
    {
      week: 5,
      theme: "DSA for Frontend",
      focus: "Tree traversal and common algorithm patterns",
      dailyGoal: 2,
      questions: [
        "dsa-two-sum",
        "dsa-valid-parentheses",
        "dsa-max-subarray",
        "dsa-merge-intervals",
        "dsa-binary-tree-level-order",
        "dsa-dom-traversal",
      ],
      tips: [
        "Figma loves tree/graph traversal - DOM is a tree!",
        "Two Sum pattern (hash map) solves many problems",
        "Practice BFS for level-order problems",
        "DFS for path-finding and recursive structures",
      ],
    },
    {
      week: 6,
      theme: "System Design Fundamentals",
      focus: "Frontend architecture and design patterns",
      dailyGoal: 1,
      questions: [
        "sd-news-feed",
        "sd-autocomplete",
        "sd-chat-app",
        "gfe-sd-1", // Design System
      ],
      tips: [
        "Start with requirements clarification - ask questions!",
        "Draw component hierarchies and data flow",
        "Discuss trade-offs: performance vs simplicity",
        "OpenAI values streaming UI patterns for ChatGPT-like interfaces",
      ],
    },
    {
      week: 7,
      theme: "Company-Specific Prep",
      focus: "Questions frequently asked at target companies",
      dailyGoal: 3,
      questions: [
        // OpenAI focused
        "fl-openai-chatgpt-animation",
        "fl-openai-ordered-async",
        "fl-openai-banking-class",
        // Anthropic focused  
        "fl-anthropic-in-memory-cache",
        "fl-anthropic-in-memory-kv-store",
        // Databricks focused
        "fl-databricks-spotify-playlist",
        "fl-databricks-typeahead-autocomplete",
      ],
      tips: [
        "OpenAI: Practice building streaming text animations",
        "Anthropic: Focus on modular, extensible code design",
        "Databricks: Be ready for system design in collaboration tools",
        "Review each company's interview format and focus areas",
      ],
    },
    {
      week: 8,
      theme: "Mock Interviews & Review",
      focus: "Practice under time pressure and review weak areas",
      dailyGoal: 2,
      questions: [
        // Review must-knows
        "js-debounce",
        "js-promise-all",
        "react-autocomplete",
        "dsa-dom-traversal",
        "sd-autocomplete",
        // Plus any marked as "needs-review"
      ],
      tips: [
        "Do timed practice: 45 min for coding, 45 min for system design",
        "Practice talking through your approach before coding",
        "Record yourself and review for communication gaps",
        "Focus on questions you marked as 'needs review'",
      ],
    },
  ],
};

// 4-Week Sprint Plan
export const sprintPlan: StudyPlanTemplate = {
  id: "sprint-4-week",
  name: "4-Week Sprint",
  duration: "4 weeks",
  description:
    "Accelerated prep covering the highest-impact topics when time is limited.",
  targetCompanies: ["openai", "anthropic", "databricks"],
  categoryWeights: {
    javascript: 0.4,
    react: 0.3,
    "system-design": 0.2,
    dsa: 0.1,
  },
  weeks: [
    {
      week: 1,
      theme: "JavaScript Must-Knows",
      focus: "The 7 questions that appear everywhere",
      dailyGoal: 3,
      questions: [
        "js-debounce",
        "js-throttle",
        "js-promise-all",
        "js-deep-clone",
        "js-event-emitter",
        "js-bind",
        "js-flatten-array",
      ],
      tips: [
        "These 7 questions cover 80% of JS fundamentals interviews",
        "Practice implementing each at least twice from scratch",
        "Focus on clean code and edge case handling",
      ],
    },
    {
      week: 2,
      theme: "React Essentials",
      focus: "Most commonly asked React components",
      dailyGoal: 3,
      questions: [
        "react-autocomplete",
        "react-modal",
        "react-tabs",
        "react-infinite-scroll",
        "react-use-debounce",
        "react-accordion",
      ],
      tips: [
        "Autocomplete is the most important - practice it multiple ways",
        "Know compound component and render props patterns",
        "Always discuss accessibility considerations",
      ],
    },
    {
      week: 3,
      theme: "DSA + System Design",
      focus: "Frontend-relevant algorithms and architecture",
      dailyGoal: 2,
      questions: [
        "dsa-two-sum",
        "dsa-dom-traversal",
        "dsa-binary-tree-level-order",
        "sd-autocomplete",
        "sd-chat-app",
        "js-lru-cache",
      ],
      tips: [
        "Focus on tree traversal - it's the most frontend-relevant DSA",
        "For system design, practice the RADIO framework",
        "LRU Cache is both DSA and practical knowledge",
      ],
    },
    {
      week: 4,
      theme: "Company-Specific & Review",
      focus: "Target company questions and weak area review",
      dailyGoal: 3,
      questions: [
        "fl-openai-chatgpt-animation",
        "fl-anthropic-in-memory-cache",
        "fl-databricks-typeahead-autocomplete",
        // Review weak areas
        "js-debounce",
        "react-autocomplete",
      ],
      tips: [
        "Do at least 2 full mock interviews this week",
        "Review every question marked 'needs review'",
        "Practice explaining your thought process clearly",
      ],
    },
  ],
};

// Daily Practice Plan (for maintenance)
export const dailyMaintenancePlan: StudyPlanTemplate = {
  id: "daily-maintenance",
  name: "Daily Maintenance",
  duration: "Ongoing",
  description:
    "Maintain your skills with 1-2 questions per day while actively interviewing.",
  targetCompanies: ["openai", "anthropic", "databricks", "airbnb", "figma"],
  categoryWeights: {
    javascript: 0.3,
    react: 0.3,
    "system-design": 0.2,
    dsa: 0.2,
  },
  weeks: [
    {
      week: 1,
      theme: "Rolling Practice",
      focus: "Mix of categories based on upcoming interviews",
      dailyGoal: 2,
      questions: [
        // Rotate through must-knows
        "js-debounce",
        "js-promise-all",
        "react-autocomplete",
        "dsa-dom-traversal",
        "sd-autocomplete",
      ],
      tips: [
        "Prioritize questions relevant to your next interview",
        "Revisit 'needs review' questions regularly",
        "Time yourself to simulate interview pressure",
        "Practice explaining solutions without coding first",
      ],
    },
  ],
};

export const studyPlans: StudyPlanTemplate[] = [
  intensivePlan,
  sprintPlan,
  dailyMaintenancePlan,
];

// Helper to get recommended questions for today based on plan
export function getTodayQuestions(
  planId: string,
  currentWeek: number,
  dayOfWeek: number
): string[] {
  const plan = studyPlans.find((p) => p.id === planId);
  if (!plan) return [];

  const week = plan.weeks[Math.min(currentWeek - 1, plan.weeks.length - 1)];
  if (!week) return [];

  // Distribute questions across the week
  const questionsPerDay = Math.ceil(week.questions.length / 5); // 5 study days
  const startIndex = (dayOfWeek - 1) * questionsPerDay;
  const endIndex = Math.min(startIndex + questionsPerDay, week.questions.length);

  return week.questions.slice(startIndex, endIndex);
}

// Get study plan summary
export function getPlanSummary(planId: string) {
  const plan = studyPlans.find((p) => p.id === planId);
  if (!plan) return null;

  const totalQuestions = plan.weeks.reduce(
    (sum, week) => sum + week.questions.length,
    0
  );

  return {
    id: plan.id,
    name: plan.name,
    duration: plan.duration,
    description: plan.description,
    totalQuestions,
    totalWeeks: plan.weeks.length,
    avgDailyGoal: Math.round(
      plan.weeks.reduce((sum, week) => sum + week.dailyGoal, 0) /
        plan.weeks.length
    ),
  };
}

