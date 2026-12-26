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
  /** Full URL, public repositories only. */
  repo?: string;
  cover: Shot;
  shots: Shot[];
  problem?: string;
  built: string[];
  decisions?: { title: string; body: string }[];
  runs?: string;
};

const wide = (src: string, alt: string): Shot => ({
  src: `/work/${src}`,
  alt,
  width: 2400,
  height: 1500,
});

const phone = (src: string, alt: string): Shot => ({
  src: `/work/${src}`,
  alt,
  width: 390,
  height: 844,
});

const role = 'Design and engineering';
const github = (repo: string) => `https://github.com/shahadathhs/${repo}`;

/** All project content, in display order. */
export const projects: Project[] = [
  {
    slug: 'khelar-jhuli',
    name: 'Khelar Jhuli',
    kind: 'Game platform',
    summary: 'Six puzzle games, one shared world. On the web and Android.',
    intro:
      'An offline-first game platform with accounts, progress sync, daily puzzles and a shared economy. I designed and built the game, API, website and admin dashboard, and I run the production server.',
    role,
    platforms: ['Web', 'Android'],
    status:
      'Live on the web, with an Android APK to download. Not on Google Play yet.',
    stack: [
      'Godot',
      'NestJS',
      'Prisma',
      'PostgreSQL',
      'Redis',
      'Next.js',
      'Docker',
      'Caddy',
    ],
    links: [
      { label: 'Play it', href: 'https://khelarjhuli.com/' },
      { label: 'Website', href: 'https://web.khelarjhuli.com/' },
    ],
    cover: wide(
      'khelar-jhuli/cover.jpg',
      'The Sort game: coloured tiles in stacks on a clay wall',
    ),
    shots: [
      wide(
        'khelar-jhuli/arrow-escape.jpg',
        'The Arrow escape game: a board crowded with arrows',
      ),
      wide(
        'khelar-jhuli/block-fit.jpg',
        'A Block fit lesson with a nearly full board',
      ),
      wide(
        'khelar-jhuli/website.jpg',
        'The website, with the wall that fills as levels are cleared',
      ),
      phone(
        'khelar-jhuli/home.png',
        'The home screen on a phone, with the wall and the next level',
      ),
      phone(
        'khelar-jhuli/today.png',
        'The Today screen on a phone, with the streak and daily puzzles',
      ),
    ],
    built: [
      'Six puzzle games sharing one wallet, streak and wall',
      'Accounts, progress sync and daily puzzles',
      'A website in English and Bangla',
      'An admin dashboard',
      'Production hosting and one-command deployment',
    ],
    decisions: [
      {
        title: 'Offline first, then sync',
        body: "The game is fully playable without a network. A guest's progress is merged into their account at sign-in, never replaced.",
      },
      {
        title: 'The server checks results',
        body: "It replays a player's moves using the game's own rules, so there is no second copy of the rules to maintain.",
      },
      {
        title: 'One codebase, two layouts',
        body: 'Web and Android share the game. Computers get a desktop layout with keyboard controls; phones get a touch layout.',
      },
      {
        title: 'One set of design tokens',
        body: 'Colours and sizes for the game, site and admin come from the same source.',
      },
    ],
    runs: 'One Ubuntu server. Caddy in front, the API, site and admin under PM2, PostgreSQL and Redis in Docker, deployed with one command.',
  },
  {
    slug: 'adda',
    name: 'ADDA',
    kind: 'Live streaming',
    summary:
      'Self-hosted live streaming with real-time chat and automatic recording.',
    intro:
      'A live-streaming platform you install on your own server. Stream from OBS, and viewers watch and chat in the browser while every broadcast is recorded.',
    role,
    platforms: ['Web', 'Self-hosted'],
    status: 'Open source.',
    stack: [
      'FastAPI',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Redis',
      'MediaMTX',
      'Docker',
    ],
    links: [{ label: 'Website', href: 'https://getadda.vercel.app/' }],
    repo: github('adda'),
    cover: {
      ...wide('adda/cover.jpg', 'A grid of uploaded videos with filters'),
      width: 1440,
      height: 900,
    },
    shots: [
      {
        ...wide(
          'adda/watch.jpg',
          'The watch page, with a video player and more from the channel',
        ),
        width: 1440,
        height: 900,
      },
    ],
    problem:
      "Streaming to your own community usually means someone else's platform, someone else's accounts and per-minute fees.",
    built: [
      'A live pipeline from RTMP ingest to HLS playback, with per-community stream keys, publish-auth webhooks and automatic recordings',
      'A WebSocket gateway with a typed protocol, Redis pub/sub fan-out across instances, and presence tracking',
      'Sign-in with JWT, Google OAuth, one-time codes and 2FA, with role-based permissions',
      'A FastAPI backend, React frontend and MediaMTX streaming server in one monorepo',
    ],
    runs: 'Everything starts from a single Docker Compose file on your own server.',
  },
  {
    slug: 'systemix',
    name: 'Systemix',
    kind: 'TypeScript toolkit',
    summary:
      'Eight security libraries and three developer tools for Node.js, all published.',
    intro:
      'A small standard library for Node.js: typed environment loading, password hashing, encryption, tokens, IDs and rate limiting, plus shared tooling configs.',
    role,
    platforms: ['npm', 'GitHub Packages'],
    status: 'Published and open source.',
    stack: ['TypeScript', 'Node.js', 'Turborepo', 'pnpm'],
    links: [
      { label: 'Website', href: 'https://systemix.vercel.app/' },
      { label: 'npm', href: 'https://www.npmjs.com/org/systemix' },
    ],
    repo: github('systemix'),
    cover: wide(
      'systemix/cover.jpg',
      'The Systemix website, with live output from its packages',
    ),
    shots: [],
    built: [
      'Password, passphrase and token generators built on Node crypto',
      'Typed environment loading and validation',
      'Shareable ESLint and TypeScript configs, and a minimal test runner',
      'A Turborepo and pnpm monorepo that publishes to npm and GitHub Packages',
    ],
  },
  {
    slug: 'voice-studio',
    name: 'Voice Studio',
    kind: 'Desktop app and CLI',
    summary:
      'Offline transcription, speaker labels and speech, all on your own machine.',
    intro:
      'A desktop app and command-line tool that turns speech into text and text into speech. No account, no cloud, and no audio leaves the computer.',
    role,
    platforms: ['Windows', 'macOS', 'Linux'],
    status: 'Early development. Build it from source.',
    stack: ['Rust', 'Tauri', 'Svelte', 'TypeScript'],
    links: [{ label: 'Website', href: 'https://getvoicestudio.vercel.app' }],
    repo: github('voice-studio'),
    cover: wide(
      'voice-studio/cover.jpg',
      'A transcript with three speakers, timestamps and a speaker panel',
    ),
    shots: [
      wide(
        'voice-studio/transcribe.jpg',
        'The transcription queue with files in progress',
      ),
      wide('voice-studio/record.jpg', 'The recording screen of the app'),
    ],
    built: [
      'A Rust core shared by the app and the CLI, with whisper.cpp transcription and speaker labels',
      'Speech with Kokoro and voice cloning with Chatterbox',
      'A resumable transcription queue, full-text library search, and local summaries and translation',
      'Checksum-verified model downloads and CI across platforms',
    ],
  },
  {
    slug: 'algomind',
    name: 'Algomind',
    kind: 'Android puzzle game',
    summary: 'A logic puzzle where the moves are a program you write.',
    intro:
      'Players guide an automaton by building a program from instruction tiles, loops and conditions, then run it, watch it fail and fix it.',
    role,
    platforms: ['Android', 'Web'],
    status: 'Free Android APK and a browser version. Not on Google Play.',
    stack: ['Godot', 'NestJS', 'Prisma', 'PostgreSQL', 'Next.js'],
    links: [{ label: 'Website', href: 'https://playalgomind.vercel.app/' }],
    repo: github('Algomind'),
    cover: wide(
      'algomind/cover.jpg',
      'The Algomind website, with a level running on a phone',
    ),
    shots: [
      phone(
        'algomind/play-ready-light.png',
        'Building a program from instruction tiles',
      ),
      phone(
        'algomind/play-running-dark.png',
        'The automaton running a program, dark theme',
      ),
      phone('algomind/play-solved-light.png', 'A solved level with its result'),
    ],
    built: [
      'An offline-first game in Godot',
      'A deterministic simulator with a solver that finds the shortest solution',
      'A NestJS API and a Next.js dashboard for making levels, so new ones ship as data without an app update',
    ],
  },
  {
    slug: 'dropgrid',
    name: 'DropGrid',
    kind: 'Android puzzle game',
    summary:
      'An offline-first falling-block game with an optional global leaderboard.',
    intro:
      'A classic stack-and-clear game with five modes. It runs fully offline, and an account is only needed for the leaderboard.',
    role,
    platforms: ['Android', 'Web'],
    status: 'Android builds to download. Not on Google Play yet.',
    stack: ['Godot', 'FastAPI', 'Next.js', 'Docker'],
    links: [{ label: 'Website', href: 'https://playdropgrid.vercel.app/' }],
    repo: github('DropGrid'),
    cover: wide(
      'dropgrid/cover.jpg',
      'The DropGrid website, with a game in progress on a phone',
    ),
    shots: [
      phone('dropgrid/menu.jpg', 'The menu, with the name built from blocks'),
      phone('dropgrid/modes.jpg', 'Choosing one of the five modes'),
      phone('dropgrid/play.jpg', 'A two-minute Ultra game in progress'),
    ],
    built: [
      'Five game modes with local statistics and configurable controls',
      'Score sync and global leaderboards on a FastAPI backend',
      'Automated tests and APK builds with Docker and CI/CD',
    ],
  },
  {
    slug: 'gulibatto',
    name: 'GuliBatto',
    kind: '3D physics game',
    summary:
      'Four traditional Bangladeshi marble games with real rigid-body physics.',
    intro:
      'Marble games from childhood, rebuilt in 3D so every shot can be learned. Free, offline, with no accounts and no ads.',
    role,
    platforms: ['Android', 'Web'],
    status: 'Playable in the browser, with an Android build to download.',
    stack: ['Godot', 'Next.js', 'Docker'],
    links: [{ label: 'Play it', href: 'https://playgulibatto.vercel.app' }],
    repo: github('GuliBatto'),
    cover: wide(
      'gulibatto/cover.jpg',
      'The GuliBatto website, with marbles on bare ground',
    ),
    shots: [
      phone('gulibatto/menu.jpg', 'The menu, with marbles on the ground'),
      phone('gulibatto/aim.jpg', 'Pulling back to aim the opening toss'),
      phone(
        'gulibatto/throw.jpg',
        'A throw at the scattered marbles in Guli Khela',
      ),
    ],
    built: [
      'One Godot project with Jolt physics that exports to Android and the browser',
      'Rules decided from where the marbles come to rest, each tested on a hand-built board',
      'A Docker-based export pipeline and one source of design tokens for the game and site',
    ],
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

/** The project after this one; the last leads back to the first. */
export const nextProject = (slug: string) =>
  projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];
