# Multipage portfolio: design

**Date:** 26 December 2026
**Status:** approved by Sajib on 26 December 2026, after trying the scene prototype. No site code has been written.
**Branch:** `dev`

Items marked **(my call)** were not discussed. Change any of them.

## 1. Why

The current site lists what Sajib built but does not show it. Projects have no
images, the main buttons lead away from the site, and the terminal styling
competes with the work.

The new site should make one thing clear within a minute: **Sajib builds the
product, the backend behind it, and the servers it runs on.**

It is aimed first at people hiring for full stack and product engineering
roles **(my call)**. Client-facing roles and freelance clients come second.

### Goals

- Real pages with a navbar.
- Every project has an image, a clear summary and its own page.
- Khelar Jhuli leads.
- Deployment and operations are visible, not one line in a skills list.
- Text is easy to read on any screen.
- The first visit leaves an impression, through scroll motion and one real 3D scene.
- `shahadathhs.bd` is the main address.

### Not in this version

- Company case studies. They follow when Sajib has the details.
- A CMS, a contact form, a booking system or a blog hosted here.
- A Bangla version.

### What would make it a failure

- It reads like a copy of saadsrabon.com.
- It reads like a "vibe coder" page: AI disclaimers, buzzwords or jokes.
- It contains a claim Sajib could not explain in an interview.
- It has empty or "coming soon" pages.
- The animation is what people remember instead of the work, or makes the site slow.

## 2. Pages

| Address        | Purpose                                    |
| -------------- | ------------------------------------------ |
| `/`            | Who he is, the best work, how to reach him |
| `/work`        | All projects                               |
| `/work/[slug]` | One project in depth                       |
| `/experience`  | Three jobs                                 |
| `/writing`     | Medium articles                            |
| `/about`       | Short story, skills, GitHub activity       |
| `/contact`     | Email, resume, social links                |

### Navbar

```text
Desktop:  Sajib.     Work   Experience   Writing   About     [Contact]
Phone:    Sajib.                                   [Contact]  [Menu]
```

- Stays at the top while scrolling and marks the current page. A project page
  marks Work.
- Works by keyboard, with a "Skip to content" link.
- The phone menu closes on selection, on Escape and on page change.

### Footer

Email, GitHub, LinkedIn, X, Medium, LeetCode, resume, and a small "Terminal"
link.

### Home

```text
Full stack engineer · Dhaka, Bangladesh

I build the product, the backend behind it,
and the servers it runs on.

I work across frontend, APIs, data and infrastructure, on CRM
platforms, payments, logistics, real-time systems and my own products.

[View my work]  [Get in touch]        Open to full stack and backend roles

------------------------------------------------------------
KHELAR JHULI                                [ large screenshot ]
Six puzzle games, one shared world.
On the web and Android.
[Read the case study]  [Play it]
------------------------------------------------------------
[ ADDA ]        [ Systemix ]        [ Voice Studio ]
                                              All work ->
------------------------------------------------------------
Experience: company, role and dates, one line each
------------------------------------------------------------
How I run things: deploy, serve, store, observe
------------------------------------------------------------
Have a role or a product in mind?   [Get in touch]
```

### Work

Khelar Jhuli is full width, then a two-column grid (one column on phones).
Each card has a screenshot, name, one-line summary, type, up to five
technologies and a link to its page. No filters or pagination: seven projects
fit on one page.

Order: Khelar Jhuli, ADDA, Systemix, Voice Studio, Algomind, DropGrid,
GuliBatto.

### Project page

1. Name, one-line summary, links and main screenshot
2. Facts: role, type, platforms, status, stack
3. The problem
4. What I built
5. Engineering decisions: two to four, each with its reason
6. How it runs
7. More screenshots
8. Next project

A section with nothing true to say is left out.

### Experience

The three jobs in [experienceData.ts](../../../src/constant/experienceData.ts),
rewritten as short factual bullets. Each job has room for case study links
later, shown only once one exists.

### Writing

Title, date, short excerpt and link for each article in the Medium feed, which
currently returns the latest five. Loaded on the server and refreshed hourly. If
Medium is unavailable, the page shows a link to the profile instead of an error.

### About

Two short paragraphs, skills as a plain grouped list, and the existing GitHub
activity chart.

## 3. Voice

Confident, short and technical. Name the product, the hard part and the result.

- No jokes, no "passionate developer", no AI disclaimers.
- No numbers without a source.
- Godot appears in the stack of the projects that use it, not as a headline skill.

| Now                                                             | New                                                                                      |
| --------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| "a platform-level payment engine... moving real money, on time" | "Built the payment engine: subscriptions, promo codes and rule-based automated payouts." |
| "cutting content-ops turnaround to minutes"                     | "Built a CMS where admins change themes, layouts and pages without a code change."       |
| "kept the microservices honest"                                 | "Set up and ran production on Linux: Nginx, SSL, CI/CD and monitoring."                  |

## 4. Khelar Jhuli page

**Summary:** Six puzzle games, one shared world. On the web and Android.

**Intro:** An offline-first game platform with accounts, progress sync, daily
puzzles and a shared economy. I designed and built the game, API, website and
admin dashboard, and I run the production server.

**Engineering decisions:**

- **Offline first, then sync.** The game is fully playable without a network.
  A guest's progress is merged into their account at sign-in, never replaced.
- **The server checks results.** It replays a player's moves using the game's
  own rules, so there is no second copy of the rules to maintain.
- **One codebase, two layouts.** Web and Android share the game. Computers get
  a desktop layout with keyboard controls; phones get a touch layout.
- **One set of design tokens.** Colours and sizes for the game, site and admin
  come from the same source.

**How it runs:** one Ubuntu server. Caddy in front, the API, site and admin
under PM2, PostgreSQL and Redis in Docker, deployed with one command.

**Stack:** Godot, NestJS, Prisma, PostgreSQL, Redis, Next.js, Docker, Caddy

**Status:** live on the web, with an Android APK to download. Not on Google
Play yet.

**Links:** play (`khelarjhuli.com`), website (`web.khelarjhuli.com`). The
repository is private, so there is **no GitHub link**.

**Left out:** level counts, because the live site and README disagree about
Program (40 against 21 built), and user numbers, because none are known.

## 5. Look

Clean and readable like saadsrabon.com, with the energy of md-morshed.vercel.app,
and recognisably different from both.

- **Type:** IBM Plex Sans for text and headings. IBM Plex Mono, already used on
  the site, stays for small labels, dates and technology names. **(my call)**
- **Colour:** one dark theme: near-black background, off-white text and one
  green accent. It gives the 3D scene depth and light, and avoids designing the
  scene twice. **(my call)**
- **Layout:** screenshots carry the page. Solid backgrounds and thin borders.
- **Motion:** see section 6.

### Removed

Dock, 1-8 shortcuts, floating "+" button, pet, video backgrounds, spotlight,
sounds and the typewriter effect. The three videos are about 16 MB in total.

### Kept

The terminal opens only from the footer. Its `open` command goes to the new
pages, `projects` lists the new project pages, and pet commands are removed.

## 6. Motion and 3D

Reference: md-morshed.vercel.app. What works there is the moving background, the
headline arriving word by word, paragraphs that light up as you scroll, stacking
experience cards and smooth scrolling. We use the same kind of energy, built
around an idea that belongs to Sajib.

### The signature scene: the stack

A real 3D object in the Home hero that shows the headline: the product, the
backend behind it, and the servers it runs on.

```text
  At the top            While scrolling              At the end

   _________            _____________  Product       Product layer turns to
  /________/|          /____________/                face the visitor and
  |________|/           _____________  API           becomes the Khelar Jhuli
                       /____________/                screenshot below
  one solid block       _____________  Data
  turning slowly       /____________/
                        _____________  Server
                       /____________/
```

- It starts as one solid block that leans slightly towards the pointer.
- Scrolling separates it into four labelled layers: Product, API, Data, Server.
  Light pulses travel between them like requests.
- The Product layer then turns to face the visitor and becomes the Khelar Jhuli
  screenshot, leading straight into the work.
- The hero stays in place for about one and a half extra screens of scrolling,
  no more.

### Scroll motion elsewhere

| Where                | Effect                                                                  |
| -------------------- | ----------------------------------------------------------------------- |
| Headings             | Words rise into place once                                              |
| Home intro           | Text brightens line by line while scrolling                             |
| Project cards        | Screenshots tilt in 3D towards the pointer and drift slightly on scroll |
| Work to project page | The card's screenshot grows into the page's main image                  |
| Khelar Jhuli page    | Clay plaques fly in and set into a wall as you scroll, echoing the game |
| Experience           | Job cards stack over each other                                         |
| Navbar               | Hides on scroll down, returns on scroll up                              |

Writing and Contact get only the heading effect, so they stay quick to use.

### Rules

- **The text is real HTML** and readable before any animation loads.
- **The 3D loads after the text**, only on pages that use it. A still image
  holds its place.
- **Phones** get a lighter scene: fewer details, no pointer effects. Weak
  devices and browsers without WebGL keep the still image.
- **Reduced motion** turns off the 3D movement, smooth scrolling and pinning.
- **Nothing traps the visitor.** Scrolling always moves the page, and the
  buttons are usable from the start.
- The scene stops drawing when off screen.

### Tools

- **Three.js** for the stack and plaque wall. New. Used directly rather than
  through React Three Fiber, because the approved prototype already works that
  way and the extra library would add weight without adding anything visible.
- **Motion** for scroll effects. Already installed.
- **Lenis** for smooth scrolling. New, small.

CSS-only 3D was considered: lighter, but without real light and depth, which is
where the impression comes from. GSAP was considered: capable, but Motion
already covers these effects.

## 7. Approaches considered

| Approach                                             | Good                                                                                           | Bad                                       |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------- |
| **A. Typed content files in the repo (recommended)** | Matches how the site works now, checks missing fields at build time, one source for every page | Editing text means a commit               |
| B. MDX file per project                              | Better for long articles                                                                       | Extra tooling, less consistent pages      |
| C. CMS                                               | Edit without code                                                                              | Another service to run for seven projects |

**A** is recommended. If a case study outgrows it, that page can move to MDX.

## 8. How it is built

- **Project content** lives in one typed file. Work, Home, project pages, the
  sitemap, the terminal and the README generator all read from it.
- **Project text no longer comes from GitHub.** Summaries are written by hand,
  so GitHub limits cannot blank out a card. Stars and forks are dropped, since
  the counts are low and add nothing. **(my call)**
- **Pages render on the server.** Browser code is limited to the navbar,
  terminal, GitHub chart, motion and 3D scenes.
- **Unknown project addresses** show the 404 page.
- **The README generator** (`pnpm readme`) must handle a project with no public
  repository. Today it assumes each project has one.

### Screenshots

Stored in `public/work/<slug>/`, optimised by Next.js, each with alt text.

| Project                       | Source                                                    |
| ----------------------------- | --------------------------------------------------------- |
| Khelar Jhuli                  | `docs/screenshots` in its repo                            |
| ADDA                          | `site/public/screens` in its repo, real app captures only |
| Algomind                      | `docs/assets/screens` in its repo                         |
| Voice Studio                  | `docs/screenshots` in its repo                            |
| Systemix, DropGrid, GuliBatto | New captures of the live sites                            |

Design mockups are not presented as product screenshots.

### Addresses and search

- One site address setting, `https://shahadathhs.bd`, used everywhere the old
  one is hardcoded: metadata, sitemap, robots, share image, terminal, Medium
  request and README generator.
- The sitemap lists real pages. Each page has its own title, description and
  canonical address; project pages use their screenshot when shared.
- `shahadathhs.vercel.app` redirects permanently to the same path on the new
  address.
- Structured data stays as proper JSON-LD. The duplicate copies currently
  printed as `<meta>` tags are removed.
- Old links keep working. The part after `#` never reaches the server, so the
  home page handles these in the browser:

| Old                               | New           |
| --------------------------------- | ------------- |
| `/#about`, `/#skills`, `/#github` | `/about`      |
| `/#experience`                    | `/experience` |
| `/#projects`                      | `/work`       |
| `/#blogs`                         | `/writing`    |
| `/#contact`                       | `/contact`    |

## 9. Order of work

1. Throwaway prototype of the stack scene, to approve the feel (done, kept in
   `docs/superpowers/prototypes/stack`)
2. Site address, content file, colours and type
3. Navbar, footer and page shell
4. Work and project pages, starting with Khelar Jhuli
5. Home
6. Experience, Writing, About, Contact
7. Scroll motion, the stack scene, then the plaque wall
8. Terminal, README generator and old links
9. Remove unused components, videos and packages
10. Checks

The site is complete without step 7, so motion can be tuned or cut without
breaking a page.

Everything stays on `dev`. `main` is untouched until Sajib approves the result.

## 10. Done when

- Lint, type check and production build pass.
- Every page works at 375, 768 and 1280 px with no sideways scrolling.
- The navbar, phone menu and terminal work by keyboard.
- Every internal, demo and old `#` link reaches the right place.
- Page text is present in the HTML before scripts run.
- Lighthouse on the production build, mobile: 95+ accessibility and SEO on
  every page. Performance 90+ on pages without 3D, 80+ on Home and Khelar Jhuli.
- The scenes run smoothly on a mid-range Android phone. Sajib checks this on a
  real device.
- With reduced motion on, or WebGL off, every page is still complete.
- Sajib has read every sentence and can defend it.

The repo has no test runner. Logic is tested with Node's built-in one through
`tsx`, which is already installed; looks and motion are checked in a browser.
**(my call)**

## 11. Needed from Sajib

**Before launch**

- Add `www.shahadathhs.bd` to the Vercel project. It currently shows a
  certificate warning.
- Confirm the four Khelar Jhuli engineering decisions are accurate and fine to
  publish, since its repository is private.
- Update the portfolio link in the resume.

**Later, not blocking**

- Details for the payment engine, logistics tracking, RAG chatbot and timezone
  stories.
- The correct number of Program levels.
