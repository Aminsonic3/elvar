"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Search, X } from "lucide-react";
import { cafeAllItems, cafeCopy, type CafeSearchItem } from "@/lib/cafe-menu";
import { formatPrice, normalizeFa, toPersianDigits } from "@/lib/cafe-format";
import { scrollToSection } from "@/lib/cafe-scroll";
import { cn } from "@/lib/utils";

export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<HTMLDivElement | null>(null);

  const results = useMemo(() => {
    const needle = normalizeFa(query);
    if (!needle) return cafeAllItems.slice(0, 5);

    const scored: { item: CafeSearchItem; score: number }[] = [];

    for (const item of cafeAllItems) {
      const name = normalizeFa(item.name);
      const haystack = normalizeFa(
        `${item.name} ${item.note} ${item.origin ?? ""} ${item.categoryName}`,
      );

      if (!haystack.includes(needle)) continue;

      let score = 1;
      if (name.startsWith(needle)) score = 4;
      else if (name.includes(needle)) score = 3;
      else if (normalizeFa(item.note).includes(needle)) score = 2;

      scored.push({ item, score });
    }

    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((entry) => entry.item);
  }, [query]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(true);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onOpenChange]);

  const handleOpenChange = (next: boolean) => {
    onOpenChange(next);
    if (!next) {
      setQuery("");
      setActiveIndex(0);
    }
  };

  const select = (item: CafeSearchItem) => {
    handleOpenChange(false);
    window.setTimeout(() => scrollToSection(`item-${item.id}`, 110), 140);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => Math.min(results.length - 1, index + 1));
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(0, index - 1));
      return;
    }

    if (event.key === "Enter" && results[activeIndex]) {
      event.preventDefault();
      select(results[activeIndex]);
    }
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={handleOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop className="cafe-portal fixed inset-0 z-[70] bg-[var(--cafe-ink)]/75 backdrop-blur-md transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <DialogPrimitive.Popup
          dir="rtl"
          lang="fa"
          className="cafe-portal fixed left-1/2 top-[10vh] z-[80] flex max-h-[80svh] w-[calc(100%-1.5rem)] max-w-2xl -translate-x-1/2 flex-col overflow-hidden rounded-2xl border border-[var(--cafe-line)] bg-[var(--cafe-navy)] text-[var(--cafe-cream)] shadow-[0_40px_120px_rgba(0,0,0,0.6)] outline-none transition-all duration-300 data-ending-style:opacity-0 data-ending-style:scale-95 data-starting-style:opacity-0 data-starting-style:scale-95"
        >
          <DialogPrimitive.Title className="sr-only">
            {cafeCopy.search.title}
          </DialogPrimitive.Title>

          <div className="flex items-center gap-3 border-b border-[var(--cafe-line)] px-5 py-4">
            <Search
              className="size-[18px] shrink-0 text-[var(--cafe-gold)]"
              aria-hidden="true"
            />
            <input
              autoFocus
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={onKeyDown}
              placeholder={cafeCopy.search.placeholder}
              aria-label={cafeCopy.search.title}
              role="combobox"
              aria-expanded="true"
              aria-controls="cafe-search-results"
              aria-autocomplete="list"
              aria-activedescendant={
                results[activeIndex]
                  ? `cafe-search-option-${results[activeIndex].id}`
                  : undefined
              }
              className="cafe-scroll h-9 min-w-0 flex-1 bg-transparent text-[15px] text-[var(--cafe-cream)] outline-none placeholder:text-[var(--cafe-muted)]/70"
            />
            <kbd className="cafe-eyebrow hidden rounded border border-[var(--cafe-line)] px-1.5 py-1 text-[8px] text-[var(--cafe-muted)] sm:block">
              ESC
            </kbd>
            <button
              type="button"
              onClick={() => handleOpenChange(false)}
              aria-label={cafeCopy.close}
              className="grid size-8 place-items-center rounded-full text-[var(--cafe-muted)] transition-colors hover:bg-white/5 hover:text-[var(--cafe-cream)]"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <div
            ref={listRef}
            className="cafe-scroll min-h-0 flex-1 overflow-y-auto px-2 py-2"
          >
            {!query ? (
              <p className="cafe-eyebrow-fa px-3 pb-1 pt-2 text-[10px] text-[var(--cafe-gold)]/80">
                {cafeCopy.search.emptyHint}
              </p>
            ) : null}

            {results.length ? (
              <ul
                id="cafe-search-results"
                role="listbox"
                aria-label={cafeCopy.search.title}
              >
                {results.map((item, index) => (
                  <li
                    key={item.id}
                    id={`cafe-search-option-${item.id}`}
                    role="option"
                    aria-selected={index === activeIndex}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => select(item)}
                      className={cn(
                        "flex w-full items-center gap-4 rounded-xl px-3 py-3 text-start transition-colors duration-200",
                        index === activeIndex
                          ? "bg-[var(--cafe-gold)]/10"
                          : "hover:bg-white/[0.03]",
                      )}
                    >
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <span className="text-[14.5px] font-medium text-[var(--cafe-cream)]">
                            {item.name}
                          </span>
                          <span className="cafe-eyebrow-fa text-[9px] text-[var(--cafe-muted)]">
                            {item.categoryName}
                          </span>
                        </span>
                        <span className="mt-1 block truncate text-[12px] text-[var(--cafe-muted)]">
                          {item.note}
                        </span>
                      </span>
                      <span className="cafe-mono shrink-0 text-[12px] text-[var(--cafe-gold-soft)]">
                        {formatPrice(item.price)}
                      </span>
                      <ArrowLeft
                        className={cn(
                          "size-4 shrink-0 transition-opacity",
                          index === activeIndex
                            ? "text-[var(--cafe-gold)] opacity-100"
                            : "opacity-0",
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="px-4 py-12 text-center">
                <p className="text-[14px] text-[var(--cafe-cream-dim)]">
                  {cafeCopy.search.empty}
                </p>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-[var(--cafe-line)] px-5 py-3">
            <span className="cafe-eyebrow-fa text-[9px] text-[var(--cafe-muted)]">
              {query
                ? `${toPersianDigits(results.length)} ${cafeCopy.search.results}`
                : "ماهور · منوی امروز"}
            </span>
            <span className="cafe-eyebrow text-[8px] text-[var(--cafe-muted)]">
              {cafeCopy.search.hint}
            </span>
          </div>
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
