"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight, Download, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroLightning } from "./HeroLightning";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";

// Set to true after adding public/resume/Amin-Mohammadzadeh-Resume.pdf.
const SHOW_RESUME = true;

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="pf-section relative">
      <div className="mx-auto w-full max-w-6xl px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:pb-28 lg:pt-24">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/[0.06] dark:text-emerald-300">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
              </span>
              {t.hero.badge}
            </span>

            <h1 className="pf-display mt-6 text-4xl font-semibold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] dark:text-white">
              {t.hero.titleBefore}{" "}
              <span className="pf-accent-text">{t.hero.name}</span>
              {t.hero.titleAfter ? ` ${t.hero.titleAfter}` : ""}
            </h1>

            <p className="mt-4 flex items-center gap-2 text-sm font-medium text-blue-700 sm:text-base dark:text-blue-300/90">
              <Sparkles className="size-4" aria-hidden="true" />
              {t.hero.role}
            </p>

            <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 sm:text-[1.05rem] dark:text-slate-400">
              {t.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-[0_16px_40px_-16px_rgba(37,99,235,0.95)] transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:hover:bg-blue-500 dark:focus-visible:ring-offset-[#05070d]"
              >
                {t.hero.primaryCta}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="#skills"
                className="inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/60 px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-slate-900/20 hover:bg-slate-900/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-white/20 dark:hover:bg-white/[0.06]"
              >
                {t.hero.secondaryCta}
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>

              {SHOW_RESUME ? (
                <Button
                  render={
                    <a
                      href="/resume/Amin-Mohammadzadeh-Resume.pdf"
                      download
                      aria-label={t.hero.resumeAria}
                    />
                  }
                  variant="outline"
                  className="h-auto rounded-full border-slate-900/10 bg-white/60 px-5 py-2.5 text-sm font-medium text-slate-800 hover:border-slate-900/20 hover:bg-slate-900/[0.04] hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200 dark:hover:border-white/20 dark:hover:bg-white/[0.06] dark:hover:text-white"
                >
                  <Download className="size-4" aria-hidden="true" />
                  {t.hero.resume}
                </Button>
              ) : null}
            </div>

            <ul
              className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-500 dark:text-slate-400"
              aria-label="Tech stack"
            >
              {t.hero.stack.map((item, index) => (
                <li key={item} className="flex items-center gap-3">
                  {index > 0 ? (
                    <span
                      className="size-1 rounded-full bg-slate-300 dark:bg-slate-700"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} className="relative mx-auto w-full max-w-sm">
            <div
              className="pf-hero-aura pointer-events-none absolute -inset-24 sm:-inset-28"
              aria-hidden="true"
            />
            <HeroLightning />

            <div
              className="absolute -inset-5 rounded-[2.5rem] bg-blue-500/10 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="absolute -inset-4 rounded-[1.5rem] border border-blue-400/10"
              aria-hidden="true"
            />

            <div className="relative z-10 overflow-hidden rounded-2xl border border-slate-900/10 bg-white/70 shadow-lg shadow-slate-900/10 dark:border-white/10 dark:bg-[#0a101c] dark:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/portfolio/photo_Amin.jpg"
                  alt={t.hero.photoAlt}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  unoptimized
                  sizes="(max-width: 1024px) 90vw, 420px"
                  className="object-cover object-[50%_20%]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_85%_at_50%_0%,rgba(37,99,235,0.16),transparent_58%)]"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 shadow-[inset_0_0_70px_rgba(37,99,235,0.13)]"
                  aria-hidden="true"
                />
              </div>
            </div>

            <span className="pf-float absolute -end-3 top-10 z-20 hidden items-center gap-1.5 rounded-full border border-white/10 bg-[#0b1220]/90 px-3 py-1.5 text-[11px] font-medium text-slate-300 shadow-lg backdrop-blur sm:inline-flex">
              <span className="size-1.5 rounded-full bg-blue-400" aria-hidden="true" />
              {t.hero.badgeFirst}
            </span>
            <span className="pf-float-delayed absolute -start-4 bottom-16 z-20 hidden items-center gap-1.5 rounded-full border border-white/10 bg-[#0b1220]/90 px-3 py-1.5 text-[11px] font-medium text-slate-300 shadow-lg backdrop-blur sm:inline-flex">
              <span className="size-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
              {t.hero.badgeLast}
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
