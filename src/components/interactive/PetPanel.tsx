'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { useScrollLock } from '@/components/motion/SmoothScroll';
import { useUI } from '@/context/ui-context';
import { cn } from '@/lib/utils';
import { PetSprite, PET_NAMES } from './PetSprite';

function Setting({
  label,
  on,
  onChange,
}: {
  label: string;
  on: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className="flex w-full cursor-pointer items-center justify-between gap-6 text-left text-white/85 hover:text-white"
    >
      {label}
      <span className="font-bold text-white">{on ? 'On' : 'Off'}</span>
    </button>
  );
}

export default function PetPanel() {
  const {
    petPanelOpen,
    closePetPanel,
    petVisible,
    setPetVisible,
    petLoop,
    setPetLoop,
    selectedPet,
    setSelectedPet,
  } = useUI();
  useScrollLock(petPanelOpen);

  return (
    <Dialog.Root
      open={petPanelOpen}
      onOpenChange={(open) => !open && closePetPanel()}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/40" />
        <Dialog.Content
          // Focus the panel itself, so no button looks chosen on opening.
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            (e.currentTarget as HTMLElement).focus();
          }}
          className="glass fixed top-1/2 left-1/2 z-[100] w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 -translate-y-1/2 p-6 outline-none md:p-8"
        >
          <div className="flex items-baseline justify-between gap-6">
            <Dialog.Title className="text-2xl font-bold">
              Choose your pet
            </Dialog.Title>
            <Dialog.Close className="link cursor-pointer text-sm">
              Close
            </Dialog.Close>
          </div>
          <Dialog.Description className="mt-2 text-white/85">
            It lives on the first screen of Home. Drag it anywhere, or pet it.
          </Dialog.Description>

          <div className="mt-6 grid grid-cols-5">
            {PET_NAMES.map((name, i) => (
              <button
                key={name}
                type="button"
                aria-pressed={selectedPet === i}
                onClick={() => setSelectedPet(i)}
                className={cn(
                  'flex cursor-pointer flex-col items-center gap-2 border-b-2 border-transparent pb-3 text-sm transition-opacity',
                  selectedPet === i
                    ? 'border-white font-bold'
                    : 'opacity-65 hover:opacity-100',
                )}
              >
                <PetSprite kind={i} className="h-11 w-11" />
                {name}
              </button>
            ))}
          </div>

          <div className="lines mt-4 -mb-4 last:*:border-0">
            <Setting
              label="Change pet by itself"
              on={petLoop}
              onChange={setPetLoop}
            />
            <Setting
              label="Show the pet on Home"
              on={petVisible}
              onChange={setPetVisible}
            />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
