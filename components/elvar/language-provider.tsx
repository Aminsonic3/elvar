"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { content, isLocale, type Copy, type Locale } from "@/lib/elvar/content";

type Direction = "ltr" | "rtl";

type LanguageValue = {
  lang: Locale;
  dir: Direction;
  copy: Copy;
  setLang: (lang: Locale) => void;
  toggle: () => void;
};

const STORAGE_KEY = "elvar:language:v1";

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedLang: Locale = "en";

function readLang(): Locale {
  let raw = "en";
  try {
    raw = window.localStorage.getItem(STORAGE_KEY) ?? "en";
  } catch {
    raw = "en";
  }

  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedLang = isLocale(raw) ? raw : "en";
  }

  return cachedLang;
}

function getServerSnapshot(): Locale {
  return "en";
}

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  window.addEventListener("storage", onStoreChange);

  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function writeLang(lang: Locale) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* the UI still updates */
  }

  cachedRaw = null;
  listeners.forEach((listener) => listener());
}

const LanguageContext = createContext<LanguageValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readLang, getServerSnapshot);

  const setLang = useCallback((next: Locale) => {
    writeLang(next);
  }, []);

  const toggle = useCallback(() => {
    writeLang(readLang() === "en" ? "fa" : "en");
  }, []);

  const value = useMemo<LanguageValue>(
    () => ({
      lang,
      dir: lang === "fa" ? "rtl" : "ltr",
      copy: content[lang],
      setLang,
      toggle,
    }),
    [lang, setLang, toggle],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
}
