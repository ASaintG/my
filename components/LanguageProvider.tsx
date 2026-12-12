"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import { translations, type Dictionary, type Lang } from "@/lib/translations";

const LANG_KEY = "portfolio-lang";
const DEFAULT_LANG: Lang = "en";

let lang: Lang = DEFAULT_LANG;
let hydrated = false;
const listeners = new Set<() => void>();

function ensureHydrated() {
  if (typeof window === "undefined" || hydrated) return;
  hydrated = true;
  const saved = localStorage.getItem(LANG_KEY);
  if (saved === "en" || saved === "es") lang = saved;
  document.documentElement.lang = lang;
}

function subscribe(listener: () => void) {
  ensureHydrated();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): Lang {
  ensureHydrated();
  return lang;
}

function getServerSnapshot(): Lang {
  return DEFAULT_LANG;
}

const LanguageContext = createContext<{
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dictionary;
} | null>(null);

export default function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const current = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const setLang = useCallback((next: Lang) => {
    lang = next;
    localStorage.setItem(LANG_KEY, next);
    document.documentElement.lang = next;
    listeners.forEach((listener) => listener());
  }, []);

  const value = useMemo(
    () => ({ lang: current, setLang, t: translations[current] }),
    [current, setLang],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
