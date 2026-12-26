'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Chapter from '@/components/story/Chapter';
import Page from '@/components/story/Page';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Page>
      <Chapter as="h1" scene command="echo $?" title="This page crashed.">
        <p className="text">
          Try it again. If it keeps failing, start from home.
        </p>
        <div className="flex items-center gap-6">
          <button type="button" onClick={reset} className="button">
            Try again
          </button>
          <Link href="/" className="link">
            Go home
          </Link>
        </div>
      </Chapter>
    </Page>
  );
}
