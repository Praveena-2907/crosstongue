import { defineField, defineType } from 'sanity';

export const strokeLesson = defineType({
  fields: [
    defineField({
      name: 'character',
      title: 'Character',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'strokeSteps',
      of: [{ type: 'string' }],
      title: 'Stroke Steps',
      type: 'array',
      validation: (rule) => rule.required().min(1),
    }),
  ],
  name: 'strokeLesson',
  preview: {
    select: {
      title: 'character',
    },
  },
  title: 'Stroke Lesson',
  type: 'document',
});
