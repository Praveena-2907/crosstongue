'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { PointsState } from '@/types/points';

export const usePointsStore = create<PointsState>()(
  persist(
    (set, get) => ({
      totalPoints: 0,
      pointsByModule: {},
      addModulePoints: (moduleId, points) =>
        set((state) => {
          const prev = state.pointsByModule[moduleId] || { modulePoints: 0, testPoints: 0, bonusPoints: 0 };
          const updated = { ...prev, modulePoints: prev.modulePoints + points };
          const pointsByModule = { ...state.pointsByModule, [moduleId]: updated };
          const totalPoints = Object.values(pointsByModule).reduce((s, p) => s + p.modulePoints + p.testPoints + p.bonusPoints, 0);
          return { pointsByModule, totalPoints };
        }),
      addTestPoints: (moduleId, points, bonus = 0) =>
        set((state) => {
          const prev = state.pointsByModule[moduleId] || { modulePoints: 0, testPoints: 0, bonusPoints: 0 };
          const updated = { ...prev, testPoints: prev.testPoints + points, bonusPoints: prev.bonusPoints + bonus };
          const pointsByModule = { ...state.pointsByModule, [moduleId]: updated };
          const totalPoints = Object.values(pointsByModule).reduce((s, p) => s + p.modulePoints + p.testPoints + p.bonusPoints, 0);
          return { pointsByModule, totalPoints };
        }),
      resetPoints: () => set({ totalPoints: 0, pointsByModule: {} }),
    }),
    {
      name: 'crosstongue-points',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ totalPoints: state.totalPoints, pointsByModule: state.pointsByModule }),
    },
  ),
);
