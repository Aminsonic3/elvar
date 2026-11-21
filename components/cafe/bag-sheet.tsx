"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { Minus, Phone, Plus, Trash2, X } from "lucide-react";
import {
  cafeBrand,
  cafeCopy,
  cafeItemIndex,
} from "@/lib/cafe-menu";
import { formatPrice, toPersianDigits } from "@/lib/cafe-format";
import { scrollToSection } from "@/lib/cafe-scroll";
import { useBag } from "./bag-provider";
import { CupMark } from "./ornament";
import { Price } from "./price";

export function BagSheet() {
  const {
    lines,
    count,
    subtotal,
    isOpen,
    setOpen,
    remove,
    setQty,
    clear,
  } = useBag();

  const closeAndBrowse = () => {
    setOpen(false);
    window.setTimeout(() => scrollToSection("menu", 90), 160);
  };

  return (
    <DialogPrimitive.Root open={isOpen} onOpenChange={setOpen}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop className="cafe-portal fixed inset-0 z-[70] bg-[var(--cafe-ink)]/70 backdrop-blur-sm transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <DialogPrimitive.Popup
          dir="rtl"
          lang="fa"
          className="cafe-portal fixed inset-y-0 end-0 z-[80] flex w-full max-w-md flex-col border-s border-[var(--cafe-line)] bg-[var(--cafe-navy)] text-[var(--cafe-cream)] shadow-[30px_0_100px_rgba(0,0,0,0.55)] outline-none transition-transform duration-400 data-ending-style:-translate-x-full data-starting-style:-translate-x-full"
        >
          <div className="flex items-center justify-between gap-4 border-b border-[var(--cafe-line)] px-5 py-5">
            <div>
              <DialogPrimitive.Title className="cafe-nastaliq text-2xl text-[var(--cafe-gold-soft)]">
                {cafeCopy.bag.title}
              </DialogPrimitive.Title>
              <p className="cafe-eyebrow-fa mt-1 text-[9px] text-[var(--cafe-muted)]">
                {count > 0
                  ? `${toPersianDigits(count)} ${cafeCopy.bag.count}`
                  : "هنوز چیزی انتخاب نکرده‌اید"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={cafeCopy.close}
              className="grid size-9 place-items-center rounded-full text-[var(--cafe-muted)] transition-colors hover:bg-white/5 hover:text-[var(--cafe-cream)]"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          {lines.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
              <CupMark className="size-20 text-[var(--cafe-gold)]/50" />
              <p className="cafe-nastaliq mt-6 text-2xl text-[var(--cafe-cream)]">
                {cafeCopy.bag.empty}
              </p>
              <p className="mt-2 max-w-[17rem] text-[12.5px] leading-relaxed text-[var(--cafe-muted)]">
                {cafeCopy.bag.emptyBody}
              </p>
              <button
                type="button"
                onClick={closeAndBrowse}
                className="cafe-eyebrow-fa mt-8 rounded-full border border-[var(--cafe-gold)]/60 px-6 py-3 text-[11px] text-[var(--cafe-gold-soft)] transition-colors duration-300 hover:bg-[var(--cafe-gold)] hover:text-[var(--cafe-ink)]"
              >
                {cafeCopy.bag.emptyCta}
              </button>
            </div>
          ) : (
            <>
              <ul className="cafe-scroll min-h-0 flex-1 overflow-y-auto px-5">
                {lines.map((line) => {
                  const item = cafeItemIndex.get(line.id);
                  if (!item) return null;

                  return (
                    <li
                      key={line.id}
                      className="flex gap-4 border-b border-[var(--cafe-line)] py-5"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-[14px] font-medium text-[var(--cafe-cream)]">
                          {item.name}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] text-[var(--cafe-muted)]">
                          {item.note}
                        </p>

                        <div className="mt-3 flex items-center gap-3">
                          <div className="inline-flex items-center rounded-full border border-[var(--cafe-line)]">
                            <button
                              type="button"
                              onClick={() => setQty(line.id, line.qty - 1)}
                              aria-label={`${cafeCopy.bag.decrease} — ${item.name}`}
                              className="grid size-7 place-items-center rounded-full text-[var(--cafe-cream-dim)] transition-colors hover:text-[var(--cafe-gold)]"
                            >
                              <Minus className="size-3.5" aria-hidden="true" />
                            </button>
                            <span className="cafe-mono-fa min-w-6 text-center text-[12px]">
                              {toPersianDigits(line.qty)}
                            </span>
                            <button
                              type="button"
                              onClick={() => setQty(line.id, line.qty + 1)}
                              aria-label={`${cafeCopy.bag.increase} — ${item.name}`}
                              className="grid size-7 place-items-center rounded-full text-[var(--cafe-cream-dim)] transition-colors hover:text-[var(--cafe-gold)]"
                            >
                              <Plus className="size-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => remove(line.id)}
                            className="inline-flex items-center gap-1 text-[10px] text-[var(--cafe-muted)] transition-colors hover:text-[var(--cafe-gold)]"
                          >
                            <Trash2 className="size-3" aria-hidden="true" />
                            {cafeCopy.bag.remove}
                          </button>
                        </div>
                      </div>

                      <div className="shrink-0 text-end">
                        <Price
                          value={item.price * line.qty}
                          className="cafe-mono text-[12.5px] text-[var(--cafe-gold-soft)]"
                        />
                        <p className="mt-1 text-[9px] text-[var(--cafe-muted)]">
                          هر عدد {formatPrice(item.price)}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="border-t border-[var(--cafe-line)] px-5 pb-5 pt-4">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="cafe-eyebrow-fa text-[10px] text-[var(--cafe-muted)]">
                    {cafeCopy.bag.subtotal}
                  </span>
                  <Price
                    value={subtotal}
                    suffix
                    className="cafe-mono text-lg text-[var(--cafe-gold-soft)]"
                  />
                </div>

                <p className="mt-3 text-[10.5px] leading-relaxed text-[var(--cafe-muted)]">
                  {cafeCopy.bag.serviceNote}
                </p>

                <a
                  href={cafeBrand.phoneHref}
                  className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--cafe-gold)] text-[13px] font-medium text-[var(--cafe-ink)] transition-colors duration-300 hover:bg-[var(--cafe-gold-soft)]"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  {cafeCopy.bag.order}
                </a>

                <button
                  type="button"
                  onClick={clear}
                  className="mt-3 w-full text-center text-[10px] text-[var(--cafe-muted)] transition-colors hover:text-[var(--cafe-gold)]"
                >
                  {cafeCopy.bag.clear}
                </button>
              </div>
            </>
          )}
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
