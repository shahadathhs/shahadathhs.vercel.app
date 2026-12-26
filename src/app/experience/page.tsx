import PageHeader from '@/components/layout/PageHeader';
import StackCards from '@/components/motion/StackCards';
import { Button } from '@/components/ui/button';
import { experienceData } from '@/constant/experienceData';
import { heroData } from '@/constant/heroData';
import { pageMetadata } from '@/lib/metadata';

const intro =
  'Backend and full stack work on CRM platforms, payments, logistics and content systems.';

export const metadata = pageMetadata({
  title: 'Experience',
  description: intro,
  path: '/experience',
});

export default function ExperiencePage() {
  return (
    <div className="page pb-24">
      <PageHeader title="Experience" intro={intro} />
      <StackCards>
        {experienceData.map((job) => (
          <div
            key={job.company}
            className="grid gap-6 p-6 sm:p-10 md:grid-cols-[1fr_2fr] md:gap-12"
          >
            <div>
              <h2 className="text-3xl">{job.company}</h2>
              <p className="mt-2 text-lg">{job.designation}</p>
              <p className="mt-3 font-mono text-sm text-muted-foreground">
                {job.title}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {job.location}
              </p>
            </div>
            <ul className="max-w-[65ch] list-disc space-y-3 pl-5 text-lg leading-relaxed marker:text-primary">
              {job.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </StackCards>
      <div className="pt-14">
        <Button asChild size="lg" variant="outline">
          <a href={heroData.resumeLink} target="_blank" rel="noreferrer">
            Read my resume
          </a>
        </Button>
      </div>
    </div>
  );
}
