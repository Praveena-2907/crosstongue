import { defineField, defineType } from 'sanity';

export const microStory = defineType({
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'content',
      rows: 6,
      title: 'Content',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'narrationAudio',
      title: 'Narration Audio',
      type: 'file',
    }),
  ],
  name: 'microStory',
  preview: {
    select: {
      subtitle: 'content',
      title: 'title',
    },
  },
  title: 'Micro Story',
  type: 'document',
});
