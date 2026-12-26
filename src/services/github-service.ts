export const GITHUB_STATS_USERNAME = 'shahadathhs';

/** Built once a day by the github-stats repository. */
export const GITHUB_STATS_URL = `https://raw.githubusercontent.com/${GITHUB_STATS_USERNAME}/github-stats/main/generated/stats.json`;

export type StatsDay = { date: string; count: number; level: number };

export interface GithubStatsData {
  generated_at: string;
  summary: {
    total: number;
    current_streak: number;
    current_streak_range?: [string | null, string | null];
    longest_streak: number;
    longest_streak_range?: [string | null, string | null];
    best_day: { date: string | null; count: number };
  };
  weeks: StatsDay[][];
  languages: { name: string; prop: number; color: string | null }[];
}

/** The past year of GitHub activity, or null when it cannot be loaded. */
export async function fetchGithubStats(): Promise<GithubStatsData | null> {
  try {
    const res = await fetch(GITHUB_STATS_URL, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as GithubStatsData;
    return data.summary && data.weeks?.length && data.languages ? data : null;
  } catch {
    return null;
  }
}
