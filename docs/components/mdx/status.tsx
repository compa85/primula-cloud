export const statuses = ['production', 'testing', 'planned', 'offline'] as const;
export type StatusName = (typeof statuses)[number];

/** A status is always a small square plus the word, never just a color */
export function Status({ children }: { children: StatusName }) {
  return (
    <span className="pc-status" data-status={children}>
      {children}
    </span>
  );
}
