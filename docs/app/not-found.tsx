import Link from 'next/link';
import { docsRoute } from '@/lib/shared';

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="pc-title">Sheet not found</h1>
      <p className="text-fd-muted-foreground">
        The page you are looking for is not here: it may have been moved or renamed.
      </p>
      <Link href={docsRoute} className="text-fd-primary underline underline-offset-4">
        Go to the overview
      </Link>
    </main>
  );
}
