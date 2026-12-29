import { stemmer } from '@zbsearch/stemmers/english';
import type { DefaultTokenizerConfig } from 'zbsearch';

/**
 * With a stemmer, "addresses" also finds "address". The same tokenizer has to be used
 * by the index (`app/api/search/route.ts`) and by the browser (`components/search.tsx`).
 * https://www.fumadocs.dev/docs/headless/search/orama#internationalization
 */
export const tokenizer: DefaultTokenizerConfig = {
  language: 'multilingual',
  stemming: true,
  stemmer,
};
