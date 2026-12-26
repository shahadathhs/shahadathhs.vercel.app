import Chapter from '@/components/story/Chapter';
import Lines, { jobId, jobLines } from '@/components/story/Lines';
import { Penguin } from '@/components/story/Neofetch';
import Onward from '@/components/story/Onward';
import Page from '@/components/story/Page';
import { experienceData } from '@/constant/experienceData';
import { heroData } from '@/constant/heroData';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Back end and full stack experience',
  description:
    'Where Shahadath Hossen Sajib has worked: Digital Pylot, Softvence Agency and Monster Studio. AI features, payments, logistics and content systems.',
  path: '/experience',
});

export default function ExperiencePage() {
  return (
    <Page>
      <Chapter
        as="h1"
        command="uptime --log"
        title="Three shops, a lot of shipped services."
        aside={<Lines items={jobLines} />}
      >
        <p>
          <a
            href={heroData.resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="button"
          >
            View resume
          </a>
        </p>
      </Chapter>
      {experienceData.map((job) => (
        <Chapter
          key={job.company}
          command={`git log --since="${job.title.split(' - ')[0]}"`}
          title={job.company}
          id={jobId(job.company)}
          detail={
            <ul className="lines text-white/85">
              {job.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          }
        >
          <p className="text">
            {job.designation}, {job.title}
            <br />
            {job.location}
          </p>
          <p>
            <a
              href={job.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              {job.link.label}
            </a>
          </p>
        </Chapter>
      ))}
      <Onward
        href="/about"
        title="How I work, and with what."
        label="Read about me"
        aside={<Penguin />}
      />
    </Page>
  );
}
