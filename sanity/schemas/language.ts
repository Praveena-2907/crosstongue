import { defineField, defineType } from 'sanity';

export const language = defineType({
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'code',
      title: 'Code',
      type: 'string',
      validation: (rule) => rule.required().min(2).max(8),
    }),
    defineField({
      initialValue: true,
      name: 'isActive',
      title: 'Active',
      type: 'boolean',
    }),
  ],
  name: 'language',
  preview: {
    select: {
      subtitle: 'code',
      title: 'name',
    },
  },
  title: 'Language',
  type: 'document',
});
