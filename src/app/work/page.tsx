import PageHeader from '@/components/layout/PageHeader';
import FeaturedProject from '@/components/work/FeaturedProject';
import ProjectCard from '@/components/work/ProjectCard';
import { projects } from '@/constant/projects';
import { pageMetadata } from '@/lib/metadata';

const intro =
  'Products I designed, built and shipped, from games and streaming to packages other developers install.';

export const metadata = pageMetadata({
  title: 'Work',
  description: intro,
  path: '/work',
});

export default function WorkPage() {
  const [lead, ...rest] = projects;
  return (
    <div className="page pb-28">
      <PageHeader title="Work" intro={intro} />
      <FeaturedProject project={lead} priority />
      <div className="mt-24 grid gap-x-10 gap-y-16 min-[760px]:grid-cols-2">
        {rest.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
