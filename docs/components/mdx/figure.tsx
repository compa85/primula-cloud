import { type ReactNode, useId } from 'react';

export interface FigureProps {
  caption: ReactNode;
  /** `blueprint`: blue field and white lines, the same in both themes */
  plate?: 'blueprint';
  children: ReactNode;
}

/** A drawing plate: grid, registration marks at the corners, numbered caption */
export function Figure({ caption, plate, children }: FigureProps) {
  const captionId = useId();

  return (
    <figure className="pc-figure not-prose" data-plate={plate}>
      {/* on narrow screens the drawing scrolls instead of shrinking */}
      <div className="pc-figure__stage" role="group" aria-labelledby={captionId} tabIndex={0}>
        {children}
      </div>
      <figcaption id={captionId}>{caption}</figcaption>
    </figure>
  );
}
