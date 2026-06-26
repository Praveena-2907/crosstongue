import { defineField, defineType } from 'sanity';

export const testQuestion = defineType({
  fields: [
    defineField({
      name: 'module',
      title: 'Module',
      to: [{ type: 'module' }],
      type: 'reference',
    }),
    defineField({
      name: 'question',
      title: 'Question',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'options',
      of: [{ type: 'string' }],
      title: 'Options',
      type: 'array',
      validation: (rule) => rule.required().min(2),
    }),
    defineField({
      name: 'correctAnswer',
      title: 'Correct Answer',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
  ],
  name: 'testQuestion',
  preview: {
    select: {
      subtitle: 'correctAnswer',
      title: 'question',
    },
  },
  title: 'Test Question',
  type: 'document',
});
