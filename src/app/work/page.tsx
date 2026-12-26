import Chapter from '@/components/story/Chapter';
import Lines, { jobLines } from '@/components/story/Lines';
import Onward from '@/components/story/Onward';
import Page from '@/components/story/Page';
import ProjectRows from '@/components/story/ProjectRows';
import { projects } from '@/constant/projects';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Projects from idea to production',
  description:
    'Seven products designed and built end to end by Shahadath Hossen Sajib: games, live streaming, a desktop app and Node.js packages.',
  path: '/work',
});

export default function WorkPage() {
  return (
    <Page>
      <ProjectRows
        projects={projects}
        as="h2"
        intro={
          <Chapter
            as="h1"
            command="ls -a ~/deployed"
            title="Seven products, built end to end."
          >
            <p className="text">
              Games, live streaming, a desktop app, and packages other
              developers install. Each one started as an idea, and I designed
              and built all of it.
            </p>
          </Chapter>
        }
      />
      <Onward
        href="/experience"
        title="Where I learned to do this."
        label="See my experience"
        aside={<Lines items={jobLines} />}
      />
    </Page>
  );
}
