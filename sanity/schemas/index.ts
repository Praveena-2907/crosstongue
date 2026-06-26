import { language } from './language';
import { lesson } from './lesson';
import { microStory } from './microStory';
import { moduleSchema } from './module';
import { phoneticLesson } from './phoneticLesson';
import { strokeLesson } from './strokeLesson';
import { testQuestion } from './testQuestion';
import { vocabCard } from './vocabCard';

export const schemaTypes = [
  language,
  moduleSchema,
  lesson,
  strokeLesson,
  phoneticLesson,
  vocabCard,
  microStory,
  testQuestion,
];
