import React, { createContext, useContext, ReactNode, useMemo, useCallback } from 'react';
import { useLocalStorage, STORAGE_KEYS } from '@/hooks/useLocalStorage';
import {
  UserProfile,
  DSAProblem,
  DailyPlan,
  Project,
  ResumeAnalysis,
  SkillGapAnalysis,
  ReadinessScore,
  WeaknessAnalysis,
  UserStats,
  DSATopic,
} from '@/types';

interface AppContextType {
  // Profile
  profile: UserProfile | null;
  setProfile: (profile: UserProfile | null) => void;
  
  // Problems
  problems: DSAProblem[];
  addProblem: (problem: DSAProblem) => void;
  updateProblem: (id: string, updates: Partial<DSAProblem>) => void;
  deleteProblem: (id: string) => void;
  
  // Daily Plans
  dailyPlans: DailyPlan[];
  setDailyPlans: (plans: DailyPlan[]) => void;
  
  // Projects
  projects: Project[];
  setProjects: (projects: Project[]) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  
  // Resume Analyses
  resumeAnalyses: ResumeAnalysis[];
  addResumeAnalysis: (analysis: ResumeAnalysis) => void;
  
  // Skill Gap
  skillGapAnalyses: SkillGapAnalysis[];
  setSkillGapAnalyses: (analyses: SkillGapAnalysis[]) => void;
  
  // Readiness & Weakness
  readinessScore: ReadinessScore | null;
  setReadinessScore: (score: ReadinessScore | null) => void;
  weaknessAnalysis: WeaknessAnalysis | null;
  setWeaknessAnalysis: (analysis: WeaknessAnalysis | null) => void;
  
  // Stats
  stats: UserStats;
  
  // Onboarding
  onboardingCompleted: boolean;
  setOnboardingCompleted: (completed: boolean) => void;
  
  // Utilities
  exportData: () => string;
  importData: (data: string) => boolean;
  clearAllData: () => void;
}

const defaultStats: UserStats = {
  totalProblemsSolved: 0,
  currentStreak: 0,
  longestStreak: 0,
  dailyAverage: 0,
  lastActiveDate: '',
  problemsByDifficulty: { easy: 0, medium: 0, hard: 0 },
  problemsByTopic: {} as Record<DSATopic, number>,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useLocalStorage<UserProfile | null>(STORAGE_KEYS.PROFILE, null);
  const [problems, setProblems] = useLocalStorage<DSAProblem[]>(STORAGE_KEYS.PROBLEMS, []);
  const [dailyPlans, setDailyPlans] = useLocalStorage<DailyPlan[]>(STORAGE_KEYS.DAILY_PLANS, []);
  const [projects, setProjects] = useLocalStorage<Project[]>(STORAGE_KEYS.PROJECTS, []);
  const [resumeAnalyses, setResumeAnalyses] = useLocalStorage<ResumeAnalysis[]>(STORAGE_KEYS.RESUME_ANALYSES, []);
  const [skillGapAnalyses, setSkillGapAnalyses] = useLocalStorage<SkillGapAnalysis[]>(STORAGE_KEYS.SKILL_GAP_ANALYSES, []);
  const [readinessScore, setReadinessScore] = useLocalStorage<ReadinessScore | null>(STORAGE_KEYS.READINESS_SCORE, null);
  const [weaknessAnalysis, setWeaknessAnalysis] = useLocalStorage<WeaknessAnalysis | null>(STORAGE_KEYS.WEAKNESS_ANALYSIS, null);
  const [onboardingCompleted, setOnboardingCompleted] = useLocalStorage<boolean>(STORAGE_KEYS.ONBOARDING_COMPLETED, false);

  // Calculate stats from problems
  const stats = useMemo<UserStats>(() => {
    if (problems.length === 0) return defaultStats;

    const solvedProblems = problems.filter(p => p.solved);
    const problemsByDifficulty = {
      easy: solvedProblems.filter(p => p.difficulty === 'easy').length,
      medium: solvedProblems.filter(p => p.difficulty === 'medium').length,
      hard: solvedProblems.filter(p => p.difficulty === 'hard').length,
    };

    const problemsByTopic = solvedProblems.reduce((acc, p) => {
      acc[p.topic] = (acc[p.topic] || 0) + 1;
      return acc;
    }, {} as Record<DSATopic, number>);

    // Calculate streak
    const dates = [...new Set(solvedProblems.map(p => p.date))].sort().reverse();
    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;
    const today = new Date().toISOString().split('T')[0];

    for (let i = 0; i < dates.length; i++) {
      const date = dates[i];
      const expectedDate = new Date();
      expectedDate.setDate(expectedDate.getDate() - i);
      const expected = expectedDate.toISOString().split('T')[0];

      if (date === expected || (i === 0 && date === today)) {
        tempStreak++;
        if (i === 0 || currentStreak > 0) currentStreak = tempStreak;
      } else {
        longestStreak = Math.max(longestStreak, tempStreak);
        tempStreak = 0;
        if (i === 0) currentStreak = 0;
      }
    }
    longestStreak = Math.max(longestStreak, tempStreak);

    // Calculate daily average (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const recentProblems = solvedProblems.filter(p => new Date(p.date) >= thirtyDaysAgo);
    const dailyAverage = recentProblems.length / 30;

    return {
      totalProblemsSolved: solvedProblems.length,
      currentStreak,
      longestStreak,
      dailyAverage: Math.round(dailyAverage * 10) / 10,
      lastActiveDate: dates[0] || '',
      problemsByDifficulty,
      problemsByTopic,
    };
  }, [problems]);

  const addProblem = useCallback((problem: DSAProblem) => {
    setProblems(prev => [...prev, problem]);
  }, [setProblems]);

  const updateProblem = useCallback((id: string, updates: Partial<DSAProblem>) => {
    setProblems(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  }, [setProblems]);

  const deleteProblem = useCallback((id: string) => {
    setProblems(prev => prev.filter(p => p.id !== id));
  }, [setProblems]);

  const updateProject = useCallback((id: string, updates: Partial<Project>) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  }, [setProjects]);

  const addResumeAnalysis = useCallback((analysis: ResumeAnalysis) => {
    setResumeAnalyses(prev => [...prev, analysis]);
  }, [setResumeAnalyses]);

  const exportData = useCallback(() => {
    const data = {
      profile,
      problems,
      dailyPlans,
      projects,
      resumeAnalyses,
      skillGapAnalyses,
      readinessScore,
      weaknessAnalysis,
      onboardingCompleted,
      exportedAt: new Date().toISOString(),
    };
    return JSON.stringify(data, null, 2);
  }, [profile, problems, dailyPlans, projects, resumeAnalyses, skillGapAnalyses, readinessScore, weaknessAnalysis, onboardingCompleted]);

  const importData = useCallback((jsonData: string): boolean => {
    try {
      const data = JSON.parse(jsonData);
      if (data.profile) setProfile(data.profile);
      if (data.problems) setProblems(data.problems);
      if (data.dailyPlans) setDailyPlans(data.dailyPlans);
      if (data.projects) setProjects(data.projects);
      if (data.resumeAnalyses) setResumeAnalyses(data.resumeAnalyses);
      if (data.skillGapAnalyses) setSkillGapAnalyses(data.skillGapAnalyses);
      if (data.readinessScore) setReadinessScore(data.readinessScore);
      if (data.weaknessAnalysis) setWeaknessAnalysis(data.weaknessAnalysis);
      if (typeof data.onboardingCompleted === 'boolean') setOnboardingCompleted(data.onboardingCompleted);
      return true;
    } catch {
      return false;
    }
  }, [setProfile, setProblems, setDailyPlans, setProjects, setResumeAnalyses, setSkillGapAnalyses, setReadinessScore, setWeaknessAnalysis, setOnboardingCompleted]);

  const clearAllData = useCallback(() => {
    setProfile(null);
    setProblems([]);
    setDailyPlans([]);
    setProjects([]);
    setResumeAnalyses([]);
    setSkillGapAnalyses([]);
    setReadinessScore(null);
    setWeaknessAnalysis(null);
    setOnboardingCompleted(false);
  }, [setProfile, setProblems, setDailyPlans, setProjects, setResumeAnalyses, setSkillGapAnalyses, setReadinessScore, setWeaknessAnalysis, setOnboardingCompleted]);

  const value: AppContextType = {
    profile,
    setProfile,
    problems,
    addProblem,
    updateProblem,
    deleteProblem,
    dailyPlans,
    setDailyPlans,
    projects,
    setProjects,
    updateProject,
    resumeAnalyses,
    addResumeAnalysis,
    skillGapAnalyses,
    setSkillGapAnalyses,
    readinessScore,
    setReadinessScore,
    weaknessAnalysis,
    setWeaknessAnalysis,
    stats,
    onboardingCompleted,
    setOnboardingCompleted,
    exportData,
    importData,
    clearAllData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
