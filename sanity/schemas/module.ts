import { defineField, defineType } from 'sanity';

export const moduleSchema = defineType({
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'language',
      title: 'Language',
      to: [{ type: 'language' }],
      type: 'reference',
      validation: (rule) => rule.required(),
    }),
    defineField({
      initialValue: 0,
      name: 'orderIndex',
      title: 'Order Index',
      type: 'number',
      validation: (rule) => rule.required().integer().min(0),
    }),
  ],
  name: 'module',
  preview: {
    select: {
      subtitle: 'language.name',
      title: 'title',
    },
  },
  title: 'Module',
  type: 'document',
});
