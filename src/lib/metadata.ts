import type { Metadata } from 'next';
import { SITE_NAME, absoluteUrl } from '@/constant/site';

type PageMeta = {
  title: string;
  description: string;
  path: string;
  /** Share image path; the site's own card when left out. */
  image?: string;
};

/** Title, description, canonical address and share card for one page. */
export function pageMetadata({
  title,
  description,
  path,
  image = '/opengraph-image',
}: PageMeta): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: SITE_NAME,
      url,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@shahadathhs',
      creator: '@shahadathhs',
      title,
      description,
      images: [image],
    },
  };
}
