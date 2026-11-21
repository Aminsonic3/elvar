"use client";

import { MapPin } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="pf-section relative">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400/90">
            {t.about.eyebrow}
          </p>
          <h2 className="pf-display mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {t.about.title}
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-2xl border border-slate-900/[0.08] bg-white/70 p-6 shadow-sm shadow-slate-900/5 backdrop-blur-sm sm:p-8 dark:border-white/[0.08] dark:bg-white/[0.02] dark:shadow-none">
            <div className="space-y-5 text-sm leading-8 text-slate-600 sm:text-[0.95rem] dark:text-slate-400">
              {t.about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 flex items-center gap-2 border-t border-slate-900/[0.08] pt-5 text-xs text-slate-500 dark:text-slate-400 dark:border-white/[0.06]">
              <MapPin className="size-3.5 text-blue-600 dark:text-blue-400/80" aria-hidden="true" />
              {t.contact.location}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-900/[0.08] bg-white/70 p-6 shadow-sm shadow-slate-900/5 backdrop-blur-sm sm:p-7 dark:border-white/[0.08] dark:bg-white/[0.02] dark:shadow-none">
            <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
              {t.about.factsTitle}
            </h3>
            <dl className="mt-5 space-y-4">
              {t.about.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-baseline justify-between gap-4 border-b border-slate-900/[0.08] pb-3 last:border-0 last:pb-0 dark:border-white/[0.05]"
                >
                  <dt className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                    {fact.label}
                  </dt>
                  <dd className="text-end text-sm font-medium text-slate-800 dark:text-slate-200">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
