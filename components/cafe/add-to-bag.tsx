"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Plus } from "lucide-react";
import { cafeCopy } from "@/lib/cafe-menu";
import { cn } from "@/lib/utils";
import { useBag } from "./bag-provider";

export function AddToBag({
  id,
  name,
  variant = "row",
  className,
}: {
  id: string;
  name: string;
  variant?: "row" | "featured";
  className?: string;
}) {
  const { add } = useBag();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const handleClick = () => {
    add(id);
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`${cafeCopy.bag.add}: ${name}`}
      title={cafeCopy.bag.add}
      className={cn(
        "group/add inline-flex shrink-0 items-center justify-center border transition-all duration-300",
        variant === "row"
          ? "size-8 rounded-full border-[var(--cafe-line-strong)] text-[var(--cafe-muted)] hover:border-[var(--cafe-gold)] hover:bg-[var(--cafe-gold)] hover:text-[var(--cafe-ink)]"
          : "h-11 gap-2 rounded-full border-[var(--cafe-gold)]/60 px-5 text-[var(--cafe-gold-soft)] hover:bg-[var(--cafe-gold)] hover:text-[var(--cafe-ink)]",
        added &&
          "border-[var(--cafe-gold)] bg-[var(--cafe-gold)] text-[var(--cafe-ink)]",
        className,
      )}
      data-added={added ? "true" : "false"}
    >
      <span className={added ? "cafe-pop" : undefined}>
        {added ? (
          <Check className="size-4" aria-hidden="true" />
        ) : (
          <Plus className="size-4" aria-hidden="true" />
        )}
      </span>
      {variant === "featured" ? (
        <span className="cafe-eyebrow-fa text-[11px]">
          {added ? cafeCopy.bag.added : cafeCopy.bag.add}
        </span>
      ) : null}
      <span className="sr-only" aria-live="polite">
        {added ? cafeCopy.bag.added : ""}
      </span>
    </button>
  );
}
