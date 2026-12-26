/**
 * Checks a running build: `pnpm build && pnpm start`, then `pnpm check:site`.
 * Reads the raw HTML, so it also proves the text is there before any script.
 */
import { absoluteUrl } from '../src/constant/site';

const BASE = process.env.BASE_URL ?? 'http://localhost:3000';

const PAGES: { path: string; text: string }[] = [
  { path: '/', text: 'the servers it runs on' },
];

const problems: string[] = [];
const expect = (ok: boolean, message: string) => {
  if (!ok) problems.push(message);
};

for (const { path, text } of PAGES) {
  const res = await fetch(BASE + path);
  const html = await res.text();
  expect(res.status === 200, `${path}: status ${res.status}`);
  const h1s = html.match(/<h1[\s>]/g)?.length ?? 0;
  expect(h1s === 1, `${path}: ${h1s} h1 elements`);
  expect(
    html.includes(`<link rel="canonical" href="${absoluteUrl(path)}"`),
    `${path}: wrong canonical`,
  );
  expect(html.includes(text), `${path}: "${text}" is not in the HTML`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.info(`${PAGES.length} pages passed`);
