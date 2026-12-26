import RiseHeading from '@/components/motion/RiseHeading';
import {
  fetchGithubStats,
  GITHUB_STATS_USERNAME,
} from '@/services/github-service';

/** Weekly bars, quiet to busy, in the site's green. */
const LEVEL_COLORS = ['#1f2926', '#1f5a42', '#2f8260', '#43a67c', '#58c896'];

const TOP_LANGUAGES = 6;

const day = (iso: string, options: Intl.DateTimeFormatOptions) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    ...options,
    timeZone: 'UTC',
  });

export default async function GithubActivity() {
  const stats = await fetchGithubStats();
  if (!stats) return null;

  const { summary, languages } = stats;
  const weeks = stats.weeks
    .filter((week) => week.length)
    .map((week) => ({
      start: week[0].date,
      total: week.reduce((sum, d) => sum + d.count, 0),
      level: Math.max(...week.map((d) => d.level)),
    }));
  const busiest = Math.max(1, ...weeks.map((w) => w.total));
  const range: Intl.DateTimeFormatOptions = { month: 'short', year: 'numeric' };

  const figures = [
    ['Contributions', summary.total.toLocaleString('en-US')],
    ['Longest streak', `${summary.longest_streak} days`],
    ['Busiest day', summary.best_day.count.toLocaleString('en-US')],
  ];

  return (
    <section className="border-t py-14">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <RiseHeading text="GitHub activity" className="text-2xl sm:text-3xl" />
        <a
          href={`https://github.com/${GITHUB_STATS_USERNAME}`}
          target="_blank"
          rel="noreferrer"
          className="text-muted-foreground underline decoration-input underline-offset-4 transition-colors hover:text-foreground"
        >
          github.com/{GITHUB_STATS_USERNAME}
        </a>
      </div>

      <div
        role="img"
        aria-label={`${summary.total} contributions in the past year, shown by week`}
        className="mt-10 flex h-32 items-end gap-[2px] sm:gap-1"
      >
        {weeks.map((week) => (
          <div
            key={week.start}
            title={`Week of ${day(week.start, { month: 'short', day: 'numeric' })}: ${week.total}`}
            className="min-w-0 flex-1 rounded-t-[2px]"
            style={{
              height: `${Math.max(4, (week.total / busiest) * 100)}%`,
              backgroundColor: LEVEL_COLORS[week.level] ?? LEVEL_COLORS[0],
            }}
          />
        ))}
      </div>
      <div className="mt-2 flex justify-between font-mono text-[13px] text-muted-foreground">
        <span>{day(weeks[0].start, range)}</span>
        <span>{day(weeks[weeks.length - 1].start, range)}</span>
      </div>

      <dl className="mt-10 flex flex-wrap gap-x-16 gap-y-6">
        {figures.map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-1 text-2xl font-medium tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-8 text-muted-foreground">
        Mostly{' '}
        {languages
          .slice(0, TOP_LANGUAGES)
          .map((l) => `${l.name} (${l.prop.toFixed(0)}%)`)
          .join(', ')}
        .
      </p>
    </section>
  );
}
