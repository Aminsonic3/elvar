"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { useBag } from "./bag-provider";

export function AddToBag({
  id,
  label,
  addedLabel,
  className,
}: {
  id: string;
  label: string;
  addedLabel: string;
  className?: string;
}) {
  const { add } = useBag();
  const [added, setAdded] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const onClick = () => {
    add(id);
    setAdded(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), 1500);
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn("elvar-add", className)}
      data-added={added ? "true" : "false"}
    >
      {added ? (
        <Check className="size-3.5" aria-hidden="true" />
      ) : (
        <Plus className="size-3.5" aria-hidden="true" />
      )}
      <span>{added ? addedLabel : label}</span>
      <span className="sr-only" aria-live="polite">
        {added ? addedLabel : ""}
      </span>
    </button>
  );
}
