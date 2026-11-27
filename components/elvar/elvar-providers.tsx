"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { BagProvider } from "./bag-provider";
import { BagSheet } from "./bag-sheet";
import { FontClassProvider } from "./font-class-context";
import { LanguageProvider, useLanguage } from "./language-provider";

function ElvarShell({
  children,
  fontClassName,
}: {
  children: ReactNode;
  fontClassName?: string;
}) {
  const { lang, dir, copy } = useLanguage();

  return (
    <div
      id="elvar-root"
      className={cn("elvar-root", fontClassName)}
      lang={lang}
      dir={dir}
    >
      <a href="#elvar-main" className="elvar-skip">
        {copy.common.skip}
      </a>

      {children}

      <BagSheet fontClassName={fontClassName} />
    </div>
  );
}

export function ElvarProviders({
  children,
  fontClassName,
}: {
  children: ReactNode;
  fontClassName?: string;
}) {
  return (
    <LanguageProvider>
      <BagProvider>
        <FontClassProvider value={fontClassName}>
          <MotionConfig reducedMotion="user">
            <ElvarShell fontClassName={fontClassName}>{children}</ElvarShell>
          </MotionConfig>
        </FontClassProvider>
      </BagProvider>
    </LanguageProvider>
  );
}
