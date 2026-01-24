import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './sanity/schemas';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'aqkcfs7h';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

export default defineConfig({
  name: 'knowyourcandidate',
  title: 'Know Your Candidate',

  projectId,
  dataset,

  basePath: '/studio',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            // Candidates Section
            S.listItem()
              .title('Candidates')
              .child(
                S.documentTypeList('candidate')
                  .title('All Candidates')
              ),

            // Political Parties
            S.listItem()
              .title('Political Parties')
              .child(
                S.documentTypeList('party')
                  .title('All Parties')
              ),

            // Provinces
            S.listItem()
              .title('Provinces')
              .child(
                S.documentTypeList('province')
                  .title('All Provinces')
              ),

            S.divider(),

            // Blog Section
            S.listItem()
              .title('Blog')
              .child(
                S.list()
                  .title('Blog')
                  .items([
                    S.listItem()
                      .title('Posts')
                      .child(
                        S.documentTypeList('blogPost')
                          .title('All Posts')
                      ),
                    S.listItem()
                      .title('Authors')
                      .child(
                        S.documentTypeList('author')
                          .title('All Authors')
                      ),
                  ])
              ),
          ]),
    }),
    visionTool({ defaultApiVersion: '2024-01-01' }),
  ],

  schema: {
    types: schemaTypes,
  },
});
