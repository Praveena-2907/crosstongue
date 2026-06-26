export type LessonType = 'stroke' | 'phonetic' | 'vocab' | 'story' | 'test';

export type LanguageCode =
  | 'tamil'
  | 'english'
  | 'hindi'
  | 'telugu'
  | 'japanese';

export type Lesson = {
  id: string;
  title: string;
  type: LessonType;
  moduleId: string;
  orderIndex: number;
};

export type Module = {
  id: string;
  title: string;
  languageCode: LanguageCode;
  orderIndex: number;
  lessons: Lesson[];
};

export type LearningModule = Omit<Module, 'lessons'> & {
  description: string;
};

export type LanguageSummary = {
  code: LanguageCode;
  name: string;
  iconLabel: string;
  available: boolean;
  progressPercent: number;
  totalModules: number;
};
