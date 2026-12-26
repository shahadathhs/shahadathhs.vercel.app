import Image from 'next/image';
import Link from 'next/link';
import CoverTransition from '@/components/motion/CoverTransition';
import RiseHeading from '@/components/motion/RiseHeading';
import TiltImage from '@/components/motion/TiltImage';
import { Button } from '@/components/ui/button';
import type { Project } from '@/constant/projects';

/** The lead project: one large screenshot with its story underneath. */
export default function FeaturedProject({
  project,
  priority = false,
}: {
  project: Project;
  /** Set when the screenshot is at the top of its page. */
  priority?: boolean;
}) {
  const { slug, name, summary, intro, status, links, cover } = project;
  return (
    <article>
      <TiltImage>
        <CoverTransition slug={slug}>
          <Image
            src={cover.src}
            alt={cover.alt}
            width={cover.width}
            height={cover.height}
            sizes="(min-width: 1216px) 1152px, 100vw"
            priority={priority}
            className="aspect-[16/10] w-full rounded-lg border object-cover sm:aspect-[2/1]"
          />
        </CoverTransition>
      </TiltImage>
      <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-12">
        <div>
          <RiseHeading text={name} className="text-4xl sm:text-5xl" />
          <p className="mt-4 text-xl leading-snug text-pretty">{summary}</p>
        </div>
        <div>
          <p className="leading-relaxed text-pretty text-muted-foreground">
            {intro}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {status}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href={`/work/${slug}`}>Read the case study</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={links[0].href} target="_blank" rel="noreferrer">
                {links[0].label}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
