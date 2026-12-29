import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import { baseOptions } from '@/lib/layout.shared';
import { source } from '@/lib/source';
import { SidebarSeparator } from './layout.client';

export default function Layout({ children }: LayoutProps<'/docs'>) {
  const { nav, ...base } = baseOptions();

  return (
    <DocsLayout
      {...base}
      nav={{ ...nav, mode: 'top' }}
      tree={source.getPageTree()}
      sidebar={{ collapsible: false, components: { Separator: SidebarSeparator } }}
    >
      {children}
    </DocsLayout>
  );
}
