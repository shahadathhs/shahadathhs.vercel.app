'use client';

import { useEffect } from 'react';
import PageHeader from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/button';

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
    <div className="page pb-24">
      <PageHeader
        title="This page failed to load."
        intro="Try again. If it keeps failing, the rest of the site should still work."
      />
      <div className="flex flex-wrap gap-3">
        <Button size="lg" onClick={reset}>
          Try again
        </Button>
        {/* A full page load, so a broken client state is thrown away. */}
        <Button asChild size="lg" variant="outline">
          <a href="/work">See my work</a>
        </Button>
      </div>
    </div>
  );
}
