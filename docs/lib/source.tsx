import { llms, loader } from 'fumadocs-core/source';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { defineDocs } from 'fumadocs-mdx/macro';
import { z } from 'zod';
import { getMDXComponents } from '@/components/mdx';
import { statuses } from '@/components/mdx/status';
import { docsRoute } from './shared';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema.extend({
      // both required here, while Fumadocs makes them optional
      title: z.string(),
      description: z.string(),
      // the fields of the title block
      sheet: z.string().regex(/^\d{2}(\.\d+)? · .+/, 'Write a number and a name, for example "01.2 · Example"'),
      revision: z.string().regex(/^\d{4}-\d{2}$/, 'Write year and month, for example "2026-12"'),
      status: z.enum(statuses),
    }),
  },
  meta: {
    schema: metaSchema,
  },
});

// Loader API: https://www.fumadocs.dev/docs/headless/source-api
export const source = loader(docs.toFumadocsSource(), {
  baseUrl: docsRoute,
  plugins: ({ typedPlugin }) => [
    // the sheet number in the frontmatter becomes the icon of the navigation item
    typedPlugin({
      transformPageTree: {
        file(node, file) {
          const entry = file ? this.storage.read(file) : undefined;
          if (entry?.format === 'page') {
            node.icon = <span className="pc-nav-num">{entry.data.sheet.split(' · ')[0]}</span>;
          }
          return node;
        },
      },
    }),
  ],
});

export const docsLlms = llms(source, {
  renderPage: async ({ slugs }) => {
    // with the components, so that the drawings can describe themselves:
    // https://www.fumadocs.dev/docs/headless/mdx/remark-llms#jsx-elements
    const page = source.getPage(slugs, { props: { components: getMDXComponents() } })!;
    return `# ${page.data.title} (${page.url})

${await page.data.getText('processed')}`;
  },
  // points to the files under `/llms.mdx`
  renderUrl: (item) => (/^\/.*\.(md|txt)$/.test(item.url) ? `/llms.mdx${item.url}` : item.url),
});
