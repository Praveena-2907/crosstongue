import { defineField, defineType } from 'sanity';

export const phoneticLesson = defineType({
  fields: [
    defineField({
      name: 'text',
      title: 'Text',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'ipa',
      title: 'IPA',
      type: 'string',
    }),
    defineField({
      name: 'audio',
      title: 'Audio',
      type: 'file',
    }),
  ],
  name: 'phoneticLesson',
  preview: {
    select: {
      subtitle: 'ipa',
      title: 'text',
    },
  },
  title: 'Phonetic Lesson',
  type: 'document',
});
