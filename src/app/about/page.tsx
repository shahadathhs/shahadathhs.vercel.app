import { Fragment } from 'react';
import Chapter from '@/components/story/Chapter';
import Facts from '@/components/story/Facts';
import Lines from '@/components/story/Lines';
import Neofetch from '@/components/story/Neofetch';
import Onward from '@/components/story/Onward';
import Page from '@/components/story/Page';
import { aboutCards, aboutParagraphs } from '@/constant/aboutMe';
import { heroData } from '@/constant/heroData';
import { skills } from '@/constant/skillsData';
import { pageMetadata } from '@/lib/metadata';
import { getMediumPosts } from '@/services/medium-service';
import { fetchGithubStats, type StatsDay } from '@/services/github-service';

export const revalidate = 86400;

export const metadata = pageMetadata({
  title: 'About, skills and tools',
  description:
    'How Shahadath Hossen Sajib works, and with what: TypeScript, Python, NestJS, FastAPI, Next.js, PostgreSQL, Docker and AWS.',
  path: '/about',
});

/** One bar a week. */
function Year({ weeks }: { weeks: StatsDay[][] }) {
  const totals = weeks.map((week) => week.reduce((n, d) => n + d.count, 0));
  const most = Math.max(1, ...totals);
  return (
    <div
      role="img"
      aria-label={`Contributions a week over the past year, up to ${most} in one week`}
      className="flex mb-2 h-28 items-end gap-[3px] pt-3"
    >
      {totals.map((total, i) => (
        <div
          key={i}
          className="min-w-0 flex-1 bg-white"
          style={{
            height: `${Math.max(3, (total / most) * 100)}%`,
            opacity: 0.35 + 0.65 * (total / most),
          }}
        />
      ))}
    </div>
  );
}

export default async function AboutPage() {
  const [stats, posts] = await Promise.all([
    fetchGithubStats(),
    getMediumPosts(),
  ]);
  return (
    <Page>
      <Chapter
        as="h1"
        command="whoami"
        title="The human behind the shell."
        aside={<Neofetch />}
      >
        {aboutParagraphs.map((text) => (
          <p key={text} className="text">
            {text}
          </p>
        ))}
      </Chapter>

      <Chapter
        command="systemctl status sajib"
        title="How I work"
        detail={
          <Facts items={aboutCards.map((c) => [c.title, c.description])} />
        }
      />

      <Chapter
        id="skills"
        command="stack --list"
        title="Skills"
        detail={
          <Facts
            items={skills.map((s) => [
              s.title,
              <Fragment key={s.title}>
                {s.description.join(', ')}
                <span className="mt-1 block text-sm text-white/80">
                  {s.summary}
                </span>
              </Fragment>,
            ])}
          />
        }
      />

      {stats && (
        <Chapter
          command="git log --activity"
          title="My past year on GitHub"
          detail={
            <>
              <Year weeks={stats.weeks} />
              <Facts
                items={[
                  [
                    'Contributions',
                    stats.summary.total.toLocaleString('en-US'),
                  ],
                  ['Longest streak', `${stats.summary.longest_streak} days`],
                  [
                    'Mostly in',
                    stats.languages
                      .slice(0, 5)
                      .map((l) => l.name)
                      .join(', '),
                  ],
                ]}
              />
            </>
          }
        >
          <p>
            <a
              href={heroData.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              GitHub profile
            </a>
          </p>
        </Chapter>
      )}
      <Onward
        href="/writing"
        title="I write down what I learn."
        label="Read my articles"
        aside={
          posts.length > 0 && (
            <Lines
              items={posts
                .slice(0, 3)
                .map(({ title, link }) => ({ name: title, href: link }))}
            />
          )
        }
      />
    </Page>
  );
}
