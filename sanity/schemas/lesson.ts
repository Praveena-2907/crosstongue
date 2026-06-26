import { defineField, defineType } from 'sanity';

export const lesson = defineType({
  fields: [
    defineField({
      name: 'module',
      title: 'Module',
      to: [{ type: 'module' }],
      type: 'reference',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'type',
      options: {
        list: [
          { title: 'Stroke Lesson', value: 'strokeLesson' },
          { title: 'Phonetic Lesson', value: 'phoneticLesson' },
          { title: 'Vocabulary Card', value: 'vocabCard' },
          { title: 'Micro Story', value: 'microStory' },
        ],
      },
      title: 'Type',
      type: 'string',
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
  name: 'lesson',
  preview: {
    select: {
      subtitle: 'module.title',
      title: 'type',
    },
  },
  title: 'Lesson',
  type: 'document',
});
