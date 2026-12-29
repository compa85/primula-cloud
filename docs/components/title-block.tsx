import { Status, type StatusName } from './mdx/status';

export interface TitleBlockProps {
  sheet: string;
  revision: string;
  status: StatusName;
}

/** The strip of cells at the top of a page, like the title block of a technical drawing */
export function TitleBlock({ sheet, revision, status }: TitleBlockProps) {
  return (
    <dl className="pc-title-block">
      <div>
        <dt>Sheet</dt>
        <dd>{sheet}</dd>
      </div>
      <div>
        <dt>Revision</dt>
        <dd>{revision}</dd>
      </div>
      <div>
        <dt>Status</dt>
        <dd>
          <Status>{status}</Status>
        </dd>
      </div>
    </dl>
  );
}
