import { SITE_URL } from '@/constant/site';

const FEED_URL = 'https://medium.com/feed/@shahadathhs';
const POSTS_LIMIT = 5;
const EXCERPT_LEN = 220;

export interface MediumPost {
  title: string;
  link: string;
  pubDate: string;
  contentSnippet: string;
}

const ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
};

const decodeEntities = (text: string) =>
  text.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi, (all, hex, dec, name) => {
    if (name) return ENTITIES[name] ?? all;
    const code = hex ? parseInt(hex, 16) : Number(dec);
    return code <= 0x10ffff ? String.fromCodePoint(code) : all;
  });

const plainText = (html: string) =>
  decodeEntities(html.replace(/<[^>]*>?/g, ' '))
    .replace(/\s+/g, ' ')
    .replace(/ ([.,;:!?])/g, '$1')
    .trim();

const tagValue = (item: string, tag: string): string => {
  const re = new RegExp(
    `<${tag}[^>]*>(?:<!\\[CDATA\\[([\\s\\S]*?)\\]\\]>|([^<]*))</${tag}>`,
    'i',
  );
  const m = item.match(re);
  return (m?.[1] ?? m?.[2] ?? '').trim();
};

/** The opening paragraphs as text, cut at the end of a word. */
const excerptFromHtml = (html: string): string => {
  const paragraphs = [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((m) => plainText(m[1]))
    .filter((text) => text.length > 40);
  const text = paragraphs.join(' ') || plainText(html);
  if (text.length <= EXCERPT_LEN) return text;
  return `${text.slice(0, EXCERPT_LEN + 1).replace(/[\s,.;:]+\S*$/, '')}…`;
};

export const parseMediumRss = (xml: string): MediumPost[] =>
  [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].map(([, item]) => ({
    title: plainText(tagValue(item, 'title')),
    link: tagValue(item, 'link').split('?')[0],
    pubDate: tagValue(item, 'pubDate'),
    contentSnippet: excerptFromHtml(
      tagValue(item, 'content:encoded') || tagValue(item, 'description'),
    ),
  }));

/** The latest articles, or an empty list when Medium cannot be read. */
export async function getMediumPosts(
  fetcher: typeof fetch = fetch,
): Promise<MediumPost[]> {
  try {
    const res = await fetcher(FEED_URL, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
      headers: {
        Accept: 'application/rss+xml, application/xml, text/xml',
        'User-Agent': `Mozilla/5.0 (compatible; portfolio-feed/1.0; +${SITE_URL})`,
      },
    });
    if (!res.ok) return [];
    return parseMediumRss(await res.text())
      .filter((post) => post.title && post.link.startsWith('https://'))
      .slice(0, POSTS_LIMIT);
  } catch {
    return [];
  }
}
