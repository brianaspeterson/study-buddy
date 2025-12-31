// Core data types for the Study Buddy application

export type Category = 'javascript' | 'react' | 'system-design' | 'dsa';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type QuestionStatus = 'not-started' | 'in-progress' | 'completed' | 'needs-review';

export interface Question {
  id: string;
  title: string;
  description: string;
  category: Category;
  difficulty: Difficulty;
  estimatedTime: number; // minutes
  sources: string[];
  sourceUrls?: Record<string, string>; // e.g., { "LeetCode": "https://leetcode.com/problems/...", "GreatFrontEnd": "https://..." }
  companies: string[];
  tags: string[];
  starterCode?: string;
  testCases?: TestCase[];
  hints?: string[];
}

export interface TestCase {
  input: string;
  expectedOutput: string;
  description?: string;
}

export interface Solution {
  id: string;
  questionId: string;
  approach: string;
  code: string;
  language: 'javascript' | 'typescript';
  explanation: string;
}

export interface Progress {
  questionId: string;
  status: QuestionStatus;
  attempts: number;
  lastAttempt: Date | null;
  timeSpent: number; // seconds
  notes: string;
  userCode?: string;
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  color: string;
  interviewFormat: string;
  focusAreas: string[];
  questionWeights: Record<Category, number>;
}

export interface StudyPlan {
  targetCompanies: string[];
  targetDate: Date;
  dailyGoal: number;
  currentStreak: number;
  lastStudyDate: Date | null;
}

export interface DailyStats {
  date: string;
  questionsCompleted: number;
  timeSpent: number;
  categories: Record<Category, number>;
}

export interface FilterOptions {
  categories: Category[];
  difficulties: Difficulty[];
  companies: string[];
  statuses: QuestionStatus[];
  searchQuery: string;
}

