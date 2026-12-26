import type { CSSProperties } from 'react';
import {
  Activity,
  Bot,
  CalendarClock,
  CreditCard,
  HandCoins,
  Rocket,
  Route,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const YELLOW = '#f2c044';
const BLUE = '#2a6f94';
const ORANGE = '#d9883a';
const GREEN = '#4d7d35';
const CREAM = '#fbe9d0';
const DARK = '#1c120c';

/** A file and one line of what is in it. */
type File = [name: string, code: string];
type Part = {
  name: string;
  icon: LucideIcon;
  tile: string;
  ink: string;
  file: File;
};

/** Which of the twenty websites a file lands on. */
const SITE_FILES: Record<number, File> = {
  6: ['Hero.tsx', '<Hero site={site} />'],
  13: ['seo.ts', 'export const metadata'],
  10: ['page.tsx', 'return <Page />'],
  3: ['api.ts', 'await getVideos()'],
};

const SITE_ORDER = Object.keys(SITE_FILES).map(Number);

type Job = 'websites' | 'backend' | 'servers';

/** What each job added. The same plates as the layers of Khelar Jhuli. */
const JOBS: Record<Job, { base: string; tile: string; parts: Part[] }> = {
  websites: { base: 'One monorepo', tile: BLUE, parts: [] },
  backend: {
    base: 'Backend',
    tile: ORANGE,
    parts: [
      {
        name: 'Payments',
        icon: CreditCard,
        tile: YELLOW,
        ink: DARK,
        file: ['charge.ts', 'await charge(order)'],
      },
      {
        name: 'Payouts',
        icon: HandCoins,
        tile: CREAM,
        ink: DARK,
        file: ['payout.ts', 'split(total, rules)'],
      },
      {
        name: 'Tracking',
        icon: Route,
        tile: BLUE,
        ink: '#fff',
        file: ['track.ts', "emit('moved', spot)"],
      },
      {
        name: 'Payroll',
        icon: CalendarClock,
        tile: GREEN,
        ink: '#fff',
        file: ['payroll.ts', 'await pay(team)'],
      },
    ],
  },
  servers: {
    base: 'Linux servers',
    tile: GREEN,
    parts: [
      {
        name: 'AI features',
        icon: Bot,
        tile: YELLOW,
        ink: DARK,
        file: ['rag.ts', 'answer(question, docs)'],
      },
      {
        name: 'Deployed',
        icon: Rocket,
        tile: BLUE,
        ink: '#fff',
        file: ['deploy.yml', 'run: deploy'],
      },
      {
        name: 'Monitored',
        icon: Activity,
        tile: CREAM,
        ink: DARK,
        file: ['health.sh', 'curl -f /health'],
      },
    ],
  },
};

const SITE_TILES = [YELLOW, CREAM, ORANGE, GREEN, CREAM, BLUE, YELLOW];

const paint = (tile: string, ink = '#fff', turn = 0) =>
  ({ '--tile': tile, '--ink': ink, '--turn': turn }) as CSSProperties;

/** Falls onto the tile it belongs to, over and over, one after another. */
function FallingFile({ file: [name, code] }: { file: File }) {
  return (
    <div className="job-file">
      <span className="font-bold">{name}</span>
      <span className="text-[#f2c044]">{code}</span>
    </div>
  );
}

export default function JobScene({ job }: { job: Job }) {
  const { base, tile, parts } = JOBS[job];
  return (
    <div aria-hidden className="job">
      <div className="job-base" style={paint(tile)}>
        {parts.length ? (
          <div className="job-parts grid-cols-2">
            {parts.map(({ name, icon: Icon, tile, ink, file }, i) => (
              <div
                key={name}
                className={cn(
                  'job-tile justify-between p-[0.7em]',
                  parts.length === 3 && i === 0 && 'col-span-2',
                )}
                style={paint(tile, ink, i / parts.length)}
              >
                <Icon className="size-[2em]" />
                {name}
                <FallingFile file={file} />
              </div>
            ))}
          </div>
        ) : (
          <div className="job-parts grid-cols-5">
            {Array.from({ length: 20 }, (_, i) => (
              <div
                key={i}
                className="job-tile gap-[0.25em] p-[0.35em]"
                style={paint(
                  SITE_TILES[(i * 3) % SITE_TILES.length],
                  DARK,
                  Math.max(0, SITE_ORDER.indexOf(i)) / SITE_ORDER.length,
                )}
              >
                <span className="h-[0.3em] w-full rounded-full bg-black/45" />
                <span className="flex-1 rounded-[0.15em] bg-black/20" />
                <span className="h-[0.2em] w-2/3 rounded-full bg-black/35" />
                {SITE_FILES[i] && <FallingFile file={SITE_FILES[i]} />}
              </div>
            ))}
          </div>
        )}
        <span className="text-[1.1em]">{base}</span>
      </div>
    </div>
  );
}
