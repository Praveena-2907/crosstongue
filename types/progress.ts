import type { LanguageCode } from './module';

export type ModuleStatus = 'locked' | 'unlocked' | 'completed';

export type UserProgress = {
  userId: string;
  selectedLanguage?: LanguageCode;
  currentModuleId?: string;
  currentLessonId?: string;
  completedModules: string[];
  unlockedModules: string[];
  completedLessonIds: string[];
};
