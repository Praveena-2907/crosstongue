import { defineField, defineType } from 'sanity';

export const vocabCard = defineType({
  fields: [
    defineField({
      name: 'word',
      title: 'Word',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
    }),
    defineField({
      name: 'audio',
      title: 'Audio',
      type: 'file',
    }),
    defineField({
      name: 'story',
      rows: 4,
      title: 'Story',
      type: 'text',
    }),
  ],
  name: 'vocabCard',
  preview: {
    select: {
      media: 'image',
      subtitle: 'story',
      title: 'word',
    },
  },
  title: 'Vocabulary Card',
  type: 'document',
});
