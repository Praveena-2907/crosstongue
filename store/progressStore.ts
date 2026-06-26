'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { LanguageCode } from '@/types/module';

type ProgressState = {
  selectedLanguage: LanguageCode | null;
  currentModuleId: string | null;
  currentLessonId: string | null;
  completedModules: string[];
  unlockedModules: string[];
  completedLessonIds: string[];
  completedTests: string[];
  testScores: Record<string, number>;
  setLanguage: (language: LanguageCode) => void;
  completeModule: (moduleId: string, nextModuleId?: string | null) => void;
  unlockModule: (moduleId: string) => void;
  setCurrentModule: (moduleId: string | null) => void;
  setCurrentModuleId: (moduleId: string | null) => void;
  setCurrentLessonId: (lessonId: string | null) => void;
  setCompletedLessonIds: (lessonIds: string[]) => void;
  recordTestResult: (moduleId: string, scorePercent: number) => void;
};

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      selectedLanguage: 'tamil',
      currentModuleId: 'tamil-module-1',
      currentLessonId: null,
      completedModules: [],
      unlockedModules: ['tamil-module-1'],
      completedLessonIds: [],
      completedTests: [],
      testScores: {},
      setLanguage: (selectedLanguage) =>
        set({
          selectedLanguage,
          currentModuleId: `${selectedLanguage}-module-1`,
          completedModules: [],
          unlockedModules: [`${selectedLanguage}-module-1`],
          completedLessonIds: [],
        }),
      completeModule: (moduleId, nextModuleId) =>
        set((state) => {
          const completedModules = state.completedModules.includes(moduleId)
            ? state.completedModules
            : [...state.completedModules, moduleId];

          const unlockedModules =
            nextModuleId && !state.unlockedModules.includes(nextModuleId)
              ? [...state.unlockedModules, nextModuleId]
              : state.unlockedModules;

          return {
            completedModules,
            unlockedModules,
            currentModuleId: nextModuleId ?? state.currentModuleId,
          };
        }),
      unlockModule: (moduleId) =>
        set((state) => ({
          unlockedModules: state.unlockedModules.includes(moduleId)
            ? state.unlockedModules
            : [...state.unlockedModules, moduleId],
        })),
      setCurrentModule: (currentModuleId) => set({ currentModuleId }),
      setCurrentModuleId: (currentModuleId) => set({ currentModuleId }),
      setCurrentLessonId: (currentLessonId) => set({ currentLessonId }),
      setCompletedLessonIds: (completedLessonIds) => set({ completedLessonIds }),
      recordTestResult: (moduleId: string, scorePercent: number) =>
        set((state) => ({
          completedTests: state.completedTests.includes(moduleId)
            ? state.completedTests
            : [...state.completedTests, moduleId],
          testScores: { ...state.testScores, [moduleId]: scorePercent },
        })),
    }),
    {
      name: 'crosstongue-progress',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        selectedLanguage: state.selectedLanguage,
        currentModuleId: state.currentModuleId,
        completedModules: state.completedModules,
        unlockedModules: state.unlockedModules,
        completedTests: state.completedTests,
        testScores: state.testScores,
      }),
    },
  ),
);
