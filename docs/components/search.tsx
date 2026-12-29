'use client';
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogListItem,
  SearchDialogOverlay,
} from 'fumadocs-ui/components/dialog/search';
import type { SharedProps } from 'fumadocs-ui/contexts/search';
import { useStaticSearch } from 'fumadocs-core/search/client';
import { useMemo } from 'react';
import { create } from 'zbsearch';
import { tokenizer } from '@/lib/search-tokenizer';

const initDB = () => create({ schema: { _: 'string' }, components: { tokenizer } });

export default function DefaultSearchDialog(props: SharedProps) {
  const search = useStaticSearch({ initDB });
  const { data } = search;
  // Only pages and sections are listed. The text is still searched: a word that is
  // only in a paragraph or in a table finds its page.
  const items = useMemo(
    () => data?.items.filter((item) => item.type === 'page' || item.type === 'heading') ?? null,
    [data],
  );

  return (
    <SearchDialog {...search} {...props}>
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList
          items={items}
          Item={(props) => <SearchDialogListItem {...props} className="cursor-pointer" />}
        />
      </SearchDialogContent>
    </SearchDialog>
  );
}
