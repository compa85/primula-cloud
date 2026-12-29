import Link from 'next/link';
import { appName, docsRoute } from '@/lib/shared';

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-3xl font-medium">{appName}</h1>
      <Link href={docsRoute} className="font-medium underline">
        Read the docs
      </Link>
    </div>
  );
}
