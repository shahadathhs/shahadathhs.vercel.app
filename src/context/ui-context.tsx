'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { playSound } from '@/lib/sound';

type UIContextValue = {
  terminalOpen: boolean;
  openTerminal: () => void;
  closeTerminal: () => void;
};

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [terminalOpen, setTerminalOpen] = useState(false);

  const openTerminal = useCallback(() => {
    playSound('open');
    setTerminalOpen(true);
  }, []);
  const closeTerminal = useCallback(() => {
    playSound('close');
    setTerminalOpen(false);
  }, []);

  const value = useMemo(
    () => ({ terminalOpen, openTerminal, closeTerminal }),
    [terminalOpen, openTerminal, closeTerminal],
  );
  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be used within a UIProvider');
  return ctx;
}
