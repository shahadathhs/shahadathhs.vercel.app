'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { playSound } from '@/lib/sound';

const PET_VISIBLE_KEY = 'pet-visible';
const PET_SELECTED_KEY = 'pet-selected';
const PET_LOOP_KEY = 'pet-loop';
const PET_COUNT = 5;
const PET_LOOP_MS = 8000;

type UIContextValue = {
  terminalOpen: boolean;
  openTerminal: () => void;
  closeTerminal: () => void;
  petVisible: boolean;
  setPetVisible: (v: boolean) => void;
  petLoop: boolean;
  setPetLoop: (v: boolean) => void;
  selectedPet: number;
  setSelectedPet: (n: number) => void;
  petPanelOpen: boolean;
  openPetPanel: () => void;
  closePetPanel: () => void;
};

const UIContext = createContext<UIContextValue | null>(null);

// Read on the client during the first render (lazy initial state) so the
// persisted value is correct immediately, with no flash on reload.
const readBool = (key: string, fallback: boolean): boolean => {
  if (typeof window === 'undefined') return fallback;
  try {
    const v = localStorage.getItem(key);
    return v === null ? fallback : v === '1';
  } catch {
    return fallback;
  }
};

export function UIProvider({ children }: { children: ReactNode }) {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [petPanelOpen, setPetPanelOpen] = useState(false);
  const [petVisible, setPetVisibleState] = useState<boolean>(() =>
    readBool(PET_VISIBLE_KEY, true),
  );
  const [petLoop, setPetLoopState] = useState(true);
  const petLoopHydrated = useRef(false);
  const [selectedPet, setSelectedPetState] = useState<number>(() => {
    if (typeof window === 'undefined') return 0;
    try {
      const n = Number(localStorage.getItem(PET_SELECTED_KEY));
      return Number.isInteger(n) && n >= 0 && n < PET_COUNT ? n : 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(PET_VISIBLE_KEY, petVisible ? '1' : '0');
    } catch {
      // ignore
    }
  }, [petVisible]);

  useEffect(() => {
    try {
      localStorage.setItem(PET_SELECTED_KEY, String(selectedPet));
    } catch {
      // ignore
    }
  }, [selectedPet]);

  useEffect(() => {
    if (!petLoopHydrated.current) {
      petLoopHydrated.current = true;
      const stored = readBool(PET_LOOP_KEY, true);
      if (stored !== petLoop) setPetLoopState(stored);
      return;
    }
    try {
      localStorage.setItem(PET_LOOP_KEY, petLoop ? '1' : '0');
    } catch {
      // ignore
    }
  }, [petLoop]);

  useEffect(() => {
    if (!petLoop) return;
    const id = window.setInterval(() => {
      setSelectedPetState((n) => (n + 1) % PET_COUNT);
    }, PET_LOOP_MS);
    return () => window.clearInterval(id);
  }, [petLoop, selectedPet]);

  const openTerminal = useCallback(() => {
    playSound('open');
    setTerminalOpen(true);
  }, []);
  const closeTerminal = useCallback(() => {
    playSound('close');
    setTerminalOpen(false);
  }, []);
  const openPetPanel = useCallback(() => {
    playSound('open');
    setPetPanelOpen(true);
  }, []);
  const closePetPanel = useCallback(() => {
    playSound('close');
    setPetPanelOpen(false);
  }, []);
  const setPetVisible = useCallback((v: boolean) => {
    playSound('toggle');
    setPetVisibleState(v);
  }, []);
  const setPetLoop = useCallback((v: boolean) => {
    playSound('toggle');
    setPetLoopState(v);
  }, []);
  const setSelectedPet = useCallback((n: number) => {
    playSound('click');
    setSelectedPetState(Math.max(0, Math.min(PET_COUNT - 1, n)));
    // A chosen pet stays: stop changing it by itself.
    setPetLoopState(false);
  }, []);

  return (
    <UIContext.Provider
      value={{
        terminalOpen,
        openTerminal,
        closeTerminal,
        petVisible,
        setPetVisible,
        petLoop,
        setPetLoop,
        selectedPet,
        setSelectedPet,
        petPanelOpen,
        openPetPanel,
        closePetPanel,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be used within a UIProvider');
  return ctx;
}
