import type { ReactNode } from 'react';
import Link from 'next/link';
import Chapter from '@/components/story/Chapter';

/** The end of a page is the way into the next one. */
export default function Onward({
  href,
  title,
  label,
  aside,
}: {
  href: string;
  title: string;
  label: string;
  /** A taste of the next page. */
  aside?: ReactNode;
}) {
  return (
    <Chapter command={`cd ~${href}`} title={title} aside={aside}>
      <p>
        <Link href={href} className="link">
          {label}
        </Link>
      </p>
    </Chapter>
  );
}
