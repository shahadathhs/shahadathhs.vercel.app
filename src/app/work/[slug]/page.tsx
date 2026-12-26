import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/layout/PageHeader';
import CoverTransition from '@/components/motion/CoverTransition';
import RiseHeading from '@/components/motion/RiseHeading';
import { Button } from '@/components/ui/button';
import ProjectFacts from '@/components/work/ProjectFacts';
import {
  getProject,
  nextProject,
  projects,
  type Shot,
} from '@/constant/projects';
import { pageMetadata } from '@/lib/metadata';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata({
    title: project.name,
    description: project.summary,
    path: `/work/${project.slug}`,
    image: project.cover.src,
  });
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-6 py-12 md:grid-cols-[1fr_2fr] md:gap-12">
      <RiseHeading text={title} className="text-2xl sm:text-3xl" />
      <div className="max-w-[65ch] text-lg leading-relaxed">{children}</div>
    </section>
  );
}

const isPhone = (shot: Shot) => shot.height > shot.width;

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const { name, summary, intro, links, repo, cover, shots } = project;
  const actions = repo
    ? [...links, { label: 'Source code', href: repo }]
    : links;
  const wideShots = shots.filter((s) => !isPhone(s));
  const phoneShots = shots.filter(isPhone);
  const next = nextProject(project.slug);

  return (
    <article className="page pb-20">
      <PageHeader title={name} intro={summary} />
      <div className="-mt-4 mb-12 flex flex-wrap gap-3">
        {actions.map(({ label, href }, i) => (
          <Button
            key={href}
            asChild
            size="lg"
            variant={i === 0 ? 'default' : 'outline'}
          >
            <a href={href} target="_blank" rel="noreferrer">
              {label}
            </a>
          </Button>
        ))}
      </div>
      <CoverTransition slug={project.slug}>
        <Image
          src={cover.src}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          sizes="(min-width: 1216px) 1152px, 100vw"
          priority
          className="mb-14 w-full rounded-lg border"
        />
      </CoverTransition>
      <ProjectFacts project={project} />

      <div className="divide-y">
        <Section title="Overview">
          <p>{intro}</p>
        </Section>
        {project.problem && (
          <Section title="The problem">
            <p>{project.problem}</p>
          </Section>
        )}
        <Section title="What I built">
          <ul className="list-disc space-y-3 pl-5 marker:text-primary">
            {project.built.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>
        {project.decisions && (
          <Section title="Engineering decisions">
            <div className="space-y-8">
              {project.decisions.map(({ title, body }) => (
                <div key={title}>
                  <h3 className="text-xl">{title}</h3>
                  <p className="mt-2 text-muted-foreground">{body}</p>
                </div>
              ))}
            </div>
          </Section>
        )}
        {project.runs && (
          <Section title="How it runs">
            <p>{project.runs}</p>
          </Section>
        )}
      </div>

      {shots.length > 0 && (
        <section aria-label="Screenshots" className="space-y-10 pt-4">
          {wideShots.map((shot) => (
            <figure key={shot.src}>
              <Image
                {...shot}
                alt={shot.alt}
                sizes="(min-width: 1216px) 1152px, 100vw"
                className="w-full rounded-lg border"
              />
              <figcaption className="mt-3 text-muted-foreground">
                {shot.alt}
              </figcaption>
            </figure>
          ))}
          {phoneShots.length > 0 && (
            <div className="flex flex-wrap gap-8">
              {phoneShots.map((shot) => (
                <figure key={shot.src} className="w-[min(19rem,100%)]">
                  <Image
                    {...shot}
                    alt={shot.alt}
                    sizes="304px"
                    className="w-full rounded-2xl border"
                  />
                  <figcaption className="mt-3 text-muted-foreground">
                    {shot.alt}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>
      )}

      <nav aria-label="Next project" className="mt-20 border-t pt-10">
        <Link href={`/work/${next.slug}`} className="group block">
          <span className="text-muted-foreground">Next project</span>
          <span className="mt-1 block text-4xl font-semibold tracking-tight decoration-primary decoration-2 underline-offset-8 group-hover:underline sm:text-5xl">
            {next.name}
          </span>
        </Link>
      </nav>
    </article>
  );
}
