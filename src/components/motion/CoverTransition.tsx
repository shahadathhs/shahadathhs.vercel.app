/// <reference types="react/canary" />
import { ViewTransition, type ReactNode } from 'react';

/**
 * Pairs a project's picture on one page with its picture on the next, so the
 * browser grows one into the other. Browsers without view transitions just
 * open the page.
 */
export default function CoverTransition({
  slug,
  children,
}: {
  slug: string;
  children: ReactNode;
}) {
  return (
    <ViewTransition name={`cover-${slug}`} share="auto" default="none">
      {children}
    </ViewTransition>
  );
}
