"use client";

import { ArrowUp } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative border-t border-slate-900/[0.08] dark:border-white/[0.07]">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-center sm:flex-row sm:px-8 sm:text-start">
        <div>
          <p className="text-xs text-slate-500 dark:text-slate-400">{t.footer.rights}</p>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            {t.footer.builtWith}
          </p>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-white/60 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-blue-600/30 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-blue-400/30 dark:hover:text-white"
        >
          {t.footer.backToTop}
          <ArrowUp className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
