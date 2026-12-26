import GithubActivity from '@/components/about/GithubActivity';
import PageHeader from '@/components/layout/PageHeader';
import BrightenText from '@/components/motion/BrightenText';
import RiseHeading from '@/components/motion/RiseHeading';
import { aboutParagraphs } from '@/constant/aboutMe';
import { skills } from '@/constant/skillsData';
import { pageMetadata } from '@/lib/metadata';

export const revalidate = 86400;

export const metadata = pageMetadata({
  title: 'About',
  description: aboutParagraphs[0],
  path: '/about',
});

export default function AboutPage() {
  return (
    <div className="page pb-16">
      <PageHeader title="About" />
      <div className="max-w-[46ch] space-y-6 pb-20 text-xl leading-relaxed text-pretty sm:text-2xl sm:leading-relaxed">
        {aboutParagraphs.map((text) => (
          <BrightenText
            key={text}
            text={text}
            className="text-muted-foreground"
          />
        ))}
      </div>
      <section className="border-t py-14">
        <RiseHeading text="What I work with" className="text-2xl sm:text-3xl" />
        <dl className="mt-8">
          {skills.map(({ title, description }) => (
            <div
              key={title}
              className="grid gap-1 border-t py-4 first:border-t-0 md:grid-cols-[1fr_2fr] md:gap-12"
            >
              <dt className="text-muted-foreground">{title}</dt>
              <dd className="text-lg">{description.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </section>
      <GithubActivity />
    </div>
  );
}
