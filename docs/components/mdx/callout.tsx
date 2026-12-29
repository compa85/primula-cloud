import type { ReactNode } from 'react';

const labels = {
  note: 'Note',
  important: 'Important',
  warning: 'Warning',
  danger: 'Danger',
  todo: 'To do',
};

export interface CalloutProps {
  type?: keyof typeof labels;
  children: ReactNode;
}

export function Callout({ type = 'note', children }: CalloutProps) {
  // markdown is not type-checked, so an unknown type has to stop the build
  if (!(type in labels))
    throw new Error(`Callout: "${type}" does not exist. Use one of: ${Object.keys(labels).join(', ')}`);

  return (
    <aside className="pc-callout" data-kind={type}>
      <p className="pc-callout__label">{labels[type]}</p>
      {children}
    </aside>
  );
}
