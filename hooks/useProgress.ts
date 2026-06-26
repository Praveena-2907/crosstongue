'use client';

import type {
  LanguageCode,
  LanguageSummary,
  LearningModule,
} from '@/types/module';
import { useProgressStore } from '@/store/progressStore';
import type { ModuleStatus } from '@/types/progress';

const baseModules: Record<LanguageCode, LearningModule[]> = {
  tamil: [
    {
      id: 'tamil-module-1',
      title: 'Greetings',
      description: 'Warm everyday intros to start your Tamil path.',
      languageCode: 'tamil',
      orderIndex: 1,
    },
    {
      id: 'tamil-module-2',
      title: 'Numbers',
      description: 'Counting patterns and everyday number phrases.',
      languageCode: 'tamil',
      orderIndex: 2,
    },
    {
      id: 'tamil-module-3',
      title: 'Fruits',
      description: 'Useful vocabulary for shopping and conversation.',
      languageCode: 'tamil',
      orderIndex: 3,
    },
    {
      id: 'tamil-module-4',
      title: 'Animals',
      description: 'Playful core words for common animals and sounds.',
      languageCode: 'tamil',
      orderIndex: 4,
    },
  ],
  english: [
    {
      id: 'english-module-1',
      title: 'Greetings',
      description: 'Friendly phrases for introductions and hello moments.',
      languageCode: 'english',
      orderIndex: 1,
    },
    {
      id: 'english-module-2',
      title: 'Numbers',
      description: 'Core number words and practical counting flow.',
      languageCode: 'english',
      orderIndex: 2,
    },
    {
      id: 'english-module-3',
      title: 'Fruits',
      description: 'Everyday food vocabulary through simple categories.',
      languageCode: 'english',
      orderIndex: 3,
    },
    {
      id: 'english-module-4',
      title: 'Animals',
      description: 'Foundational animal vocabulary for recognition and recall.',
      languageCode: 'english',
      orderIndex: 4,
    },
  ],
  hindi: [
    {
      id: 'hindi-module-1',
      title: 'Greetings',
      description: 'Preview placeholder for future Hindi content.',
      languageCode: 'hindi',
      orderIndex: 1,
    },
    {
      id: 'hindi-module-2',
      title: 'Numbers',
      description: 'Preview placeholder for future Hindi content.',
      languageCode: 'hindi',
      orderIndex: 2,
    },
    {
      id: 'hindi-module-3',
      title: 'Fruits',
      description: 'Preview placeholder for future Hindi content.',
      languageCode: 'hindi',
      orderIndex: 3,
    },
    {
      id: 'hindi-module-4',
      title: 'Animals',
      description: 'Preview placeholder for future Hindi content.',
      languageCode: 'hindi',
      orderIndex: 4,
    },
  ],
  telugu: [
    {
      id: 'telugu-module-1',
      title: 'Greetings',
      description: 'Preview placeholder for future Telugu content.',
      languageCode: 'telugu',
      orderIndex: 1,
    },
    {
      id: 'telugu-module-2',
      title: 'Numbers',
      description: 'Preview placeholder for future Telugu content.',
      languageCode: 'telugu',
      orderIndex: 2,
    },
    {
      id: 'telugu-module-3',
      title: 'Fruits',
      description: 'Preview placeholder for future Telugu content.',
      languageCode: 'telugu',
      orderIndex: 3,
    },
    {
      id: 'telugu-module-4',
      title: 'Animals',
      description: 'Preview placeholder for future Telugu content.',
      languageCode: 'telugu',
      orderIndex: 4,
    },
  ],
  japanese: [
    {
      id: 'japanese-module-1',
      title: 'Greetings',
      description: 'Preview placeholder for future Japanese content.',
      languageCode: 'japanese',
      orderIndex: 1,
    },
    {
      id: 'japanese-module-2',
      title: 'Numbers',
      description: 'Preview placeholder for future Japanese content.',
      languageCode: 'japanese',
      orderIndex: 2,
    },
    {
      id: 'japanese-module-3',
      title: 'Fruits',
      description: 'Preview placeholder for future Japanese content.',
      languageCode: 'japanese',
      orderIndex: 3,
    },
    {
      id: 'japanese-module-4',
      title: 'Animals',
      description: 'Preview placeholder for future Japanese content.',
      languageCode: 'japanese',
      orderIndex: 4,
    },
  ],
};

const languageCatalog: LanguageSummary[] = [
  {
    code: 'tamil',
    name: 'Tamil',
    iconLabel: 'TA',
    available: true,
    progressPercent: 45,
    totalModules: 4,
  },
  {
    code: 'english',
    name: 'English',
    iconLabel: 'EN',
    available: true,
    progressPercent: 25,
    totalModules: 4,
  },
  {
    code: 'hindi',
    name: 'Hindi',
    iconLabel: 'HI',
    available: false,
    progressPercent: 0,
    totalModules: 4,
  },
  {
    code: 'telugu',
    name: 'Telugu',
    iconLabel: 'TE',
    available: false,
    progressPercent: 0,
    totalModules: 4,
  },
  {
    code: 'japanese',
    name: 'Japanese',
    iconLabel: 'JA',
    available: false,
    progressPercent: 0,
    totalModules: 4,
  },
];

export function useProgress() {
  const store = useProgressStore();
  const selectedLanguage = store.selectedLanguage ?? 'tamil';
  const modules = baseModules[selectedLanguage];

  function getModuleStatus(moduleId: string): ModuleStatus {
    if (store.completedModules.includes(moduleId)) {
      return 'completed';
    }

    if (store.unlockedModules.includes(moduleId)) {
      return 'unlocked';
    }

    return 'locked';
  }

  function completeAndAdvance(moduleId: string) {
    const currentIndex = modules.findIndex((module) => module.id === moduleId);
    const nextModuleId =
      currentIndex >= 0 && currentIndex < modules.length - 1
        ? modules[currentIndex + 1].id
        : null;

    store.completeModule(moduleId, nextModuleId);
  }

  return {
    ...store,
    languageCatalog,
    modules,
    selectedLanguage,
    getModuleStatus,
    completeAndAdvance,
  };
}
