"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import Image from "next/image";
import { ArrowLeft, X } from "lucide-react";
import {
  cafeCopy,
  cafeItemIndex,
  dietLabels,
  type CafeMenuGroup,
} from "@/lib/cafe-menu";
import { toPersianDigits } from "@/lib/cafe-format";
import { scrollToSection } from "@/lib/cafe-scroll";
import { AddToBag } from "./add-to-bag";
import { GoldPanel } from "./gold-panel";
import { Price } from "./price";

export function CategoryDialog({
  group,
  open,
  onOpenChange,
}: {
  group: CafeMenuGroup;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const items = group.itemIds
    .map((id) => cafeItemIndex.get(id))
    .filter((item): item is NonNullable<typeof item> => item !== undefined);

  const goToMenu = () => {
    onOpenChange(false);
    window.setTimeout(() => scrollToSection(group.targetCategory, 104), 200);
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop className="cafe-portal fixed inset-0 z-[70] bg-[var(--cafe-ink)]/80 backdrop-blur-md transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0" />

        <DialogPrimitive.Popup
          dir="rtl"
          lang="fa"
          className="cafe-portal fixed left-1/2 top-1/2 z-[80] flex max-h-[88svh] w-[calc(100%-1.5rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[1.5rem] border border-[var(--cafe-line)] bg-[#0d0a07] text-[var(--cafe-cream)] shadow-[0_50px_140px_rgba(0,0,0,0.7)] outline-none transition-all duration-300 data-ending-style:opacity-0 data-ending-style:scale-95 data-starting-style:opacity-0 data-starting-style:scale-95"
        >
          <div className="relative h-40 shrink-0 overflow-hidden sm:h-48">
            <Image
              src={group.dialogImage ?? group.image}
              alt={group.alt}
              fill
              sizes="(max-width: 768px) 100vw, 48rem"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0d0a07] via-[#0d0a07]/35 to-transparent"
            />
            <div
              aria-hidden="true"
              className="cafe-grain pointer-events-none absolute inset-0"
            />

            <DialogPrimitive.Close
              aria-label={cafeCopy.close}
              className="absolute start-4 top-4 grid size-9 place-items-center rounded-full border border-white/15 bg-black/35 text-[var(--cafe-cream)] backdrop-blur-sm transition-colors hover:border-[var(--cafe-gold)]/60 hover:text-[var(--cafe-gold)]"
            >
              <X className="size-4" aria-hidden="true" />
            </DialogPrimitive.Close>

            <div className="absolute inset-x-0 bottom-0 px-5 pb-4">
              <span className="cafe-eyebrow text-[8px] text-[var(--cafe-gold)]/75">
                {group.latin}
              </span>
              <DialogPrimitive.Title className="cafe-nastaliq mt-1 text-[2.1rem] leading-[1.6] text-[var(--cafe-cream)] sm:text-[2.5rem]">
                {group.title}
              </DialogPrimitive.Title>
            </div>
          </div>

          <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
            <GoldPanel />

            <div className="relative z-10 flex min-h-0 flex-1 flex-col">
              <div className="flex items-center justify-between gap-4 border-b border-[var(--cafe-line)] px-5 py-3.5">
                <DialogPrimitive.Description className="max-w-lg text-[11.5px] leading-relaxed text-[var(--cafe-muted)]">
                  {group.description}
                </DialogPrimitive.Description>
                <span className="cafe-eyebrow-fa shrink-0 rounded-full bg-[#0b0705]/70 px-2.5 py-1 text-[9px] text-[var(--cafe-gold-soft)]">
                  {toPersianDigits(items.length)} {cafeCopy.menu.showcase.count}
                </span>
              </div>

              <ul className="cafe-scroll min-h-0 flex-1 divide-y divide-[var(--cafe-line)]/60 overflow-y-auto px-5">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-4 py-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                        <p className="text-[14px] font-medium text-[var(--cafe-cream)]">
                          {item.name}
                        </p>
                        {item.diet?.map((diet) => (
                          <span
                            key={diet}
                            className="border border-[var(--cafe-line)] px-1.5 py-0.5 text-[9px] leading-none text-[var(--cafe-muted)]"
                          >
                            {dietLabels[diet]}
                          </span>
                        ))}
                      </div>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-[var(--cafe-muted)]">
                        {item.note}
                      </p>
                      {item.origin ? (
                        <p className="cafe-eyebrow-fa mt-1.5 text-[9px] text-[var(--cafe-gold)]/60">
                          {item.origin}
                        </p>
                      ) : null}
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <span
                        className="cafe-mono rounded-md bg-[#0b0705]/65 px-1.5 py-0.5 text-[12px] font-medium text-[var(--cafe-cream)]"
                        style={{ textShadow: "0 1px 3px rgba(0,0,0,0.85)" }}
                      >
                        <Price value={item.price} />
                      </span>
                      <AddToBag
                        id={item.id}
                        name={item.name}
                        className="bg-[#0b0705]/55 backdrop-blur-[1px]"
                      />
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between gap-4 border-t border-[var(--cafe-line)] px-5 py-4">
                <button
                  type="button"
                  onClick={goToMenu}
                  className="group inline-flex items-center gap-3 text-[11.5px] text-[var(--cafe-gold-soft)] transition-colors hover:text-[var(--cafe-gold)]"
                >
                  {cafeCopy.menu.showcase.dialogCta}
                  <ArrowLeft
                    className="size-4 transition-transform duration-500 group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </button>

                <DialogPrimitive.Close className="text-[11px] text-[var(--cafe-muted)] transition-colors hover:text-[var(--cafe-cream)]">
                  {cafeCopy.close}
                </DialogPrimitive.Close>
              </div>
            </div>
          </div>
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
