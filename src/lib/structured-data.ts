import { contactEmail } from '@/constant/contactInfo';
import { experienceData } from '@/constant/experienceData';
import type { Project } from '@/constant/projects';
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  USERNAME,
  absoluteUrl,
} from '@/constant/site';
import { skills } from '@/constant/skillsData';
import { socialLinks } from '@/constant/socialLinks';

const PERSON_ID = `${SITE_URL}/#person`;
const SITE_ID = `${SITE_URL}/#website`;
const [currentJob] = experienceData;

/** Who the site is about. On every page. */
export const siteData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: SITE_NAME,
      alternateName: [USERNAME, 'Sajib'],
      url: SITE_URL,
      jobTitle: 'Full Stack Engineer',
      description: SITE_DESCRIPTION,
      email: `mailto:${contactEmail}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Dhaka',
        addressCountry: 'BD',
      },
      worksFor: {
        '@type': 'Organization',
        name: currentJob.company,
        url: currentJob.link.href,
      },
      knowsAbout: skills.flatMap((s) => s.description),
      sameAs: socialLinks.map((s) => s.href),
    },
    {
      '@type': 'WebSite',
      '@id': SITE_ID,
      name: SITE_NAME,
      alternateName: [USERNAME, 'SajibOS'],
      url: SITE_URL,
      inLanguage: 'en-US',
      publisher: { '@id': PERSON_ID },
    },
  ],
};

export const profilePage = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: SITE_URL,
  isPartOf: { '@id': SITE_ID },
  mainEntity: { '@id': PERSON_ID },
};

/** A project, who made it, and where its page sits. */
export function projectData(project: Project) {
  const url = absoluteUrl(`/work/${project.slug}`);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${url}#project`,
        name: project.name,
        description: project.intro,
        genre: project.kind,
        url,
        sameAs: [...project.links.map((l) => l.href), project.repo].filter(
          Boolean,
        ),
        image: absoluteUrl(project.cover.src),
        keywords: project.stack.join(', '),
        creator: { '@id': PERSON_ID },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { name: 'Home', item: SITE_URL },
          { name: 'Work', item: absoluteUrl('/work') },
          { name: project.name, item: url },
        ].map((entry, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          ...entry,
        })),
      },
    ],
  };
}
