import JsonLd from '@/components/layout/JsonLd';
import LegacyHash from '@/components/layout/LegacyHash';
import JobScene from '@/components/scene/JobScene';
import TraceScene from '@/components/scene/TraceScene';
import Chapter from '@/components/story/Chapter';
import Facts from '@/components/story/Facts';
import Hero from '@/components/story/Hero';
import Lines, { profileLines } from '@/components/story/Lines';
import Page from '@/components/story/Page';
import ProjectRows from '@/components/story/ProjectRows';
import Reach from '@/components/story/Reach';
import Link from 'next/link';
import { projects } from '@/constant/projects';
import { skills } from '@/constant/skillsData';
import { SITE_DESCRIPTION, SITE_NAME } from '@/constant/site';
import { pageMetadata } from '@/lib/metadata';
import { profilePage } from '@/lib/structured-data';

const title = `${SITE_NAME} | Full Stack Engineer`;

export const metadata = {
  ...pageMetadata({
    title,
    description: SITE_DESCRIPTION,
    path: '/',
  }),
  title: { absolute: title },
};

/** One story, from the first job to a product built and run alone. */
export default function HomePage() {
  const [lead, ...rest] = projects;
  return (
    <Page>
      <JsonLd data={profilePage} />
      <LegacyHash />
      <Hero />

      <Chapter
        scene
        place="valley"
        command="git log --reverse"
        aside={<JobScene job="websites" />}
        title="I started with websites."
      >
        <p className="text">
          At Monster Studio in Chattogram I started with automated tests, then
          shipped features across one monorepo of 20+ production web tools, some
          with AI inside, and led a frontend team through code reviews.
        </p>
        <p className="text-sm text-white/80">Aug 2024 - Apr 2025</p>
      </Chapter>

      <Chapter
        scene
        place="valley"
        command="cd ../backend"
        aside={<JobScene job="backend" />}
        title="Then I moved to the backend."
      >
        <p className="text">
          At Softvence in Dhaka I built client projects from the database to
          deployment: payments with automated payouts, live tracking, HR and
          payroll, video calls, and AI that helps with hiring.
        </p>
        <p className="text-sm text-white/80">Jul 2025 - Feb 2026</p>
      </Chapter>

      <Chapter
        scene
        place="falls"
        command="uptime"
        aside={<JobScene job="servers" />}
        title="Now I keep them running too."
      >
        <p className="text">
          At Digital Pylot I work on a large CRM platform: an AI assistant that
          respects who may see what, customer sites that go from domain to live,
          and the Linux servers underneath.
        </p>
        <p className="text-sm text-white/80">Feb 2026 - Present</p>
        <p>
          <Link href="/experience" className="link">
            Everything I did at each job
          </Link>
        </p>
      </Chapter>

      <TraceScene project={lead} />

      <ProjectRows
        projects={rest}
        intro={
          <Chapter place="falls" command="ls ~/deployed" title="And six more.">
            <p className="text">
              All designed and built end to end. The status on each one is real:
              this site’s server asks it every few minutes.
            </p>
          </Chapter>
        }
      />

      <Chapter
        command="stack --list"
        title="Skills"
        detail={
          <Facts
            items={skills.map((s) => [s.title, s.description.join(', ')])}
          />
        }
      >
        <p className="text">What I used to build everything above.</p>
        <p>
          <Link href="/about#skills" className="link">
            What I use each one for
          </Link>
        </p>
      </Chapter>

      <Chapter
        scene
        place="shore"
        command="ping sajib"
        aside={<Lines items={profileLines} />}
        title="Have an idea? Let’s take it to production."
      >
        <Reach />
      </Chapter>
    </Page>
  );
}
