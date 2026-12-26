import { unstable_cache } from 'next/cache';

export type Health = { ok: boolean; status: number | null; ms: number };

const CHECK_EVERY_S = 300;
const TIMEOUT_MS = 5000;

/** Asks a deployed project for its page and times the answer. */
export async function probe(url: string): Promise<Health> {
  const start = performance.now();
  const ms = () => Math.round(performance.now() - start);
  try {
    const res = await fetch(url, {
      cache: 'no-store',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return { ok: res.ok, status: res.status, ms: ms() };
  } catch {
    return { ok: false, status: null, ms: ms() };
  }
}

/** The latest check, at most five minutes old when the page is rebuilt. */
export const getHealth = unstable_cache(probe, ['project-health'], {
  revalidate: CHECK_EVERY_S,
});

export const healthText = ({ ok, status, ms }: Health) =>
  ok ? `up, ${status} in ${ms} ms` : `no answer${status ? `, ${status}` : ''}`;
