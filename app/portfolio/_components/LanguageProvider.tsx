"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  defaultLang,
  siteContent,
  type Lang,
  type SiteContent,
} from "../_data/content";
import { EmeraldParticleFlow } from "./EmeraldParticleFlow";

const STORAGE_KEY = "amin-portfolio-lang";

type LanguageContextValue = {
  lang: Lang;
  dir: "rtl" | "ltr";
  t: SiteContent;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function isLang(value: string | null): value is Lang {
  return value === "fa" || value === "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(defaultLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage may be unavailable (private mode); the toggle still works.
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "fa" ? "en" : "fa");
  }, [lang, setLang]);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const queryLang = params.get("lang");
      const stored = window.localStorage.getItem(STORAGE_KEY);
      const next = isLang(queryLang)
        ? queryLang
        : isLang(stored)
          ? stored
          : null;
      if (next && next !== lang) {
        setLangState(next);
      }
    } catch {
      // Ignore storage errors and keep the default language.
    }
    // Runs once on mount: the server always renders the default language.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dir = lang === "fa" ? "rtl" : "ltr";

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;

    const body = document.body;
    body.classList.add("pf-body");
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "smooth";

    return () => {
      root.lang = "en";
      root.removeAttribute("dir");
      root.style.scrollBehavior = previousBehavior;
      body.classList.remove("pf-body");
    };
  }, [dir, lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      dir,
      t: siteContent[lang],
      setLang,
      toggleLang,
    }),
    [lang, dir, setLang, toggleLang],
  );

  return (
    <LanguageContext.Provider value={value}>
      <div
        className="pf-shell relative min-h-screen overflow-x-clip"
        data-lang={lang}
        dir={dir}
      >
        <div className="pf-backdrop" aria-hidden="true">
          <EmeraldParticleFlow />
          <div className="pf-glow pf-glow-a" />
          <div className="pf-glow pf-glow-b" />
        </div>

        <a
          href="#main"
          className="pf-skip sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          {siteContent[lang].common.skip}
        </a>

        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside a LanguageProvider");
  }
  return context;
}
