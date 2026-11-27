import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

type SectionHeadProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  id?: string;
  align?: "start" | "center";
  tone?: "dark" | "light";
  className?: string;
};

/**
 * Shared editorial section header: a small label in the first column, the
 * display heading in the second, and supporting copy hanging in the third.
 */
export function SectionHead({
  eyebrow,
  title,
  intro,
  id,
  align = "start",
  tone = "dark",
  className,
}: SectionHeadProps) {
  return (
    <Reveal blur className={cn("elvar-section-head", className)}>
      <div className="elvar-section-head__label">
        <span className="elvar-rule-short" aria-hidden="true" />
        <p
          className={cn(
            "elvar-eyebrow",
            tone === "light" && "elvar-eyebrow--light",
          )}
        >
          {eyebrow}
        </p>
      </div>

      <h2
        id={id}
        className={cn(
          "elvar-h2 text-balance",
          align === "center" && "text-center",
          tone === "light" && "text-[var(--el-obsidian)]",
        )}
      >
        {title}
      </h2>

      {intro ? (
        <p
          className={cn(
            "elvar-intro text-pretty",
            align === "center" && "mx-auto text-center",
            tone === "light" && "text-[var(--el-stone-deep)]",
          )}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
