import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Primula Cloud';
export const appDescription =
  'My homelab, laid out like a technical drawing: what is in it, why, and where to read the details.';

/** public address of the site, used for absolute links in the metadata */
export const siteUrl = 'https://docs.primula.cloud';

export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

export const gitConfig = {
  user: 'compa85',
  repo: 'primula-cloud',
  branch: 'main',
  /** the content folder, from the root of the repo */
  contentDir: 'docs/content/docs',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
