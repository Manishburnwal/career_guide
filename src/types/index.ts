// User Goals & Profile
export interface UserProfile {
  id: string;
  targetRole: 'frontend' | 'backend' | 'fullstack' | 'data' | 'ai-ml';
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
  targetTimeline: 3 | 6 | 12; // months
  createdAt: string;
  updatedAt: string;
}

// DSA Problem Tracking
export type DSATopic = 
  | 'arrays'
  | 'strings'
  | 'linked-lists'
  | 'stacks'
  | 'queues'
  | 'trees'
  | 'graphs'
  | 'dynamic-programming'
  | 'recursion'
  | 'sorting'
  | 'searching'
  | 'hashing'
  | 'heap'
  | 'greedy'
  | 'backtracking'
  | 'bit-manipulation'
  | 'math'
  | 'two-pointers'
  | 'sliding-window'
  | 'other';

export type Difficulty = 'easy' | 'medium' | 'hard';
export type Platform = 'leetcode' | 'hackerrank' | 'codeforces' | 'codechef' | 'other';

export interface DSAProblem {
  id: string;
  name: string;
  topic: DSATopic;
  difficulty: Difficulty;
  platform: Platform;
  timeSpent: number; // minutes
  solved: boolean;
  notes?: string;
  date: string;
  createdAt: string;
}

// Daily Plan
export interface DailyTask {
  id: string;
  type: 'dsa' | 'development' | 'revision';
  title: string;
  description: string;
  completed: boolean;
  topic?: DSATopic;
  difficulty?: Difficulty;
  estimatedTime: number; // minutes
}

export interface DailyPlan {
  id: string;
  date: string;
  tasks: DailyTask[];
  completionRate: number;
  createdAt: string;
}

// Projects
export interface Project {
  id: string;
  name: string;
  description: string;
  objective: string;
  difficulty: Difficulty;
  skills: string[];
  resumeImpact: 'low' | 'medium' | 'high';
  status: 'suggested' | 'in-progress' | 'completed';
  progress: number; // 0-100
  githubUrl?: string;
  createdAt: string;
  updatedAt: string;
}

// Resume Analysis
export interface ResumeAnalysis {
  id: string;
  fileName: string;
  atsScore: number;
  keywordScore: number;
  sectionScores: {
    experience: number;
    projects: number;
    skills: number;
    education: number;
  };
  suggestions: string[];
  missingKeywords: string[];
  weakDescriptions: string[];
  analyzedAt: string;
}

// Skill Gap
export interface SkillGap {
  skill: string;
  currentLevel: number; // 0-100
  requiredLevel: number; // 0-100
  priority: 'low' | 'medium' | 'high';
  estimatedHours: number;
}

export interface SkillGapAnalysis {
  id: string;
  targetRole: string;
  jobDescription?: string;
  gaps: SkillGap[];
  overallReadiness: number;
  analyzedAt: string;
}

// Interview Readiness
export interface ReadinessScore {
  overall: number;
  dsaCoverage: number; // 30%
  projectQuality: number; // 25%
  resumeStrength: number; // 25%
  consistency: number; // 20%
  lastUpdated: string;
}

// Weakness Analysis
export interface WeaknessAnalysis {
  weakTopics: {
    topic: DSATopic;
    score: number; // 0-100, lower is weaker
    problemsSolved: number;
    avgTimeSpent: number;
    successRate: number;
  }[];
  avoidedTopics: DSATopic[];
  recommendations: string[];
  analyzedAt: string;
}

// Streak & Stats
export interface UserStats {
  totalProblemsSolved: number;
  currentStreak: number;
  longestStreak: number;
  dailyAverage: number;
  lastActiveDate: string;
  problemsByDifficulty: {
    easy: number;
    medium: number;
    hard: number;
  };
  problemsByTopic: Record<DSATopic, number>;
}

// App State
export interface AppState {
  profile: UserProfile | null;
  problems: DSAProblem[];
  dailyPlans: DailyPlan[];
  projects: Project[];
  resumeAnalyses: ResumeAnalysis[];
  skillGapAnalyses: SkillGapAnalysis[];
  readinessScore: ReadinessScore | null;
  weaknessAnalysis: WeaknessAnalysis | null;
  stats: UserStats;
  onboardingCompleted: boolean;
}
