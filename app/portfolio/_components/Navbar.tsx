"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { useLanguage } from "./LanguageProvider";

const links = [
  { href: "#about", key: "about" },
  { href: "#skills", key: "skills" },
  { href: "#featured", key: "featured" },
  { href: "#projects", key: "projects" },
  { href: "#order", key: "order" },
  { href: "#music", key: "music" },
  { href: "#contact", key: "contact" },
] as const;

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-900/[0.08] bg-white/70 backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#030a14]/65 dark:shadow-[0_18px_50px_-30px_rgba(16,185,129,0.4)]">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <a
          href="#top"
          className="group relative flex items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
          aria-label={t.hero.name}
        >
          <span className="relative inline-flex">
            <span aria-hidden="true" className="pf-logo-glow" />
            <span className="pf-logo-badge">
              <span className="inline-flex items-baseline text-[10px] font-bold tracking-[0.06em]">
                <span className="pf-logo-a">A</span>
                <span className="pf-logo-min">MIN</span>
              </span>
            </span>
          </span>
          <span className="hidden text-sm font-medium text-slate-800 sm:block dark:text-slate-200">
            {t.hero.name}
          </span>
        </a>

        <nav className="hidden items-center gap-0.5 md:flex lg:gap-1" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-2 py-2 text-[13px] text-slate-600 transition-colors hover:bg-slate-900/[0.04] hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 dark:text-slate-400 dark:hover:bg-white/[0.04] dark:hover:text-white lg:px-3 lg:text-sm"
            >
              {t.nav[link.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-0.5 rounded-full border border-slate-900/10 bg-white/60 p-0.5 dark:border-white/10 dark:bg-white/[0.03]"
            role="group"
            aria-label={t.common.langLabel}
          >
            {(["fa", "en"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 ${
                  lang === code
                    ? "bg-blue-600/10 text-blue-700 dark:bg-blue-500/15 dark:text-blue-200"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                {code === "fa" ? "فا" : "EN"}
              </button>
            ))}
          </div>

          <ThemeToggle />

          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-[0_10px_30px_-12px_rgba(37,99,235,0.9)] transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white lg:inline-flex dark:hover:bg-blue-500 dark:focus-visible:ring-offset-[#05070d]"
          >
            {t.nav.cta}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="portfolio-mobile-menu"
            aria-label={open ? t.nav.close : t.nav.menu}
            className="inline-flex size-9 items-center justify-center rounded-lg border border-slate-900/10 bg-white/60 text-slate-600 transition-colors hover:bg-slate-900/[0.04] hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 md:hidden dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
          >
            {open ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="portfolio-mobile-menu"
          className="border-t border-slate-900/[0.08] bg-white/95 px-5 py-3 md:hidden dark:border-white/[0.07] dark:bg-[#05070d]/95"
        >
          <nav className="flex flex-col" aria-label="Mobile">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-2.5 text-sm text-slate-700 transition-colors hover:bg-slate-900/[0.04] hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 dark:text-slate-300 dark:hover:bg-white/[0.04] dark:hover:text-white"
              >
                {t.nav[link.key]}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 dark:hover:bg-blue-500"
            >
              {t.nav.cta}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
