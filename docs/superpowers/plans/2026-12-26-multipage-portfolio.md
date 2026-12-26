# Multipage Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the one-page terminal portfolio with a fast multipage site that leads with the work and opens on the approved 3D stack scene.

**Architecture:** Next.js App Router pages rendered on the server from typed content files. Browser code is limited to the navbar, terminal, GitHub chart, motion and two lazily loaded Three.js scenes. Every page is complete before any motion is added (Tasks 1-7), so motion (Tasks 8-10) can be tuned or cut on its own.

**Tech Stack:** Next.js 16.1, React 19, TypeScript, Tailwind CSS 4, Motion 12 (installed), Three.js and Lenis (new), Node's test runner through `tsx` (installed).

**Spec:** [2026-12-26-multipage-portfolio-design.md](../specs/2026-12-26-multipage-portfolio-design.md)
**Scene reference:** [stack.js.txt](../prototypes/stack/stack.js.txt), [index.html.txt](../prototypes/stack/index.html.txt)

## Global Constraints

- Work on `dev`. Commit after each task. Never push, and never touch `main`, unless Sajib asks.
- Commit messages follow Conventional Commits (commitlint enforces it).
- Site address: `https://shahadathhs.bd`. After Task 1 the old address appears only in the redirect rule and its test.
- Colours: background `#0b0f0e`, text `#eef2ef`, dim text `#a3afa9`, lines `#26302c`, green `#58c896`. One dark theme.
- Type: IBM Plex Sans for text and headings, IBM Plex Mono for small labels, dates and technology names.
- Copy: confident, short, technical. No jokes, AI disclaimers, "passionate developer" or "coming soon". No number without a source.
- Godot appears only in the stack of projects that use it.
- Khelar Jhuli: no GitHub link, level counts or user numbers. Always say it is not on Google Play yet.
- `prefers-reduced-motion` turns off 3D movement, smooth scrolling and pinning.
- New packages: `three`, `@types/three`, `lenis`. Nothing else.
- Each task ends with `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm test` and `pnpm build` passing.

## Review Focus

1. **The 3D fails** (no WebGL, lost context, script blocked): the hero and Khelar Jhuli content are still fully visible. Pinned in Task 9.
2. **Arriving mid-page** (refresh, back button, resize, rotating a phone): the scene shows the right pose at once. Pinned in Tasks 8 and 9.
3. **Keyboard focus on something hidden** (Khelar Jhuli links before they appear, navbar while hidden): focus never lands on an invisible control. Pinned in Tasks 3 and 9.
4. **Medium is down or returns nonsense:** Writing shows a link to the profile, not an error or empty page. Pinned in Task 6.
5. **Short screens** (landscape phones, 200% text zoom): hero text and buttons stay reachable and do not overlap the scene. Pinned in Task 9.

## Files

| Path                                                                   | Responsibility                                                                        |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `src/constant/site.ts`                                                 | Address, name, `absoluteUrl`                                                          |
| `src/constant/projects.ts`                                             | All project content                                                                   |
| `src/constant/navigationLinks.ts`                                      | Navbar items, active-page rule                                                        |
| `src/constant/heroData.ts`, `experienceData.ts`, `aboutMe.ts`          | Rewritten copy                                                                        |
| `src/lib/legacy-hash.ts`                                               | Old `#` links to new pages                                                            |
| `src/lib/metadata.ts`                                                  | Per-page metadata                                                                     |
| `src/components/layout/`                                               | `Navbar`, `Footer`, `PageHeader`                                                      |
| `src/components/work/`                                                 | `ProjectCard`, `FeaturedProject`, `ProjectFacts`                                      |
| `src/components/motion/`                                               | `SmoothScroll`, `RiseHeading`, `BrightenText`, `TiltImage`, `StackCards`              |
| `src/components/scene/`                                                | `timeline.ts`, `stack-scene.ts`, `StackHero.tsx`, `plaque-scene.ts`, `PlaqueWall.tsx` |
| `src/app/{work,work/[slug],experience,writing,about,contact}/page.tsx` | Pages                                                                                 |
| `tests/*.test.ts`                                                      | Logic and content tests                                                               |
| `tests/site.check.ts`                                                  | Checks a running build                                                                |

---

### Task 1: Address, look and test setup

**Files:**

- Create: `src/constant/site.ts`, `src/lib/metadata.ts`, `tests/site.test.ts`, `tests/site.check.ts`
- Modify: `package.json`, `next.config.ts`, `src/app/layout.tsx`, `src/app/globals.css`, `src/app/robots.ts`, `src/app/manifest.ts`, `src/app/opengraph-image.tsx`, `src/app/api/medium/route.ts`, `src/lib/portfolio-shell.ts`, `scripts/generate-readme.ts`

**Interfaces:**

- Produces: `SITE_URL: string`, `SITE_HOST: string`, `SITE_NAME: string`, `absoluteUrl(path: string): string`; `pageMetadata(p: { title: string; description: string; path: string; image?: string }): Metadata`; scripts `test` = `tsx --test tests/*.test.ts` and `check:site` = `tsx tests/site.check.ts`.

- [ ] **Step 1: Write the failing test** in `tests/site.test.ts`

```ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import nextConfig from '../next.config';
import { SITE_URL, absoluteUrl } from '../src/constant/site';

test('site address', () => {
  assert.equal(SITE_URL, 'https://shahadathhs.bd');
  assert.equal(absoluteUrl('/work'), 'https://shahadathhs.bd/work');
  assert.equal(absoluteUrl('/'), 'https://shahadathhs.bd');
});

test('the old address redirects permanently, path kept', async () => {
  const [rule] = await nextConfig.redirects!();
  assert.deepEqual(rule.has, [
    { type: 'host', value: 'shahadathhs.vercel.app' },
  ]);
  assert.equal(rule.source, '/:path*');
  assert.equal(rule.destination, 'https://shahadathhs.bd/:path*');
  assert.equal(rule.permanent, true);
});

test('the old address is not hardcoded anywhere in src', () => {
  const hits = execSync('grep -rl "shahadathhs.vercel.app" src || true');
  assert.equal(hits.toString(), '');
});
```

- [ ] **Step 2: Add the two scripts, run `pnpm test`.** Expected: FAIL, cannot find `src/constant/site`.
- [ ] **Step 3: Create `site.ts` and `pageMetadata`,** add the redirect, and replace every hardcoded address. In the README generator, keep the banner URL: it is a GitHub repository name, not the site.
- [ ] **Step 4: Fix structured data in `layout.tsx`.** Move the three schemas out of `metadata.other` into constants used only by the JSON-LD `<script>` tags. Remove the site-wide canonical, since `pageMetadata` sets one per page.
- [ ] **Step 5: Apply colours and type.** Put the five colours in `:root` behind the existing token names (`--background`, `--foreground`, `--muted-foreground`, `--border`, `--primary` = green) and delete the light values. Load `IBM_Plex_Sans` (400, 500, 600) as `--font-sans` and keep `IBM_Plex_Mono` (400) as `--font-mono`. Headings use sans. `themeColor` is `#0b0f0e`.
- [ ] **Step 6: Write `tests/site.check.ts`.** It reads `BASE_URL` (default `http://localhost:3000`) and a `PAGES: { path: string; text: string }[]` list, starting with `/`. For each page it asserts status 200, exactly one `<h1`, the canonical `absoluteUrl(path)`, and `text` in the raw HTML. It exits 1 with the list of failures.
- [ ] **Step 7: Run `pnpm test`.** Expected: 3 pass. Then `pnpm build && pnpm start` and `pnpm check:site`. Expected: `/` passes.
- [ ] **Step 8: Commit** `feat(site): move to shahadathhs.bd with new colours and type`

---

### Task 2: Project content and images

**Files:**

- Create: `src/constant/projects.ts`, `tests/projects.test.ts`, `public/work/<slug>/*`
- Modify: `scripts/generate-readme.ts`, `src/lib/portfolio-shell.ts`, `src/components/interactive/Terminal.tsx`, `src/app/page.tsx`
- Delete: `src/constant/projectConfig.ts`, `src/components/home/ProjectSection.tsx` (remove it from the old home page too)

**Interfaces:**

- Produces:

```ts
export type Shot = { src: string; alt: string; width: number; height: number };
export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  intro: string;
  role: string;
  platforms: string[];
  status: string;
  stack: string[];
  links: { label: string; href: string }[];
  repo?: string; // full URL, public repositories only
  cover: Shot;
  shots: Shot[];
  problem?: string;
  built: string[];
  decisions?: { title: string; body: string }[];
  runs?: string;
};
export const projects: Project[]; // display order
export const getProject: (slug: string) => Project | undefined;
export const nextProject: (slug: string) => Project; // wraps around
```

**Content:**

| slug           | name         | kind                | summary                                                                    | stack                                                            | links                                                                              |
| -------------- | ------------ | ------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `khelar-jhuli` | Khelar Jhuli | Game platform       | Six puzzle games, one shared world. On the web and Android.                | Godot, NestJS, Prisma, PostgreSQL, Redis, Next.js, Docker, Caddy | Play it: `https://khelarjhuli.com/`, Website: `https://web.khelarjhuli.com/`       |
| `adda`         | ADDA         | Live streaming      | Self-hosted live streaming with real-time chat and automatic recording.    | FastAPI, React, TypeScript, PostgreSQL, Redis, MediaMTX, Docker  | Website: `https://getadda.vercel.app/`                                             |
| `systemix`     | Systemix     | TypeScript toolkit  | Eleven published packages for building secure Node.js systems.             | TypeScript, Node.js, Turborepo, pnpm                             | Website: `https://systemix.vercel.app/`, npm: `https://www.npmjs.com/org/systemix` |
| `voice-studio` | Voice Studio | Desktop app and CLI | Offline transcription, speaker labels and speech, all on your own machine. | Rust, Tauri, Svelte, TypeScript                                  | Website: `https://getvoicestudio.vercel.app`                                       |
| `algomind`     | Algomind     | Android puzzle game | A logic puzzle where the moves are a program you write.                    | Godot, NestJS, Prisma, PostgreSQL, Next.js                       | Website: `https://playalgomind.vercel.app/`                                        |
| `dropgrid`     | DropGrid     | Android puzzle game | An offline-first falling-block game with an optional global leaderboard.   | Godot, FastAPI, Next.js, Docker                                  | Website: `https://playdropgrid.vercel.app/`                                        |
| `gulibatto`    | GuliBatto    | 3D physics game     | Four traditional Bangladeshi marble games with real rigid-body physics.    | Godot, Next.js, Docker                                           | Play it: `https://playgulibatto.vercel.app`                                        |

- Khelar Jhuli's intro, decisions, `runs` and status are the exact text of spec section 4. Its `built` list: "Six puzzle games sharing one wallet, streak and wall", "Accounts, progress sync and daily puzzles", "A website in English and Bangla", "An admin dashboard", "Production hosting and one-command deployment".
- ADDA's `problem`: "Streaming to your own community usually means someone else's platform, someone else's accounts and per-minute fees."
- For the other six, `built` is the existing `projectHighlights` text and `intro` is the summary plus the project's main idea from its README. Leave `problem`, `decisions` and `runs` out where neither source supports them.
- `role` is "Design and engineering" for all seven.

- [ ] **Step 1: Write the failing test** in `tests/projects.test.ts`

```ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { projects, getProject, nextProject } from '../src/constant/projects';

test('seven projects in the agreed order', () => {
  assert.deepEqual(
    projects.map((p) => p.slug),
    [
      'khelar-jhuli',
      'adda',
      'systemix',
      'voice-studio',
      'algomind',
      'dropgrid',
      'gulibatto',
    ],
  );
});

test('every image exists and is described', () => {
  for (const p of projects)
    for (const s of [p.cover, ...p.shots]) {
      assert.ok(existsSync(`public${s.src}`), s.src);
      assert.ok(s.alt.length > 10, `${s.src} needs alt text`);
    }
});

test('khelar jhuli makes no claim we cannot back', () => {
  const k = getProject('khelar-jhuli')!;
  const text = JSON.stringify(k);
  assert.equal(k.repo, undefined);
  assert.doesNotMatch(text, /github\.com/);
  assert.doesNotMatch(text, /\d+ (levels|players|users)/i);
  assert.match(k.status, /Not on Google Play yet/);
  assert.equal(k.decisions!.length, 4);
});

test('lookup and next', () => {
  assert.equal(getProject('nope'), undefined);
  assert.equal(nextProject('gulibatto').slug, 'khelar-jhuli');
});
```

- [ ] **Step 2: Run `pnpm test`.** Expected: FAIL, cannot find `projects`.
- [ ] **Step 3: Add the images** from the sources in spec section 8, named `cover.png`, `1.png`, `2.png`. Khelar Jhuli's cover must be at least 1920 px wide: capture the Sort board from the live game at 1440 x 900 and 2x. Capture Systemix, DropGrid and GuliBatto the same way. Look at each image before adding it: real product screens only, no private data.
- [ ] **Step 4: Write `projects.ts`,** then move the README generator and terminal onto it. A project without `repo` links to its first `links` entry.
- [ ] **Step 5: Run `pnpm test` and `pnpm readme`.** Expected: tests pass; the README lists seven projects and has no `github.com/shahadathhs/khelar-jhuli`.
- [ ] **Step 6: Commit** `feat(work): add typed project content and screenshots`

---

### Task 3: Navbar, footer and page shell

**Files:**

- Create: `src/components/layout/{Navbar,Footer,PageHeader}.tsx`, `tests/navigation.test.ts`
- Modify: `src/constant/navigationLinks.ts`, `src/context/ui-context.tsx`, `src/components/interactive/Terminal.tsx`, `src/app/page.tsx`, `src/app/layout.tsx`, `src/app/{not-found,error,loading}.tsx`

**Interfaces:**

- Produces: `NAV_ITEMS: { label: string; href: string }[]`; `isActive(pathname: string, href: string): boolean`; `<PageHeader title intro? />` (renders the page's only `h1`); `useUI(): { terminalOpen: boolean; openTerminal(): void; closeTerminal(): void }`.

- [ ] **Step 1: Write the failing test** in `tests/navigation.test.ts`

```ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { NAV_ITEMS, isActive } from '../src/constant/navigationLinks';

test('navbar items', () => {
  assert.deepEqual(
    NAV_ITEMS.map((i) => i.href),
    ['/work', '/experience', '/writing', '/about', '/contact'],
  );
});

test('a project page marks Work, and similar names do not', () => {
  assert.equal(isActive('/work/adda', '/work'), true);
  assert.equal(isActive('/workshop', '/work'), false);
  assert.equal(isActive('/', '/work'), false);
});
```

- [ ] **Step 2: Run it.** Expected: FAIL.
- [ ] **Step 3: Build the navbar.** "Sajib." links home, Contact is a button, and the current page has `aria-current="page"`. It hides on scroll down after 80 px and returns on scroll up **or when anything inside it receives focus**. Below 760 px the links move into a menu using the installed Radix dialog, which closes on selection, Escape and page change.
- [ ] **Step 4: Build the footer** with the links in spec section 2 and a "Terminal" button calling `openTerminal`. Add a "Skip to content" link to `#main` in the layout.
- [ ] **Step 5: Reduce `ui-context` to terminal state.** Remove Dock, AssistiveButton, Pet, PetPanel, SectionBackground and Spotlight from the layout. Restyle 404, error and loading in plain copy; drop the `metadata` export from `error.tsx`, which is a client component. The old home sections depend on the removed state, so `page.tsx` becomes a temporary `PageHeader` with the new headline until Task 7. Until then the terminal ignores `open` and `pet`.
- [ ] **Step 6: Check in the browser** at 375, 768 and 1280 px: Tab from the top reaches the skip link first; the phone menu traps focus while open and returns it on close.
- [ ] **Step 7: Run all checks and commit** `feat(layout): replace dock with navbar and footer`

---

### Task 4: Work and project pages

**Files:**

- Create: `src/app/work/page.tsx`, `src/app/work/[slug]/page.tsx`, `src/components/work/{ProjectCard,FeaturedProject,ProjectFacts}.tsx`
- Modify: `src/app/sitemap.ts`, `tests/site.check.ts`

**Interfaces:**

- Consumes: Task 2 content, `PageHeader`, `pageMetadata`.
- Produces: `<ProjectCard project: Project />`, `<FeaturedProject project: Project />`, `<ProjectFacts project: Project />`.

- [ ] **Step 1: Extend `site.check.ts` (failing).** Add `/work` ("Khelar Jhuli") and `/work/<slug>` for all seven (each summary). Assert that `/work/nope` returns 404, that `sitemap.xml` contains every page and no `#`, and that every internal `href` found on the pages returns 200.
- [ ] **Step 2: Run it against a build.** Expected: FAIL on `/work`.
- [ ] **Step 3: Build `/work`:** Khelar Jhuli full width, then two columns (one below 760 px). Cards show at most five technologies.
- [ ] **Step 4: Build `/work/[slug]`** with `generateStaticParams`, `dynamicParams = false` and the section order in spec section 2. Skip any section whose field is missing. The cover uses `next/image` with `priority`, and is also the share image.
- [ ] **Step 5: Generate the sitemap** from the static pages and `projects`.
- [ ] **Step 6: Run all checks and `check:site`.** Expected: pass.
- [ ] **Step 7: Commit** `feat(work): add work grid and project pages`

---

### Task 5: Experience, About and Contact

**Files:**

- Create: `src/app/{experience,about,contact}/page.tsx`, `tests/copy.test.ts`
- Modify: `src/constant/{experienceData,aboutMe,heroData}.ts`, `src/components/home/GithubSection.tsx` (move to `src/components/about/GithubActivity.tsx`), `tests/site.check.ts`

**Copy, exact:**

- **Digital Pylot**
  - Build backend services for a CRM and CMS platform in Node.js and FastAPI, on PostgreSQL and MongoDB.
  - Shipped a RAG chatbot with tool calling and document retrieval, from backend to deployment.
  - Built a CMS where admins change themes, layouts and pages without a code change.
  - Set up and run production on Linux: Nginx, SSL, Docker, CI/CD and monitoring.
- **Softvence Agency**
  - Built the payment engine: subscriptions, promo codes and rule-based automated payouts.
  - Built real-time logistics tracking with multi-party routing that adapts to weather.
  - Built scheduling, clock-in and payroll workflows that work across time zones.
  - Worked directly with clients to turn requirements into features and trace production issues.
- **Monster Studio**
  - Built and maintained features across a monorepo of 20+ production websites.
  - Built a document assistant that answers from retrieved content.
  - Built CMS features and internal tools on third-party APIs, including YouTube.
  - Led code reviews for the frontend team and added automated tests.
- **About, paragraph 1:** I'm a full stack engineer in Dhaka with a backend focus. I design APIs around what the interface needs, then build both sides.
- **About, paragraph 2:** I also run what I build: Docker, CI/CD, Linux servers behind Nginx or Caddy, and the databases underneath. I like systems that are simple to deploy and easy to debug.
- **Contact title:** Have a role or a product in mind? **Intro:** Email is the best way to reach me. I'm based in Dhaka (GMT+6) and open to full stack and backend roles.

- [ ] **Step 1: Write the failing test** in `tests/copy.test.ts`

```ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { experienceData } from '../src/constant/experienceData';
import { aboutParagraphs } from '../src/constant/aboutMe';
import { heroData } from '../src/constant/heroData';
import { projects } from '../src/constant/projects';

const all = JSON.stringify([
  experienceData,
  aboutParagraphs,
  heroData,
  projects,
]);

test('voice rules', () => {
  assert.doesNotMatch(
    all,
    /passionate|coming soon|2am|midnight|honest|on time|turnaround|with the help of AI|AI-assisted/i,
  );
});

test('hero copy', () => {
  assert.equal(
    heroData.headline,
    'I build the product, the backend behind it, and the servers it runs on.',
  );
});
```

- [ ] **Step 2: Run it.** Expected: FAIL.
- [ ] **Step 3: Rewrite the content files.** `heroData` becomes `{ name, role, location, availability, headline, intro, resumeLink, githubLink }` with the headline and intro from spec section 2 and `availability` "Open to full stack and backend roles". Update the README generator and `neofetchStats` for the removed fields.
- [ ] **Step 4: Build the three pages.** Skills is a grouped plain list. GitHub activity keeps its data source and hides itself if loading fails. Contact shows the email as text with a copy button as well as a `mailto:` link.
- [ ] **Step 5: Add the pages to `site.check.ts`,** run all checks, commit `feat(pages): add experience, about and contact`

---

### Task 6: Writing

**Files:**

- Create: `src/app/writing/page.tsx`, `tests/medium.test.ts`
- Modify: `src/services/medium-service.ts`, `tests/site.check.ts`
- Delete: `src/app/api/medium/route.ts`, the client fetch and browser cache in `medium-service.ts`

**Interfaces:**

- Produces: `getMediumPosts(fetcher?: typeof fetch): Promise<MediumPost[]>`. Never throws; returns `[]` on any failure. At most five posts. Refreshed hourly with `next: { revalidate: 3600 }`, 5-second timeout.

- [ ] **Step 1: Write the failing test** in `tests/medium.test.ts`

```ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { getMediumPosts } from '../src/services/medium-service';

const reply = (body: string, status = 200) =>
  (async () => new Response(body, { status })) as unknown as typeof fetch;
const item = (n: number) =>
  `<item><title><![CDATA[Post ${n}]]></title><link>https://medium.com/p/${n}?source=rss</link><pubDate>Tue, 01 Dec 2026 10:00:00 GMT</pubDate></item>`;

test('reads posts, newest five, tracking removed', async () => {
  const posts = await getMediumPosts(
    reply([1, 2, 3, 4, 5, 6].map(item).join('')),
  );
  assert.equal(posts.length, 5);
  assert.equal(posts[0].link, 'https://medium.com/p/1');
});

test('every failure gives an empty list', async () => {
  assert.deepEqual(await getMediumPosts(reply('nope', 500)), []);
  assert.deepEqual(await getMediumPosts(reply('<html>blocked</html>')), []);
  const down = (async () => {
    throw new Error('offline');
  }) as unknown as typeof fetch;
  assert.deepEqual(await getMediumPosts(down), []);
});

test('posts that are not https links are dropped', async () => {
  const bad = item(1).replace('https://medium.com/p/1', 'javascript:alert(1)');
  assert.deepEqual(await getMediumPosts(reply(bad)), []);
});
```

- [ ] **Step 2: Run it.** Expected: FAIL.
- [ ] **Step 3: Implement `getMediumPosts`** using the existing `parseMediumRss`, then build the page: title, date, excerpt, link. When the list is empty, show "Read my articles on Medium" linking to the profile.
- [ ] **Step 4: Add `/writing` ("Writing") to `site.check.ts`,** run all checks, commit `feat(writing): render medium articles on the server`

---

### Task 7: Home, old links and terminal

**Files:**

- Create: `src/lib/legacy-hash.ts`, `src/components/layout/LegacyHash.tsx`, `tests/legacy-hash.test.ts`, `tests/shell.test.ts`
- Modify: `src/app/page.tsx`, `src/lib/portfolio-shell.ts`, `src/components/interactive/Terminal.tsx`, `src/app/manifest.ts`
- Delete: `src/constant/sections.ts`

**Interfaces:**

- Produces: `legacyPath(hash: string): string | null`; `ShellResult.navigate?: string` (now a path). `ShellResult.openPet` is removed.

- [ ] **Step 1: Write the failing tests**

```ts
// tests/legacy-hash.test.ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { legacyPath } from '../src/lib/legacy-hash';

test('old section links', () => {
  const map = {
    '#about': '/about',
    '#skills': '/about',
    '#github': '/about',
    '#experience': '/experience',
    '#projects': '/work',
    '#blogs': '/writing',
    '#contact': '/contact',
  };
  for (const [hash, path] of Object.entries(map))
    assert.equal(legacyPath(hash), path);
  for (const other of ['', '#', '#hero', '#nope', '#constructor'])
    assert.equal(legacyPath(other), null);
});
```

```ts
// tests/shell.test.ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { COMMANDS, HOME, runCommand } from '../src/lib/portfolio-shell';

test('open goes to pages and projects', () => {
  assert.equal(runCommand('open work', HOME).navigate, '/work');
  assert.equal(runCommand('open projects', HOME).navigate, '/work');
  assert.equal(runCommand('open home', HOME).navigate, '/');
  assert.equal(runCommand('open adda', HOME).navigate, '/work/adda');
  assert.equal(runCommand('open nope', HOME).navigate, undefined);
});

test('pet is gone, private repo is not linked', () => {
  assert.ok(!(COMMANDS as readonly string[]).includes('pet'));
  assert.doesNotMatch(
    JSON.stringify(runCommand('projects', HOME)),
    /shahadathhs\/khelar-jhuli/,
  );
});
```

- [ ] **Step 2: Run them.** Expected: FAIL.
- [ ] **Step 3: Implement both.** `LegacyHash` runs on Home only and uses `router.replace`, so Back is not trapped. The terminal uses `router.push` and closes. Update the manifest shortcuts to real pages.
- [ ] **Step 4: Build Home** in spec section 2 order with a plain static hero (`section#hero` and `section#featured`, which Task 9 enhances). "How I run things" has four short items: Deploy (Docker, GitHub Actions), Serve (Nginx, Caddy), Store (PostgreSQL, MongoDB, Redis), Watch (monitoring and logs).
- [ ] **Step 5: Run all checks and commit** `feat(home): build the new home page and keep old links working`

**The site is complete here.** Show Sajib before starting motion.

---

### Task 8: Scroll motion

**Files:**

- Create: `src/components/motion/{SmoothScroll,RiseHeading,BrightenText,TiltImage,StackCards}.tsx`, `src/components/scene/timeline.ts`, `tests/timeline.test.ts`
- Modify: `package.json` (add `lenis`), `next.config.ts`, layout, Home, Work and Experience pages

**Interfaces:**

- Produces: `stackPose(p: number): { open; turn; leave; labels; heroOut; workIn }` (all numbers 0-1); `scrollProgress(top: number, height: number, viewport: number): number`.

- [ ] **Step 1: Write the failing test** in `tests/timeline.test.ts`

```ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { scrollProgress, stackPose } from '../src/components/scene/timeline';

test('start, open and end poses', () => {
  assert.deepEqual(stackPose(0), {
    open: 0,
    turn: 0,
    leave: 0,
    labels: 0,
    heroOut: 0,
    workIn: 0,
  });
  const mid = stackPose(0.5);
  assert.equal(mid.open, 1);
  assert.equal(mid.labels, 1);
  assert.equal(mid.turn, 0);
  assert.deepEqual(stackPose(1), {
    open: 1,
    turn: 1,
    leave: 1,
    labels: 0,
    heroOut: 1,
    workIn: 1,
  });
});

test('the two texts are never both readable', () => {
  for (let p = 0; p <= 1; p += 0.01) {
    const { heroOut, workIn } = stackPose(p);
    assert.ok(Math.min(1 - heroOut, workIn) < 0.25, `overlap at ${p}`);
  }
});

test('progress is clamped and safe', () => {
  assert.equal(scrollProgress(100, 2160, 800), 0);
  assert.equal(scrollProgress(-680, 2160, 800), 0.5);
  assert.equal(scrollProgress(-9999, 2160, 800), 1);
  assert.equal(scrollProgress(0, 800, 800), 0);
});
```

- [ ] **Step 2: Run it.** Expected: FAIL.
- [ ] **Step 3: Implement `timeline.ts`** with the prototype's eased ranges: open 0.06-0.42, labels in 0.30-0.44 and out 0.58-0.66, leave 0.60-0.84, turn 0.62-0.92, heroOut 0.56-0.68, workIn 0.66-0.80.
- [ ] **Step 4: Build the motion components.** Each renders its full content in HTML, and does nothing under reduced motion.
  - `SmoothScroll`: Lenis in the layout; stopped while the menu or terminal is open; anchor links and page changes still work.
  - `RiseHeading`: words rise once, 45 ms apart; a screen reader reads one sentence.
  - `BrightenText`: dim text never below 4.5:1 contrast.
  - `TiltImage`: up to 6 degrees, hover-capable devices only.
  - `StackCards`: `position: sticky`; not used when a card is taller than the screen.
- [ ] **Step 5: Card to project page transition.** Turn on `experimental.viewTransition` and share a name between the card image and the cover. If the installed Next.js cannot do this reliably, leave it out and tell Sajib; pages must still open normally.
- [ ] **Step 6: Check** with reduced motion on and off, then run all checks and commit `feat(motion): add scroll motion`

---

### Task 9: The stack scene

**Files:**

- Create: `src/components/scene/stack-scene.ts`, `src/components/scene/StackHero.tsx`
- Modify: `package.json` (add `three`, `@types/three`), `src/app/page.tsx`

**Interfaces:**

- Consumes: `stackPose`, `scrollProgress`, `getProject('khelar-jhuli')`.
- Produces: `createStackScene(o: { canvas: HTMLCanvasElement; texture: string; phone: boolean; onLabels(l: { x: number; y: number; opacity: number }[]): void; onLost(): void }): { setProgress(p: number): void; setPointer(x: number, y: number): void; resize(): void; start(): void; stop(): void; dispose(): void }`. Throws if WebGL is unavailable.

- [ ] **Step 1: Port the scene** from `stack.js.txt` into `createStackScene`. Keep its geometry, materials, lights, camera, layout numbers and pulse timing: that is the look Sajib approved. Page text, labels and scroll reading move to `StackHero`.
- [ ] **Step 2: Build `StackHero`** around the existing hero and featured content.
  - The server renders the plain layout from Task 7. Only after the scene has drawn its first frame does it switch to the pinned layout (`270vh` stage, `100svh` pinned area).
  - Import the scene with `import()` after the page is idle. The import, the constructor and `onLost` all fall back to the plain layout.
  - Reduced motion, a viewport under 560 px tall, or hero text taller than its space: keep the plain layout and do not load Three.js.
  - The hidden text panel is `inert` as well as invisible.
  - Set progress straight from the scroll position on load and resize; smooth it only while scrolling.
  - Stop drawing when off screen or in a background tab. Dispose of everything on leaving the page.
- [ ] **Step 3: Verify each case in the browser and note the result:**

| Case                                               | Expected                                 |
| -------------------------------------------------- | ---------------------------------------- |
| Scroll through at 1280, 768 and 375 px             | Matches the prototype                    |
| Switch to the pinned layout while already scrolled | No visible jump                          |
| Refresh at the middle and the end                  | Correct pose at once                     |
| Open a project, press Back                         | Correct pose, no second canvas           |
| `getContext` returns null                          | Plain layout, all content visible        |
| `WEBGL_lose_context`                               | Plain layout, all content visible        |
| Three.js file blocked                              | Plain layout, all content visible        |
| Reduced motion                                     | Plain layout, Three.js not requested     |
| 812 x 375 landscape, and 200% text zoom            | Plain layout, nothing overlaps           |
| Tab through from the top                           | Khelar Jhuli links skipped until visible |

- [ ] **Step 4: Run all checks and `check:site`.** Both headings must be in the raw HTML. Commit `feat(home): add the 3D stack scene`
- [ ] **Step 5: Ask Sajib to try it** on his Mac and an Android phone. The test browser cannot measure smoothness.

---

### Task 10: The plaque wall

**Files:**

- Create: `src/components/scene/plaque-scene.ts`, `src/components/scene/PlaqueWall.tsx`, `tests/plaques.test.ts`
- Modify: `src/app/work/[slug]/page.tsx` (Khelar Jhuli only)

**Interfaces:**

- Produces: `plaquePose(index: number, total: number, p: number): number` (0 = away, 1 = set).

- [ ] **Step 1: Write the failing test**

```ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { plaquePose } from '../src/components/scene/plaque-scene';

test('plaques set in order and all finish', () => {
  for (let i = 0; i < 120; i++) {
    assert.equal(plaquePose(i, 120, 0), 0);
    assert.equal(plaquePose(i, 120, 1), 1);
  }
  assert.ok(plaquePose(0, 120, 0.4) > plaquePose(119, 120, 0.4));
});
```

- [ ] **Step 2: Run it.** Expected: FAIL.
- [ ] **Step 3: Build the scene:** a 10 x 12 wall as one instanced mesh with slightly uneven clay tiles, in the colours of the wall on `web.khelarjhuli.com`. Tiles fly in from the front and set from the bottom row up. It sits between "What I built" and "Engineering decisions", scrolls with the page and is not pinned.
- [ ] **Step 4: Reuse Task 9's rules** for loading, fallback, off-screen stopping and disposal. If that repeats code, move it into `src/components/scene/use-scene.ts`. The fallback is the `web-wall.png` screenshot.
- [ ] **Step 5: Repeat the failure, reduced-motion and Back checks from Task 9,** run all checks, commit `feat(work): add the plaque wall`

---

### Task 11: Clean up and final checks

**Files:**

- Delete: `src/components/interactive/*` except `Terminal.tsx`, `src/components/{home,card,skeleton}`, `src/lib/sound.ts`, `public/bg-*.mp4`, `public/bg-poster.jpg`, unused `src/components/ui/*`
- Modify: `package.json`, `src/services/github-service.ts` (keep only the stats code), `README.md` (regenerated)

- [ ] **Step 1: Delete unused files,** confirming each with `grep -rn "<name>" src scripts` first. Remove each dependency with no remaining import; keep build and lint tools.
- [ ] **Step 2: Clean install and full run:** `pnpm install --frozen-lockfile && pnpm lint && pnpm exec tsc --noEmit && pnpm test && pnpm build`. Expected: all pass.
- [ ] **Step 3: Run `check:site`,** then request every external link once. Expected: no 404. LinkedIn, X and LeetCode may refuse automated requests; check those by hand.
- [ ] **Step 4: Check every page** at 375, 768 and 1280 px for sideways scrolling, and by keyboard.
- [ ] **Step 5: Run Lighthouse** on the production build, mobile. Targets: accessibility and SEO 95+ on every page; performance 80+ on Home and Khelar Jhuli, 90+ elsewhere. Report the real numbers, including misses.
- [ ] **Step 6: Regenerate the README, commit** `chore: remove the old one-page site`
- [ ] **Step 7: Hand over to Sajib** with the results and this list. Nothing goes live until he says so.
  - Read every sentence and correct anything he could not defend.
  - Confirm the four Khelar Jhuli decisions may be published.
  - Test both scenes on a real Android phone.
  - Add `www.shahadathhs.bd` in Vercel.
  - Update the portfolio link in the resume.
