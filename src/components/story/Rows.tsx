'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import CoverTransition from '@/components/motion/CoverTransition';
import { useFollowDrop } from '@/components/story/follow-drop';
import { cn } from '@/lib/utils';

export type Row = {
  id: string;
  href: string;
  title: string;
  text: string;
  meta?: ReactNode;
  image?: string;
};

/**
 * The one list, for projects and for articles. On a wide screen a single
 * picture follows the row the drop is passing, or the one you point at; on a
 * phone each row has its own.
 */
export default function Rows({
  items,
  as: Heading = 'h3',
  intro,
}: {
  items: Row[];
  as?: 'h2' | 'h3';
  /** The chapter that opens the list, so the picture starts beside it. */
  intro?: ReactNode;
}) {
  const { list, active, setActive } = useFollowDrop<HTMLUListElement>();
  const shown = Math.max(0, active);

  return (
    <div className="grid gap-x-14 pb-16 md:grid-cols-2 md:pb-24">
      <div className="min-w-0">
        {intro}
        <ul ref={list} className="lines">
          {items.map(({ id, href, title, text, meta, image }, i) => {
            const away = href.startsWith('http');
            return (
              <li
                key={id}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  'relative flex flex-col gap-2 transition-opacity duration-300',
                  shown !== i && 'md:opacity-65',
                )}
              >
                {image && (
                  <Image
                    src={image}
                    alt=""
                    width={800}
                    height={500}
                    sizes="100vw"
                    className="shot mb-3 md:hidden"
                  />
                )}
                <Heading className="text-xl font-bold text-white md:text-2xl">
                  <Link
                    href={href}
                    target={away ? '_blank' : undefined}
                    rel={away ? 'noopener noreferrer' : undefined}
                    className="outline-none after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-white"
                  >
                    {title}
                  </Link>
                </Heading>
                <p className="text-white/85">{text}</p>
                {meta && <div className="text-sm text-white/80">{meta}</div>}
              </li>
            );
          })}
        </ul>
      </div>
      <div aria-hidden className="hidden md:block">
        <div className="sticky top-[28vh] grid">
          {items.map(
            ({ id, image }, i) =>
              image && (
                <div
                  key={id}
                  className={cn(
                    'col-start-1 row-start-1 transition-opacity duration-500',
                    shown === i ? 'opacity-100' : 'opacity-0',
                  )}
                >
                  <CoverTransition slug={id}>
                    <Image
                      src={image}
                      alt=""
                      width={1200}
                      height={750}
                      sizes="520px"
                      className="shot"
                    />
                  </CoverTransition>
                </div>
              ),
          )}
        </div>
      </div>
    </div>
  );
}
