import { DSATopic, Difficulty, Platform } from '@/types';

export const DSA_TOPICS: { value: DSATopic; label: string }[] = [
  { value: 'arrays', label: 'Arrays' },
  { value: 'strings', label: 'Strings' },
  { value: 'linked-lists', label: 'Linked Lists' },
  { value: 'stacks', label: 'Stacks' },
  { value: 'queues', label: 'Queues' },
  { value: 'trees', label: 'Trees' },
  { value: 'graphs', label: 'Graphs' },
  { value: 'dynamic-programming', label: 'Dynamic Programming' },
  { value: 'recursion', label: 'Recursion' },
  { value: 'sorting', label: 'Sorting' },
  { value: 'searching', label: 'Searching' },
  { value: 'hashing', label: 'Hashing' },
  { value: 'heap', label: 'Heap' },
  { value: 'greedy', label: 'Greedy' },
  { value: 'backtracking', label: 'Backtracking' },
  { value: 'bit-manipulation', label: 'Bit Manipulation' },
  { value: 'math', label: 'Math' },
  { value: 'two-pointers', label: 'Two Pointers' },
  { value: 'sliding-window', label: 'Sliding Window' },
  { value: 'other', label: 'Other' },
];

export const DIFFICULTIES: { value: Difficulty; label: string; color: string }[] = [
  { value: 'easy', label: 'Easy', color: 'hsl(var(--success))' },
  { value: 'medium', label: 'Medium', color: 'hsl(var(--warning))' },
  { value: 'hard', label: 'Hard', color: 'hsl(var(--destructive))' },
];

export const PLATFORMS: { value: Platform; label: string }[] = [
  { value: 'leetcode', label: 'LeetCode' },
  { value: 'hackerrank', label: 'HackerRank' },
  { value: 'codeforces', label: 'Codeforces' },
  { value: 'codechef', label: 'CodeChef' },
  { value: 'other', label: 'Other' },
];

export const TARGET_ROLES = [
  { value: 'frontend', label: 'Frontend Developer' },
  { value: 'backend', label: 'Backend Developer' },
  { value: 'fullstack', label: 'Full Stack Developer' },
  { value: 'data', label: 'Data Engineer/Scientist' },
  { value: 'ai-ml', label: 'AI/ML Engineer' },
] as const;

export const SKILL_LEVELS = [
  { value: 'beginner', label: 'Beginner', description: 'Just starting out with programming' },
  { value: 'intermediate', label: 'Intermediate', description: 'Familiar with basics, building projects' },
  { value: 'advanced', label: 'Advanced', description: 'Strong fundamentals, interview-ready' },
] as const;

export const TIMELINES = [
  { value: 3, label: '3 Months', description: 'Intensive preparation' },
  { value: 6, label: '6 Months', description: 'Balanced learning pace' },
  { value: 12, label: '12 Months', description: 'Comprehensive preparation' },
] as const;

export const READINESS_WEIGHTS = {
  dsaCoverage: 0.30,
  projectQuality: 0.25,
  resumeStrength: 0.25,
  consistency: 0.20,
} as const;
