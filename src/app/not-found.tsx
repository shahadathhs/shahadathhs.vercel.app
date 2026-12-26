import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="page pb-24">
      <PageHeader
        title="This page does not exist."
        intro="The link may be old, or the address may have a typo."
      />
      <div className="flex flex-wrap gap-3">
        <Button asChild size="lg">
          <Link href="/work">See my work</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/">Home page</Link>
        </Button>
      </div>
    </div>
  );
}
