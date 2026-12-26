import Image from 'next/image';
import Link from 'next/link';
import CoverTransition from '@/components/motion/CoverTransition';
import TiltImage from '@/components/motion/TiltImage';
import type { Project } from '@/constant/projects';

const MAX_STACK = 5;

/** A project in a grid. The whole card is one link, named by its heading. */
export default function ProjectCard({ project }: { project: Project }) {
  const { slug, name, kind, summary, stack, cover } = project;
  return (
    <article className="group relative">
      <TiltImage>
        <CoverTransition slug={slug}>
          <div className="overflow-hidden rounded-lg border transition-colors group-hover:border-input">
            <Image
              src={cover.src}
              alt=""
              width={cover.width}
              height={cover.height}
              sizes="(min-width: 760px) 580px, 100vw"
              className="drift aspect-[16/10] w-full object-cover object-top"
            />
          </div>
        </CoverTransition>
      </TiltImage>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="text-2xl">
          <Link
            href={`/work/${slug}`}
            className="decoration-primary decoration-2 underline-offset-4 outline-none group-hover:underline after:absolute after:-inset-2 after:rounded-xl focus-visible:after:outline-2 focus-visible:after:outline-ring"
          >
            {name}
          </Link>
        </h3>
        <p className="shrink-0 text-sm text-muted-foreground">{kind}</p>
      </div>
      <p className="mt-2 max-w-[52ch] leading-relaxed text-muted-foreground">
        {summary}
      </p>
      <p className="mt-3 font-mono text-[13px] text-muted-foreground">
        {stack.slice(0, MAX_STACK).join(', ')}
      </p>
    </article>
  );
}
