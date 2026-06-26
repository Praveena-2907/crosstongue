import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { sanityDataset, sanityProjectId } from '@/lib/sanity/client';
import { schemaTypes } from './schemas';
import { structure } from './structure';

export default defineConfig({
  basePath: '/studio',
  dataset: sanityDataset,
  name: 'crosstongue',
  plugins: [structureTool({ structure })],
  projectId: sanityProjectId,
  schema: {
    types: schemaTypes,
  },
  title: 'CrossTongue CMS',
});
