import { SITE_URL } from '@/constant/site';

const FEED_URL = 'https://medium.com/feed/@shahadathhs';
/** Medium's feed never holds more than ten. */
const POSTS_LIMIT = 10;

export interface MediumPost {
  title: string;
  link: string;
  pubDate: string;
  author: string;
  contentSnippet: string;
  categories: string[];
  /** Medium CDN preview image, when the post has one. */
  thumbnail: string;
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

const stripTags = (html: string) =>
  decodeEntities(html.replace(/<[^>]*>?/gm, ' '))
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

const tagValues = (item: string, tag: string): string[] => {
  const re = new RegExp(
    `<${tag}[^>]*>(?:<!\\[CDATA\\[([\\s\\S]*?)\\]\\]>|([^<]*))</${tag}>`,
    'gi',
  );
  return [...item.matchAll(re)]
    .map((m) => (m[1] ?? m[2] ?? '').trim())
    .filter(Boolean);
};

const EXCERPT_LEN = 350;

const excerptFromHtml = (html: string): string => {
  const cleaned = html
    .replace(/<figure[\s\S]*?<\/figure>/gi, ' ')
    .replace(/<img[^>]*>/gi, ' ');

  const parts: string[] = [];
  const blockquote = cleaned.match(
    /<blockquote[^>]*>([\s\S]*?)<\/blockquote>/i,
  );
  if (blockquote) parts.push(stripTags(blockquote[1]));

  const paragraphs = [...cleaned.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((m) => stripTags(m[1]))
    .filter((t) => t.length > 40);

  for (const paragraph of paragraphs) {
    parts.push(paragraph);
    if (parts.join(' ').length >= EXCERPT_LEN) break;
  }

  const excerpt = (parts.join(' ') || stripTags(cleaned))
    .replace(/\d+\s*min read\s*/i, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (excerpt.length <= EXCERPT_LEN) return excerpt;
  return `${excerpt.slice(0, EXCERPT_LEN + 1).replace(/[\s,.;:]+\S*$/, '')}…`;
};

/** First real cover image, skip rss2json empties and Medium 1×1 tracking pixels. */
export const thumbnailFromHtml = (html: string, fallback = ''): string => {
  const srcs = [...html.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)].map(
    (m) => m[1],
  );
  const cover = srcs.find((src) => {
    if (!src || src.includes('/_/stat') || src.includes('pixel')) return false;
    return (
      src.includes('cdn-images') ||
      src.includes('miro.medium.com') ||
      /\.(png|jpe?g|webp|gif)(\?|$)/i.test(src)
    );
  });
  return cover || fallback || '';
};

export const parseMediumRss = (xml: string): MediumPost[] => {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].map((match) => {
    const item = match[1];
    const html =
      tagValue(item, 'content:encoded') || tagValue(item, 'description') || '';

    return {
      title: stripTags(tagValue(item, 'title')),
      link: tagValue(item, 'link').split('?')[0],
      pubDate: tagValue(item, 'pubDate'),
      author: tagValue(item, 'dc:creator') || tagValue(item, 'author'),
      contentSnippet: excerptFromHtml(html),
      categories: tagValues(item, 'category'),
      thumbnail: thumbnailFromHtml(html),
    };
  });
};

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
