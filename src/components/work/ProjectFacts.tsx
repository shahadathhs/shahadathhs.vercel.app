import type { Project } from '@/constant/projects';

export default function ProjectFacts({ project }: { project: Project }) {
  const facts = [
    ['Role', project.role],
    ['Type', project.kind],
    ['Platforms', project.platforms.join(', ')],
    ['Status', project.status],
  ];
  return (
    <dl className="grid gap-x-10 gap-y-6 border-y py-8 sm:grid-cols-2 lg:grid-cols-4">
      {facts.map(([label, value]) => (
        <div key={label}>
          <dt className="text-sm text-muted-foreground">{label}</dt>
          <dd className="mt-1 leading-relaxed text-pretty">{value}</dd>
        </div>
      ))}
      <div className="sm:col-span-full">
        <dt className="text-sm text-muted-foreground">Built with</dt>
        <dd className="mt-1 font-mono text-[15px]">
          {project.stack.join(', ')}
        </dd>
      </div>
    </dl>
  );
}
