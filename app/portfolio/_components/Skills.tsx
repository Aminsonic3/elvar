"use client";

import { Code2, Server, Wrench, type LucideIcon } from "lucide-react";
import type { SkillGroup } from "../_data/content";
import { useLanguage } from "./LanguageProvider";

const icons: Record<SkillGroup["icon"], LucideIcon> = {
  code: Code2,
  server: Server,
  tools: Wrench,
};

export function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="pf-section relative">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400/90">
            {t.skills.eyebrow}
          </p>
          <h2 className="pf-display mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {t.skills.title}
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-[0.95rem] dark:text-slate-400">
            {t.skills.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.skills.groups.map((group) => {
            const Icon = icons[group.icon];
            return (
              <div key={group.title}>
                <article className="group h-full rounded-2xl border border-slate-900/[0.08] bg-white/70 p-6 shadow-sm shadow-slate-900/5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-600/30 hover:bg-blue-500/[0.04] dark:border-white/[0.08] dark:bg-white/[0.02] dark:shadow-none dark:hover:border-blue-400/25">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl border border-blue-600/20 bg-blue-500/10 text-blue-700 transition-colors group-hover:border-blue-600/40 group-hover:bg-blue-500/15 dark:border-blue-400/20 dark:text-blue-300 dark:group-hover:border-blue-400/40">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>

                  <h3 className="pf-display mt-4 text-base font-semibold text-slate-900 dark:text-white">
                    {group.title}
                  </h3>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-slate-900/10 bg-slate-900/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-600 transition-colors group-hover:border-slate-900/15 group-hover:text-slate-800 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-slate-400 dark:group-hover:border-white/10 dark:group-hover:text-slate-300"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
