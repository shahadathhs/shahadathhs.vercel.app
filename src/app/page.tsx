import Link from 'next/link';
import LegacyHash from '@/components/layout/LegacyHash';
import BrightenText from '@/components/motion/BrightenText';
import RiseHeading from '@/components/motion/RiseHeading';
import { Button } from '@/components/ui/button';
import FeaturedProject from '@/components/work/FeaturedProject';
import ProjectCard from '@/components/work/ProjectCard';
import { experienceData } from '@/constant/experienceData';
import { heroData } from '@/constant/heroData';
import { projects } from '@/constant/projects';
import { SITE_NAME } from '@/constant/site';
import { pageMetadata } from '@/lib/metadata';

const title = `${SITE_NAME} | Full Stack Engineer`;

export const metadata = {
  ...pageMetadata({
    title,
    description:
      'Full stack engineer in Dhaka, Bangladesh. I build products, the backends behind them, and the servers they run on.',
    path: '/',
  }),
  title: { absolute: title },
};

const MORE_WORK = 3;

const operations = [
  { step: 'Deploy', tools: 'Docker and GitHub Actions' },
  { step: 'Serve', tools: 'Nginx and Caddy' },
  { step: 'Store', tools: 'PostgreSQL, MongoDB and Redis' },
  { step: 'Watch', tools: 'Monitoring and logs' },
];

const textLink =
  'font-medium underline decoration-primary decoration-2 underline-offset-8 transition-colors hover:text-primary';

export default function HomePage() {
  const [lead, ...rest] = projects;
  return (
    <>
      <LegacyHash />
      <section id="hero" className="page pt-20 pb-24 sm:pt-32 sm:pb-36">
        <p className="text-lg text-muted-foreground">
          {heroData.role} in {heroData.location}
        </p>
        <RiseHeading
          as="h1"
          text={heroData.headline}
          className="mt-5 max-w-[19ch] text-[clamp(2.5rem,6.4vw,5.25rem)] leading-[1.03] tracking-[-0.035em]"
        />
        <BrightenText
          text={heroData.intro}
          className="mt-8 max-w-[54ch] text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl"
        />
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Button asChild size="lg" className="h-12 px-6 text-base">
            <Link href="/work">View my work</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 px-6 text-base"
          >
            <Link href="/contact">Get in touch</Link>
          </Button>
        </div>
        <p className="mt-6 text-muted-foreground">{heroData.availability}</p>
      </section>

      <section id="featured" className="page">
        <FeaturedProject project={lead} />
      </section>

      <section className="page pt-28 sm:pt-36">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <RiseHeading
            text="More of my work"
            className="text-3xl sm:text-4xl"
          />
          <Link href="/work" className={textLink}>
            All work
          </Link>
        </div>
        <div className="mt-10 grid gap-x-8 gap-y-14 min-[760px]:grid-cols-3">
          {rest.slice(0, MORE_WORK).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="page pt-28 sm:pt-36">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <RiseHeading text="Experience" className="text-3xl sm:text-4xl" />
          <Link href="/experience" className={textLink}>
            What I did there
          </Link>
        </div>
        <ol className="mt-10 border-b">
          {experienceData.map((job) => (
            <li
              key={job.company}
              className="grid gap-x-12 gap-y-2 border-t py-7 md:grid-cols-[1fr_1.4fr_11.5rem] md:items-baseline"
            >
              <div>
                <h3 className="text-xl">{job.company}</h3>
                <p className="text-muted-foreground">{job.designation}</p>
              </div>
              <p className="text-lg text-pretty">{job.summary}</p>
              <p className="font-mono text-sm text-muted-foreground md:text-right">
                {job.title}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="page pt-28 sm:pt-36">
        <RiseHeading text="How I run things" className="text-3xl sm:text-4xl" />
        <dl className="mt-10 grid gap-x-10 gap-y-8 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {operations.map(({ step, tools }) => (
            <div key={step} className="border-t-2 border-primary pt-4">
              <dt className="text-xl font-semibold">{step}</dt>
              <dd className="mt-1 text-pretty text-muted-foreground">
                {tools}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="page flex flex-col items-start gap-8 py-32 sm:py-44">
        <RiseHeading
          text="Have a role or a product in mind?"
          className="max-w-[16ch] text-4xl leading-[1.05] tracking-[-0.03em] sm:text-6xl"
        />
        <Button asChild size="lg" className="h-12 px-6 text-base">
          <Link href="/contact">Get in touch</Link>
        </Button>
      </section>
    </>
  );
}
