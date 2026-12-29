'use client';
import type { Separator } from 'fumadocs-core/page-tree';
import * as Base from 'fumadocs-ui/components/sidebar/base';

// https://www.fumadocs.dev/docs/ui/layouts/docs#sidebar-components
export function SidebarSeparator({ item }: { item: Separator }) {
  return (
    <Base.SidebarSeparator className="pc-nav-group">
      {item.icon}
      {item.name}
    </Base.SidebarSeparator>
  );
}
