import type { StructureResolver } from 'sanity/structure';

const contentTypes = [
  'language',
  'module',
  'lesson',
  'strokeLesson',
  'phoneticLesson',
  'vocabCard',
  'microStory',
  'testQuestion',
];

export const structure: StructureResolver = (S) =>
  S.list()
    .title('CrossTongue Content')
    .items(contentTypes.map((type) => S.documentTypeListItem(type)));
