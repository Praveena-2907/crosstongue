import { groq } from 'next-sanity';

export const sanityQueries = {
  activeLanguages: groq`
    *[_type == "language" && isActive == true] | order(name asc) {
      _id,
      name,
      code,
      isActive
    }
  `,
  modulesByLanguage: groq`
    *[_type == "module" && language._ref == $languageId] | order(orderIndex asc) {
      _id,
      title,
      orderIndex,
      language->{name, code}
    }
  `,
  lessonsByModule: groq`
    *[_type == "lesson" && module._ref == $moduleId] | order(orderIndex asc) {
      _id,
      type,
      orderIndex,
      module->{title}
    }
  `,
  testQuestionsByModule: groq`
    *[_type == "testQuestion" && module._ref == $moduleId] {
      _id,
      question,
      options,
      correctAnswer
    }
  `,
} as const;
