import { asMarkdown } from 'fumadocs-core/server';
import { type SceneName, scenes } from '@/lib/drawings/scenes';

/** Isometric drawing that follows the theme. The scenes live in `lib/drawings/scenes.ts` */
export function IsoScene({ name }: { name: SceneName }) {
  const scene = scenes[name]({ idPrefix: name });

  // the pages for LLMs get the description: https://www.fumadocs.dev/docs/headless/utils/markdown#asmarkdown
  if (asMarkdown()) return <p>Drawing: {scene.title}</p>;

  // SVG written by our own generator at build time
  return <div dangerouslySetInnerHTML={{ __html: scene.svg() }} />;
}
