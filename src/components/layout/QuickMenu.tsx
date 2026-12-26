'use client';

import { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { PetSprite } from '@/components/interactive/PetSprite';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useUI } from '@/context/ui-context';
import { isSoundEnabled, playSound, toggleSound } from '@/lib/sound';

const noSubscribe = () => () => {};

/** The pet's place in the navbar. On a phone it also holds the pages. */
export default function QuickMenu({
  pages,
}: {
  pages: { label: string; href: string }[];
}) {
  const { selectedPet, openTerminal, openPetPanel } = useUI();
  // The saved pet is only known in the browser: start with the server's one.
  const hydrated = useSyncExternalStore(
    noSubscribe,
    () => true,
    () => false,
  );
  const [open, setOpen] = useState(false);
  const [sound, setSound] = useState(true);

  return (
    <DropdownMenu
      modal={false}
      open={open}
      onOpenChange={(next) => {
        playSound(next ? 'open' : 'close');
        setSound(isSoundEnabled());
        setOpen(next);
      }}
    >
      <DropdownMenuTrigger
        aria-label="Menu"
        className="flex h-11 cursor-pointer items-center gap-2 text-sm text-white"
      >
        <span className="md:hidden">Menu</span>
        <PetSprite kind={hydrated ? selectedPet : 0} className="h-7 w-7" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-56 border-white/25 bg-[#0a0a0a]/55 p-2 text-white shadow-none backdrop-blur-xl [&_[role=menuitem]]:px-3 [&_[role=menuitem]]:py-2.5 [&_[role=menuitem]]:focus:bg-white/15 [&_[role=menuitem]]:focus:text-white md:[&_[role=menuitem]]:py-2"
      >
        <div className="md:hidden">
          {pages.map(({ label, href }) => (
            <DropdownMenuItem key={href} asChild>
              <Link href={href}>{label}</Link>
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator className="my-2 bg-white/25" />
        </div>
        <DropdownMenuItem onSelect={() => setTimeout(openTerminal)}>
          Open terminal
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => setTimeout(openPetPanel)}>
          Choose pet
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={(e) => {
            e.preventDefault();
            const on = toggleSound();
            setSound(on);
            if (on) playSound('toggle');
          }}
        >
          Turn sound {sound ? 'off' : 'on'}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
