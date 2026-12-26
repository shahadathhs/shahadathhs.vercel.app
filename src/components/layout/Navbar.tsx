'use client';

import { useEffect, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { NAV_ITEMS, isActive } from '@/constant/navigationLinks';
import { useUI } from '@/context/ui-context';
import Logo from '@/components/layout/Logo';
import QuickMenu from '@/components/layout/QuickMenu';

const ITEMS = [{ label: 'Home', href: '/' }, ...NAV_ITEMS];

const noSubscribe = () => () => {};

/**
 * The current path. The 404 page is built once for every unknown address, so
 * its HTML carries another path: hydrate with that one, then switch.
 */
function usePath() {
  const pathname = usePathname();
  return useSyncExternalStore(
    noSubscribe,
    () => pathname,
    () =>
      typeof document === 'undefined'
        ? pathname
        : (document.querySelector<HTMLElement>('header[data-path]')?.dataset
            .path ?? pathname),
  );
}

/** The logo on the left leads home, the pages are on the right. */
export default function Navbar() {
  const pathname = usePath();
  const router = useRouter();
  const { terminalOpen } = useUI();

  // Number keys open the pages, as they did with the dock.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (terminalOpen || e.metaKey || e.ctrlKey || e.altKey) return;
      if ((e.target as HTMLElement).closest('input, textarea, select')) return;
      const item = ITEMS[Number(e.key) - 1];
      if (item) router.push(item.href);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [router, terminalOpen]);

  return (
    <header data-path={pathname} className="fixed inset-x-0 top-0 z-50">
      {/* The page fades out behind the bar, so its text stays readable. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/80 to-transparent [mask-image:linear-gradient(#000_60%,transparent)] backdrop-blur-md"
      />
      <nav
        aria-label="Main"
        className="relative mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 pt-3 text-sm md:px-10"
      >
        <Link
          href="/"
          aria-label="shahadathhs, home"
          className="flex h-11 items-center"
        >
          <Logo />
        </Link>
        <div className="flex shrink-0 items-center gap-6">
          <ul className="hidden items-center gap-6 md:flex">
            {NAV_ITEMS.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isActive(pathname, href) ? 'page' : undefined}
                  className="flex h-11 items-center text-white/80 underline-offset-8 hover:text-white aria-[current]:font-bold aria-[current]:text-white aria-[current]:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <QuickMenu pages={ITEMS} />
        </div>
      </nav>
    </header>
  );
}
