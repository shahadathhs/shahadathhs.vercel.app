import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/layout/JsonLd';
import CoverTransition from '@/components/motion/CoverTransition';
import Chapter from '@/components/story/Chapter';
import Facts from '@/components/story/Facts';
import LiveStatus from '@/components/story/LiveStatus';
import Page from '@/components/story/Page';
import {
  getProject,
  nextProject,
  projects,
  type Shot,
} from '@/constant/projects';
import { SITE_NAME } from '@/constant/site';
import { pageMetadata } from '@/lib/metadata';
import { projectData } from '@/lib/structured-data';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.name}: ${project.kind}`,
    description: `${project.summary} Designed and built by ${SITE_NAME}.`,
    path: `/work/${project.slug}`,
    image: project.cover.src,
  });
}

const isPhone = (shot: Shot) => shot.height > shot.width;

function Figure({ shot, className }: { shot: Shot; className?: string }) {
  return (
    <figure className={className}>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={isPhone(shot) ? '290px' : '(min-width: 1024px) 940px, 100vw'}
        className="w-full rounded-md"
      />
      <figcaption className="mt-3 text-sm text-white/80">{shot.alt}</figcaption>
    </figure>
  );
}

/** Wide pictures in pairs, an odd one first and full width, then phones. */
function Gallery({ shots }: { shots: Shot[] }) {
  const wide = shots.filter((shot) => !isPhone(shot));
  const phones = shots.filter(isPhone);
  const cells = wide.length + (phones.length ? 1 : 0);

  // Only phones: always one row. On a phone it is swiped sideways.
  if (!wide.length) {
    return (
      <div
        role="group"
        aria-label="Screenshots"
        tabIndex={0}
        className="-mr-5 flex snap-x items-start gap-5 overflow-x-auto pt-3 pr-5 pb-2 md:mr-0 md:gap-8 md:overflow-visible md:pr-0 lg:gap-14"
      >
        {phones.map((shot) => (
          <Figure
            key={shot.src}
            shot={shot}
            className="w-[72%] shrink-0 snap-start md:w-auto md:flex-1"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid items-start gap-x-14 gap-y-10 pt-3 lg:grid-cols-2">
      {wide.map((shot, i) => (
        <Figure
          key={shot.src}
          shot={shot}
          className={cells % 2 && i === 0 ? 'lg:col-span-2' : undefined}
        />
      ))}
      {phones.length > 0 && (
        <div className="grid max-w-lg grid-cols-2 gap-5 md:gap-8">
          {phones.map((shot) => (
            <Figure key={shot.src} shot={shot} />
          ))}
        </div>
      )}
    </div>
  );
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const { slug, name, intro, links, repo, cover, shots } = project;
  const next = nextProject(slug);

  return (
    <Page>
      <JsonLd data={projectData(project)} />
      <Chapter
        as="h1"
        command={`cd ~/deployed/${slug}`}
        title={name}
        aside={
          <CoverTransition slug={slug}>
            <Image
              src={cover.src}
              alt={cover.alt}
              width={cover.width}
              height={cover.height}
              sizes="(min-width: 768px) 520px, 100vw"
              priority
              className="shot"
            />
          </CoverTransition>
        }
      >
        <p className="text">{intro}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
          {links.map(({ label, href }, i) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={i === 0 ? 'button' : 'link'}
            >
              {label}
            </a>
          ))}
          {repo && (
            <a
              href={repo}
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              Source code
            </a>
          )}
        </div>
      </Chapter>

      {project.problem && (
        <Chapter
          command="cat PROBLEM.md"
          title="Why I made it"
          detail={<p className="text">{project.problem}</p>}
        />
      )}

      <Chapter
        command="git log --oneline"
        title="What I built"
        detail={
          <ul className="lines text-white/85">
            {project.built.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        }
      />

      {project.decisions && (
        <Chapter
          command="cat DECISIONS.md"
          title="How I decided"
          detail={
            <Facts items={project.decisions.map((d) => [d.title, d.body])} />
          }
        />
      )}

      <Chapter
        command={`stat ${slug}`}
        title="Where it stands"
        detail={
          <Facts
            items={[
              ['Answering', <LiveStatus key="live" url={links[0].href} />],
              ['State', project.status],
              ['Runs on', project.platforms.join(', ')],
              ['Built with', project.stack.join(', ')],
              ...(project.runs
                ? [['Hosting', project.runs] as [string, string]]
                : []),
            ]}
          />
        }
      />

      {shots.length > 0 && (
        <Chapter command="open screenshots/" title="A closer look">
          <Gallery shots={shots} />
        </Chapter>
      )}

      <Chapter
        command={`cd ../${next.slug}`}
        title={next.name}
        aside={
          <Link href={`/work/${next.slug}`} tabIndex={-1} aria-hidden>
            <Image
              src={next.cover.src}
              alt=""
              width={next.cover.width}
              height={next.cover.height}
              sizes="(min-width: 768px) 520px, 100vw"
              className="shot"
            />
          </Link>
        }
      >
        <p className="text">{next.summary}</p>
        <p>
          <Link href={`/work/${next.slug}`} className="link" rel="next">
            Next project
          </Link>
        </p>
      </Chapter>
    </Page>
  );
}
