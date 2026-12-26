'use client';

import type { CSSProperties } from 'react';
import Link from 'next/link';
import Command from '@/components/story/Command';
import { useFollowDrop } from '@/components/story/follow-drop';
import TracePlate from './TracePlate';
import type { Project } from '@/constant/projects';
import { TRACE } from '@/constant/trace';
import { cn } from '@/lib/utils';

const MIDDLE = (TRACE.length - 1) / 2;

/** Layers above the one being read lift, the rest drop, so it can be seen. */
const height = (i: number, active: number) =>
  MIDDLE - i + (active > 0 ? (i < active ? 1 : -1) : 0);

/**
 * The turning point of the story: a product Sajib built and runs alone, layer
 * by layer. It works like the project list. The rows scroll past the drop, and
 * the stack beside them opens and slides out the layer you are reading.
 */
export default function TraceScene({ project }: { project: Project }) {
  const { list, active, setActive } = useFollowDrop<HTMLOListElement>();

  return (
    <section data-place="falls" data-open className="trace">
      <div className="flex flex-col gap-5">
        <Command>traceroute khelarjhuli.com</Command>
        <h2 className="title">On my own, I build the whole thing.</h2>
        <p className="text">
          Khelar Jhuli is six puzzle games in one shared world. I took it from
          an idea to a live product: the design, every layer, and the server.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
          <a
            href={project.links[0].href}
            target="_blank"
            rel="noopener noreferrer"
            className="button"
          >
            Play it
          </a>
          <Link href={`/work/${project.slug}`} className="link">
            How I built it
          </Link>
        </div>
      </div>

      <div aria-hidden className="trace-side">
        <div data-apart={active >= 0 || undefined} className="trace-box">
          <div className="trace-iso">
            {TRACE.map(({ name, tile, ink }, i) => (
              <div
                key={name}
                data-on={active === i || undefined}
                className="trace-plate"
                style={
                  {
                    '--z': height(i, active),
                    '--tile': tile,
                    '--ink': ink,
                  } as CSSProperties
                }
              >
                <TracePlate name={name} cover={project.cover.src} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <ol ref={list} className="lines trace-rows">
        {TRACE.map(({ name, detail }, i) => (
          <li
            key={name}
            onMouseEnter={() => setActive(i)}
            className={cn(
              'flex flex-col gap-2 transition-opacity duration-300',
              active >= 0 && active !== i && 'opacity-65',
              i < active && 'max-md:opacity-0',
            )}
          >
            <h3 className="text-xl font-bold text-white md:text-2xl">{name}</h3>
            <p className="text-white/85">{detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
