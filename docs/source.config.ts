import { rehypeCodeDefaultOptions, remarkMdxMermaid } from 'fumadocs-core/mdx-plugins';
import { defineConfig } from 'fumadocs-mdx/config';
import { codeNight, codePaper } from './lib/mdx/code-themes';
import { remarkFigure } from './lib/mdx/remark-figure';

// Global options of Fumadocs MDX: https://www.fumadocs.dev/docs/mdx/global
export default defineConfig({
  mdxOptions: {
    // before the default plugins: they need the markdown as written
    remarkPlugins: (v) => [remarkFigure, remarkMdxMermaid, ...v],
    remarkStructureOptions: {
      // the search indexes captions, not the names of the drawing components
      filterElement: (node) =>
        /^[A-Z]/.test(node.name ?? '') && !['IsoScene', 'FlowDiagram', 'Mermaid'].includes(node.name ?? ''),
    },
    rehypeCodeOptions: {
      icon: false,
      themes: { light: codePaper, dark: codeNight },
      transformers: [
        // this option replaces the default transformers, so they have to be repeated
        ...(rehypeCodeDefaultOptions.transformers ?? []),
        {
          name: 'primula:lang',
          pre(node) {
            node.properties['data-lang'] = this.options.lang;
          },
        },
      ],
    },
  },
});
