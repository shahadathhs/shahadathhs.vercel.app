import type { ReactNode } from 'react';
import LiveStatus from '@/components/story/LiveStatus';
import Rows from '@/components/story/Rows';
import type { Project } from '@/constant/projects';

export default function ProjectRows({
  projects,
  as,
  intro,
}: {
  projects: Project[];
  as?: 'h2' | 'h3';
  intro?: ReactNode;
}) {
  return (
    <Rows
      as={as}
      intro={intro}
      items={projects.map(({ slug, name, summary, cover, links }) => ({
        id: slug,
        href: `/work/${slug}`,
        title: name,
        text: summary,
        image: cover.src,
        meta: <LiveStatus url={links[0].href} />,
      }))}
    />
  );
}
