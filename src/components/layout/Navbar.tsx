'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as Dialog from '@radix-ui/react-dialog';
import { Menu, X } from 'lucide-react';
import { useScrollLock } from '@/components/motion/SmoothScroll';
import { Button } from '@/components/ui/button';
import { NAV_ITEMS, isActive } from '@/constant/navigationLinks';
import { cn } from '@/lib/utils';

const HIDE_AFTER_PX = 80;

const Logo = () => (
  <Link href="/" className="text-lg font-semibold tracking-tight">
    Sajib<span className="text-primary">.</span>
  </Link>
);

export default function Navbar() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);
  // Remembering the page the menu was opened on closes it on any page change,
  // including the back button.
  const [menuPage, setMenuPage] = useState<string | null>(null);

  useScrollLock(menuPage === pathname);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 4) return;
      // Never hide a control that has the keyboard's focus.
      const focused = headerRef.current?.querySelector(':focus-visible');
      setHidden(!focused && y > last && y > HIDE_AFTER_PX);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const current = (href: string) =>
    isActive(pathname, href) ? ('page' as const) : undefined;

  return (
    <header
      ref={headerRef}
      onFocus={() => setHidden(false)}
      className={cn(
        'sticky top-0 z-50 border-b bg-background/90 backdrop-blur-sm transition-transform duration-300 motion-reduce:transition-none',
        hidden && '-translate-y-full',
      )}
    >
      <nav aria-label="Main" className="page flex h-16 items-center gap-8">
        <Logo />
        <div className="ml-auto hidden items-center gap-1 min-[760px]:flex">
          {NAV_ITEMS.slice(0, -1).map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={current(href)}
              className="rounded-md px-3 py-2 text-[15px] text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground aria-[current=page]:underline aria-[current=page]:decoration-primary aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
            >
              {label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2 max-[759px]:ml-auto">
          <Button asChild>
            <Link href="/contact" aria-current={current('/contact')}>
              Contact
            </Link>
          </Button>
          <Dialog.Root
            open={menuPage === pathname}
            onOpenChange={(open) => setMenuPage(open ? pathname : null)}
          >
            <Dialog.Trigger asChild>
              <Button
                variant="ghost"
                aria-label="Open menu"
                className="size-11 min-[760px]:hidden"
              >
                <Menu className="size-5" />
              </Button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content
                aria-describedby={undefined}
                className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-background"
              >
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <div className="page flex h-16 w-full shrink-0 items-center justify-between border-b">
                  <Logo />
                  <Dialog.Close asChild>
                    <Button
                      variant="ghost"
                      aria-label="Close menu"
                      className="size-11"
                    >
                      <X className="size-5" />
                    </Button>
                  </Dialog.Close>
                </div>
                <ul className="page w-full py-4">
                  {NAV_ITEMS.map(({ label, href }) => (
                    <li key={href} className="border-b">
                      <Link
                        href={href}
                        aria-current={current(href)}
                        onClick={() => setMenuPage(null)}
                        className="block py-4 text-2xl font-medium aria-[current=page]:text-primary"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </nav>
    </header>
  );
}
