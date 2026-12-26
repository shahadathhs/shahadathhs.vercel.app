'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { legacyPath } from '@/lib/legacy-hash';

/** Sends old links such as /#projects to the page that replaced them. */
export default function LegacyHash() {
  const router = useRouter();
  useEffect(() => {
    const path = legacyPath(window.location.hash);
    // Replace, so Back does not return here and bounce forward again.
    if (path) router.replace(path);
  }, [router]);
  return null;
}
