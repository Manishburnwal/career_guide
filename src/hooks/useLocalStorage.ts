import { useState, useEffect, useCallback } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void] {
  // Get initial value from localStorage or use provided initial value
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Update localStorage whenever the value changes
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    setStoredValue((prev) => {
      const newValue = value instanceof Function ? value(prev) : value;
      return newValue;
    });
  }, []);

  return [storedValue, setValue];
}

// Storage keys
export const STORAGE_KEYS = {
  PROFILE: 'career-hub-profile',
  PROBLEMS: 'career-hub-problems',
  DAILY_PLANS: 'career-hub-daily-plans',
  PROJECTS: 'career-hub-projects',
  RESUME_ANALYSES: 'career-hub-resume-analyses',
  SKILL_GAP_ANALYSES: 'career-hub-skill-gap-analyses',
  READINESS_SCORE: 'career-hub-readiness-score',
  WEAKNESS_ANALYSIS: 'career-hub-weakness-analysis',
  STATS: 'career-hub-stats',
  ONBOARDING_COMPLETED: 'career-hub-onboarding-completed',
} as const;
