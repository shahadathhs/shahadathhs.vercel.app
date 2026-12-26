/**
 * Checks a running build: `pnpm build && pnpm start`, then `pnpm check:site`.
 * Reads the raw HTML, so it also proves the text is there before any script.
 */
import { projects } from '../src/constant/projects';
import { SITE_URL, absoluteUrl } from '../src/constant/site';

const BASE = process.env.BASE_URL ?? 'http://localhost:3000';

const PAGES: { path: string; text: string }[] = [
  { path: '/', text: 'the servers it runs on' },
  { path: '/work', text: 'Khelar Jhuli' },
  ...projects.map((p) => ({ path: `/work/${p.slug}`, text: p.summary })),
  { path: '/experience', text: 'Digital Pylot' },
  { path: '/writing', text: 'on Medium' },
  { path: '/about', text: 'with a backend focus' },
  { path: '/contact', text: 'Email is the best way' },
];

const problems: string[] = [];
const expect = (ok: boolean, message: string) => {
  if (!ok) problems.push(message);
};

const links = new Set<string>();

await Promise.all(
  PAGES.map(async ({ path, text }) => {
    const res = await fetch(BASE + path);
    const html = await res.text();
    // What a reader sees: no scripts, no tags.
    const words = html
      .replace(/<script[\s\S]*?<\/script>/g, '')
      .replace(/<!--.*?-->|<[^>]*>/g, '')
      .replace(/&#x27;/g, "'")
      .replace(/\s+/g, ' ');
    expect(res.status === 200, `${path}: status ${res.status}`);
    const h1s = html.match(/<h1[\s>]/g)?.length ?? 0;
    expect(h1s === 1, `${path}: ${h1s} h1 elements`);
    expect(
      html.includes(`<link rel="canonical" href="${absoluteUrl(path)}"`),
      `${path}: wrong canonical`,
    );
    expect(words.includes(text), `${path}: "${text}" is not in the HTML`);
    for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"#]*)/g))
      links.add(href);
  }),
);

await Promise.all(
  [...links].map(async (href) => {
    const { status } = await fetch(BASE + href);
    expect(status === 200, `link ${href}: status ${status}`);
  }),
);

const missing = await fetch(`${BASE}/work/nope`);
expect(missing.status === 404, `/work/nope: status ${missing.status}`);

const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
const listed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
for (const { path } of PAGES)
  expect(listed.includes(absoluteUrl(path)), `sitemap: ${path} is missing`);
expect(!sitemap.includes('#'), 'sitemap: contains a # link');
expect(
  listed.every((url) => url.startsWith(SITE_URL)),
  'sitemap: wrong address',
);

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.info(`${PAGES.length} pages and ${links.size} links passed`);
