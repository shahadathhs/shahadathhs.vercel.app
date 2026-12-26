import type { ReactNode } from 'react';

/**
 * The one page layout: a line down the left with a drop of water on it, and
 * everything else hung from that line.
 */
export default function Page({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto max-w-6xl px-5 md:px-10">
      <div aria-hidden className="stream">
        <div className="stream-drop" />
      </div>
      <div className="pl-7 md:pl-16">{children}</div>
    </div>
  );
}
