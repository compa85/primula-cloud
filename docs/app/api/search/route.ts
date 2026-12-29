import { createFromSource } from 'fumadocs-core/search/server';
import { tokenizer } from '@/lib/search-tokenizer';
import { source } from '@/lib/source';

export const revalidate = false;

export const { staticGET: GET } = createFromSource(source, { tokenizer });
