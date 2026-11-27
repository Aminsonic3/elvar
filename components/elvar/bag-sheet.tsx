"use client";

import Image from "next/image";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { menuItemIndex } from "@/lib/elvar/menu";
import { formatNumber, formatPrice, pick } from "@/lib/elvar/format";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { useBag } from "./bag-provider";
import { useLanguage } from "./language-provider";

export function BagSheet({ fontClassName }: { fontClassName?: string }) {
  const { lines, count, subtotal, isOpen, setOpen, remove, setQty, clear } =
    useBag();
  const { lang, dir, copy } = useLanguage();
  const reduced = useReducedMotion();

  const closeAndBrowse = () => {
    setOpen(false);
    window.setTimeout(() => {
      document.getElementById("menu")?.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
    }, 220);
  };

  const countLabel = `${formatNumber(count, lang)} ${
    count === 1 && lang === "en" ? copy.bag.item : copy.bag.items
  }`;

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent
        side={dir === "rtl" ? "left" : "right"}
        dir={dir}
        lang={lang}
        showCloseButton={false}
        overlayClassName="elvar-portal z-[70] bg-[#070706]/80 backdrop-blur-md"
        className={cn(
          "elvar-portal elvar-sheet z-[80] w-full gap-0 border-0 p-0 sm:max-w-[440px]",
          fontClassName,
        )}
      >
        <div className="elvar-sheet__head">
          <div>
            <SheetTitle className="elvar-sheet__title">
              {copy.bag.title}
            </SheetTitle>
            <p className="elvar-sheet__subtotal-label mt-1">
              {countLabel}
            </p>
          </div>
          <SheetClose aria-label={copy.bag.close} className="elvar-sheet__close">
            <X className="size-4" aria-hidden="true" />
          </SheetClose>
        </div>

        <SheetDescription className="sr-only">
          {copy.bag.description}
        </SheetDescription>

        {lines.length === 0 ? (
          <div className="elvar-sheet__empty">
            <span className="elvar-sheet__empty-icon">
              <ShoppingBag className="size-7" aria-hidden="true" />
            </span>
            <p className="elvar-sheet__empty-title">{copy.bag.empty}</p>
            <p className="elvar-sheet__empty-body">{copy.bag.emptyBody}</p>
            <button
              type="button"
              onClick={closeAndBrowse}
              className="elvar-btn elvar-btn--gold mt-4"
            >
              {copy.bag.browse}
            </button>
          </div>
        ) : (
          <>
            <div className="elvar-sheet__body">
              <ul className="elvar-bag-list">
                {lines.map((line) => {
                  const item = menuItemIndex.get(line.id);
                  if (!item) return null;

                  return (
                    <li key={line.id} className="elvar-bag-line">
                      <div className="elvar-bag-line__media">
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>

                      <div className="elvar-bag-line__body">
                        <p className="elvar-bag-line__name">
                          {pick(item.name, lang)}
                        </p>
                        <p className="elvar-bag-line__meta">
                          {formatPrice(item.price, lang)}
                        </p>

                        <div className="elvar-bag-line__bottom">
                          <div className="elvar-qty">
                            <button
                              type="button"
                              onClick={() => setQty(line.id, line.qty - 1)}
                              aria-label={`${copy.bag.decrease} — ${pick(
                                item.name,
                                lang,
                              )}`}
                            >
                              <Minus className="size-3" aria-hidden="true" />
                            </button>
                            <span>{formatNumber(line.qty, lang)}</span>
                            <button
                              type="button"
                              onClick={() => setQty(line.id, line.qty + 1)}
                              aria-label={`${copy.bag.increase} — ${pick(
                                item.name,
                                lang,
                              )}`}
                            >
                              <Plus className="size-3" aria-hidden="true" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => remove(line.id)}
                            className="elvar-bag-line__remove"
                          >
                            <Trash2 className="size-3" aria-hidden="true" />
                            {copy.bag.remove}
                          </button>
                        </div>
                      </div>

                      <p className="elvar-price elvar-bag-line__price">
                        {formatPrice(item.price * line.qty, lang)}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="elvar-sheet__footer">
              <div className="elvar-sheet__subtotal">
                <span className="elvar-sheet__subtotal-label">
                  {copy.bag.subtotal}
                </span>
                <span className="elvar-price text-base">
                  {formatPrice(subtotal, lang)}
                </span>
              </div>

              <p className="elvar-sheet__note">{copy.bag.note}</p>

              <div className="elvar-sheet__actions">
                <button
                  type="button"
                  onClick={closeAndBrowse}
                  className="elvar-btn elvar-btn--gold w-full"
                >
                  {copy.bag.browse}
                </button>
                <button
                  type="button"
                  onClick={clear}
                  className="elvar-sheet__clear"
                >
                  {copy.bag.clear}
                </button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
