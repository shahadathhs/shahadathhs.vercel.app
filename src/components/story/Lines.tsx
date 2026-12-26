import Link from 'next/link';
import { experienceData } from '@/constant/experienceData';
import { heroData } from '@/constant/heroData';
import { socialLinks } from '@/constant/socialLinks';

export type Line = { name: string; detail?: string; href: string };

/** Links with a word about each, one per line. Fills the right of a chapter. */
export default function Lines({ items }: { items: Line[] }) {
  return (
    <ul className="lines w-full">
      {items.map(({ name, detail, href }) => {
        const away = href.startsWith('http');
        return (
          <li key={href} className="group relative flex flex-wrap gap-x-6">
            <Link
              href={href}
              target={away ? '_blank' : undefined}
              rel={away ? 'noopener noreferrer' : undefined}
              className="mr-auto font-bold text-white underline-offset-[0.35em] outline-none group-hover:underline after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-white"
            >
              {name}
            </Link>
            {detail && <span className="text-white/90">{detail}</span>}
          </li>
        );
      })}
    </ul>
  );
}

export const jobId = (company: string) =>
  company.toLowerCase().replace(/\s+/g, '-');

export const jobLines: Line[] = experienceData.map(({ company, title }) => ({
  name: company,
  detail: title,
  href: `/experience#${jobId(company)}`,
}));

export const profileLines: Line[] = [
  { name: 'Resume', href: heroData.resumeLink },
  ...socialLinks.map(({ name, href }) => ({
    name,
    href,
    detail: new URL(href).pathname
      .replace(/^\/(in|u)\/|\/$/g, '')
      .replace('/', ''),
  })),
];
