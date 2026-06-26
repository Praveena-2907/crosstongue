export type LessonType = 'stroke' | 'phonetic' | 'vocabulary';

export type StrokeStep = {
  description: string;
  imageUrl?: string;
};

export type StrokeLessonData = {
  id: string;
  character: string;
  title: string;
  steps: StrokeStep[];
};

export type PhoneticLessonData = {
  id: string;
  character?: string;
  word: string;
  ipa: string;
  audioUrl: string;
  narrationUrl?: string;
};

export type VocabularyLessonData = {
  id: string;
  word: string;
  pronunciation: string;
  audioUrl?: string;
  imageUrl?: string;
  story?: MicroStoryData;
};

export type MicroStoryData = {
  id: string;
  title: string;
  text: string;
  narrationUrl: string;
  characterName?: string;
};

export type LessonContent = StrokeLessonData | PhoneticLessonData | VocabularyLessonData;

export type Lesson = {
  id: string;
  moduleId: string;
  title: string;
  description?: string;
  type: LessonType;
  orderIndex: number;
  content: LessonContent;
};

// Mock lesson data
const mockStrokeLesson: StrokeLessonData = {
  id: 'stroke-1',
  character: 'அ',
  title: 'Tamil Letter அ',
  steps: [
    {
      description: 'Start with a curved line at the top',
      imageUrl: '/lesson-steps/tamil-a-step1.png',
    },
    {
      description: 'Add a vertical line on the left',
      imageUrl: '/lesson-steps/tamil-a-step2.png',
    },
    {
      description: 'Complete with a small curve at the bottom',
      imageUrl: '/lesson-steps/tamil-a-step3.png',
    },
  ],
};

const mockPhoneticLesson: PhoneticLessonData = {
  id: 'phonetic-1',
  word: 'Water',
  character: 'W',
  ipa: '/wɔːtər/',
  audioUrl: 'https://example.com/audio/water.mp3',
  narrationUrl: 'https://example.com/audio/water-narration.mp3',
};

const mockStory: MicroStoryData = {
  id: 'story-watermelon',
  title: 'Watermelon Story',
  text: 'Melons are large sweet fruits that grow on vines. This variety contains a lot of water, which makes it refreshing on hot summer days. The word watermelon comes from its high water content!',
  narrationUrl: 'https://example.com/audio/watermelon-story.mp3',
  characterName: 'Luna',
};

const mockVocabLesson: VocabularyLessonData = {
  id: 'vocab-watermelon',
  word: 'Watermelon',
  pronunciation: 'wɔːtərmelon',
  audioUrl: 'https://example.com/audio/watermelon-pronunciation.mp3',
  imageUrl: '/images/watermelon.jpg',
  story: mockStory,
};

export const mockLessons: Record<string, Lesson[]> = {
  'tamil-module-1': [
    {
      id: 'tamil-module-1-lesson-1',
      moduleId: 'tamil-module-1',
      title: 'Learning the Letter அ',
      description: 'Master the first Tamil letter through stroke-by-stroke guidance',
      type: 'stroke',
      orderIndex: 1,
      content: mockStrokeLesson,
    },
    {
      id: 'tamil-module-1-lesson-2',
      moduleId: 'tamil-module-1',
      title: 'Pronunciation Guide',
      description: 'Learn how to pronounce Tamil characters correctly',
      type: 'phonetic',
      orderIndex: 2,
      content: {
        ...mockPhoneticLesson,
        word: 'அ (First Letter)',
      },
    },
    {
      id: 'tamil-module-1-lesson-3',
      moduleId: 'tamil-module-1',
      title: 'Greetings Vocabulary',
      description: 'Learn essential greeting words',
      type: 'vocabulary',
      orderIndex: 3,
      content: {
        id: 'vocab-vanakkam',
        word: 'Vanakkam',
        pronunciation: 'vəˈnɑːkəm',
        audioUrl: 'https://example.com/audio/vanakkam.mp3',
        imageUrl: '/images/greeting.jpg',
        story: {
          id: 'story-greeting',
          title: 'Greeting Culture',
          text: 'In Tamil culture, greeting someone with respect is important. Vanakkam means hello and is a warm way to greet friends and family. The word conveys respect and courtesy.',
          narrationUrl: 'https://example.com/audio/greeting-story.mp3',
        },
      },
    },
  ],
  'tamil-module-2': [
    {
      id: 'tamil-module-2-lesson-1',
      moduleId: 'tamil-module-2',
      title: 'Learning Numbers',
      description: 'Master counting in Tamil',
      type: 'stroke',
      orderIndex: 1,
      content: {
        id: 'stroke-numbers',
        character: '௧',
        title: 'Tamil Number One',
        steps: [
          { description: 'Draw a curved vertical line' },
          { description: 'Add a small hook at the top' },
          { description: 'Complete with a small tail at the bottom' },
        ],
      },
    },
    {
      id: 'tamil-module-2-lesson-2',
      moduleId: 'tamil-module-2',
      title: 'Number Pronunciation',
      description: 'Learn how to pronounce Tamil numbers',
      type: 'phonetic',
      orderIndex: 2,
      content: {
        id: 'phonetic-number-one',
        word: 'One',
        character: '௧',
        ipa: '/ʊnə/',
        audioUrl: 'https://example.com/audio/one.mp3',
        narrationUrl: 'https://example.com/audio/one-narration.mp3',
      },
    },
  ],
  'english-module-1': [
    {
      id: 'english-module-1-lesson-1',
      moduleId: 'english-module-1',
      title: 'Letter A',
      description: 'Learn the first letter of the English alphabet',
      type: 'stroke',
      orderIndex: 1,
      content: {
        id: 'stroke-a',
        character: 'A',
        title: 'Capital Letter A',
        steps: [
          { description: 'Draw a diagonal line from top-left to bottom-middle' },
          { description: 'Draw another diagonal line from top-right to bottom-middle' },
          { description: 'Draw a horizontal line across the middle' },
        ],
      },
    },
    {
      id: 'english-module-1-lesson-2',
      moduleId: 'english-module-1',
      title: 'Apple Vocabulary',
      description: 'Learn the word apple with context',
      type: 'vocabulary',
      orderIndex: 2,
      content: {
        id: 'vocab-apple',
        word: 'Apple',
        pronunciation: 'ˈæpəl',
        audioUrl: 'https://example.com/audio/apple.mp3',
        imageUrl: '/images/apple.jpg',
        story: {
          id: 'story-apple',
          title: 'The Apple Story',
          text: 'An apple is a sweet fruit that grows on trees. Apples come in many colors - red, green, and yellow. They are nutritious and make a great snack!',
          narrationUrl: 'https://example.com/audio/apple-story.mp3',
        },
      },
    },
  ],
};
