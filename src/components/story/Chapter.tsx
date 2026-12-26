import type { ReactNode } from 'react';
import Command from '@/components/story/Command';
import type { Place } from '@/constant/places';
import { cn } from '@/lib/utils';

type Props = {
  command: string;
  title: string;
  as?: 'h1' | 'h2';
  /** Moves the scenery here while this chapter is read. */
  place?: Place;
  /** A moment of the story: one screen, with the scenery wide open. */
  scene?: boolean;
  /** Shown to the right on a wide screen. */
  aside?: ReactNode;
  /** The long part: below the sentence, or beside it on a wide screen. */
  detail?: ReactNode;
  id?: string;
  children?: ReactNode;
};

/** Command, sentence, detail. Every part of every page is one of these. */
export default function Chapter({
  command,
  title,
  as: Heading = 'h2',
  place,
  scene = false,
  aside,
  detail,
  id,
  children,
}: Props) {
  return (
    <section
      id={id}
      data-place={place}
      data-open={scene || undefined}
      className={cn(
        'grid gap-x-14',
        detail
          ? 'items-start gap-y-3 lg:grid-cols-2'
          : 'items-center gap-y-10 md:grid-cols-2',
        scene ? 'min-h-[88svh] py-20' : 'py-16 md:py-24',
      )}
    >
      <div
        className={cn(
          'flex min-w-0 flex-col gap-5',
          detail && 'lg:sticky lg:top-28',
          !aside && !detail && 'md:col-span-2',
        )}
      >
        <Command>{command}</Command>
        <Heading className="title">{title}</Heading>
        {children}
      </div>
      {aside}
      {detail && <div className="min-w-0 lg:pt-6">{detail}</div>}
    </section>
  );
}
