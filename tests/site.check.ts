/**
 * Checks a running build: `pnpm build && pnpm start`, then `pnpm check:site`.
 * Reads the raw HTML, so it also proves the text is there before any script.
 */
import { projects } from '../src/constant/projects';
import { SITE_URL, absoluteUrl } from '../src/constant/site';

const BASE = process.env.BASE_URL ?? 'http://localhost:3000';

const PAGES: { path: string; text: string }[] = [
  { path: '/', text: 'Welcome to SajibOS' },
  { path: '/work', text: 'Khelar Jhuli' },
  ...projects.map((p) => ({ path: `/work/${p.slug}`, text: p.intro })),
  { path: '/experience', text: 'Digital Pylot' },
  { path: '/writing', text: 'Notes from past midnight.' },
  { path: '/about', text: 'stack --list' },
  { path: '/contact', text: 'ping sajib' },
];

const problems: string[] = [];
const expect = (ok: boolean, message: string) => {
  if (!ok) problems.push(message);
};

const links = new Set<string>();
const titles = new Map<string, string>();
const shareImages = new Set<string>();

/** The content of a meta tag, by its name or property. */
const meta = (html: string, name: string) =>
  html.match(
    new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`),
  )?.[1] ?? '';

/** What search engines and link previews read. */
function checkSeo(path: string, html: string) {
  const title = html.match(/<title>(.*?)<\/title>/)?.[1] ?? '';
  const twin = titles.get(title);
  expect(!!title && !twin, `${path}: title "${title}" is also on ${twin}`);
  titles.set(title, path);
  expect(title.length <= 65, `${path}: title is ${title.length} long`);

  const about = meta(html, 'description');
  expect(
    about.length >= 70 && about.length <= 165,
    `${path}: description is ${about.length} long`,
  );
  expect(
    meta(html, 'og:description') === about,
    `${path}: share text differs from the description`,
  );
  const image = meta(html, 'og:image');
  expect(!!image, `${path}: no share image`);
  shareImages.add(new URL(image, SITE_URL).pathname);

  const types = [
    ...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g),
  ].flatMap(([, json]) => {
    const data = JSON.parse(json);
    return (data['@graph'] ?? [data]).map(
      (d: { '@type': string }) => d['@type'],
    );
  });
  const wanted = ['Person', 'WebSite'];
  if (path === '/') wanted.push('ProfilePage');
  if (path.startsWith('/work/')) wanted.push('BreadcrumbList');
  for (const type of wanted)
    expect(types.includes(type), `${path}: no ${type} data`);
  expect(
    path === '/' || !types.includes('ProfilePage'),
    `${path}: is not the profile page`,
  );
}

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
    checkSeo(path, html);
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

await Promise.all(
  [...shareImages].map(async (path) => {
    const res = await fetch(BASE + path);
    const kb = (await res.arrayBuffer()).byteLength / 1024;
    expect(res.status === 200, `share image ${path}: status ${res.status}`);
    // WhatsApp leaves out larger pictures.
    expect(kb < 600, `share image ${path}: ${Math.round(kb)} KB`);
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
