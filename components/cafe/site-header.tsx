"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { useEffect, useState } from "react";
import {
  Menu,
  Phone,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { cafeBrand, cafeCopy, cafeNav } from "@/lib/cafe-menu";
import { toPersianDigits } from "@/lib/cafe-format";
import { cn } from "@/lib/utils";
import { useBag } from "./bag-provider";
import { BagSheet } from "./bag-sheet";
import { CupMark, InstagramMark } from "./ornament";
import { SearchDialog } from "./search-dialog";

const SECTION_IDS = cafeNav.map((link) => link.href.slice(1));

export function SiteHeader() {
  const { count, openBag } = useBag();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    const frame = requestAnimationFrame(onScroll);

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((element): element is HTMLElement => element !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-42% 0px -50% 0px", threshold: [0, 0.15, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-500",
          scrolled
            ? "border-b border-[var(--cafe-line)] bg-[var(--cafe-ink)]/86 backdrop-blur-xl"
            : "border-b border-transparent",
        )}
      >
        {!scrolled ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-[var(--cafe-ink)]/85 via-[var(--cafe-ink)]/35 to-transparent"
          />
        ) : null}

        <div className="cafe-container relative flex h-[76px] items-center justify-between gap-4">
          <a
            href="#home"
            className="group flex items-center gap-3"
            aria-label={`${cafeBrand.name} — ${cafeBrand.subtitle}`}
          >
            <CupMark className="size-9 text-[var(--cafe-gold)] transition-transform duration-500 group-hover:-translate-y-0.5" />
            <span className="flex flex-col">
              <span className="cafe-nastaliq -mb-1 text-[1.65rem] leading-[1.5] text-[var(--cafe-gold-soft)]">
                {cafeBrand.name}
              </span>
              <span className="cafe-eyebrow text-[8px] text-[var(--cafe-muted)]">
                {cafeBrand.subtitle}
              </span>
            </span>
          </a>

          <nav
            aria-label={cafeCopy.navLabel}
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-10 lg:flex"
          >
            {cafeNav.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  data-active={isActive ? "true" : "false"}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "cafe-underline pb-1 text-[13.5px] transition-colors duration-300",
                    isActive
                      ? "text-[var(--cafe-gold)]"
                      : "text-[var(--cafe-cream-dim)] hover:text-[var(--cafe-cream)]",
                  )}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={openBag}
              aria-label={
                count > 0
                  ? `${cafeCopy.bag.trigger} — ${toPersianDigits(count)} ${cafeCopy.bag.count}`
                  : cafeCopy.bag.trigger
              }
              className="relative grid size-10 place-items-center rounded-full text-[var(--cafe-cream-dim)] transition-colors duration-300 hover:text-[var(--cafe-gold)]"
            >
              <ShoppingBag className="size-[19px]" aria-hidden="true" />
              {count > 0 ? (
                <span className="cafe-badge-in absolute -top-0.5 end-0 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-[var(--cafe-gold)] px-1 text-[9px] font-semibold text-[var(--cafe-ink)]">
                  {toPersianDigits(count)}
                </span>
              ) : null}
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={cafeCopy.search.trigger}
              className="group grid size-10 place-items-center rounded-full text-[var(--cafe-cream-dim)] transition-colors duration-300 hover:text-[var(--cafe-gold)]"
            >
              <Search className="size-[19px]" aria-hidden="true" />
            </button>

            <DialogPrimitive.Root open={menuOpen} onOpenChange={setMenuOpen}>
              <DialogPrimitive.Trigger
                aria-label={cafeCopy.menuButton}
                className="grid size-10 place-items-center rounded-full text-[var(--cafe-cream-dim)] transition-colors duration-300 hover:text-[var(--cafe-gold)] lg:hidden"
              >
                <Menu className="size-5" aria-hidden="true" />
              </DialogPrimitive.Trigger>

              <DialogPrimitive.Portal>
                <DialogPrimitive.Backdrop className="cafe-portal fixed inset-0 z-[70] bg-[var(--cafe-ink)]/80 backdrop-blur-md transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0" />
                <DialogPrimitive.Popup
                  dir="rtl"
                  lang="fa"
                  className="cafe-portal fixed inset-0 z-[80] flex flex-col bg-[var(--cafe-navy)] text-[var(--cafe-cream)] outline-none transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0"
                >
                  <DialogPrimitive.Title className="sr-only">
                    {cafeCopy.menuButton}
                  </DialogPrimitive.Title>

                  <div className="flex items-center justify-between border-b border-[var(--cafe-line)] px-5 py-5">
                    <div className="flex items-center gap-3">
                      <CupMark className="size-8 text-[var(--cafe-gold)]" />
                      <div className="flex flex-col">
                        <span className="cafe-nastaliq text-xl leading-[1.5] text-[var(--cafe-gold-soft)]">
                          {cafeBrand.name}
                        </span>
                        <span className="cafe-eyebrow text-[7.5px] text-[var(--cafe-muted)]">
                          {cafeBrand.subtitle}
                        </span>
                      </div>
                    </div>
                    <DialogPrimitive.Close
                      aria-label={cafeCopy.close}
                      className="grid size-10 place-items-center rounded-full text-[var(--cafe-muted)] transition-colors hover:text-[var(--cafe-cream)]"
                    >
                      <X className="size-5" aria-hidden="true" />
                    </DialogPrimitive.Close>
                  </div>

                  <nav
                    aria-label={cafeCopy.navLabel}
                    className="flex flex-1 flex-col justify-start gap-1 px-8 pt-12"
                  >
                    <p className="cafe-eyebrow-fa mb-3 text-[10px] text-[var(--cafe-gold)]/70">
                      منو
                    </p>
                    {cafeNav.map((link, index) => (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-baseline justify-between border-b border-[var(--cafe-line)] py-4"
                      >
                        <span className="cafe-nastaliq text-[2rem] leading-[1.7] text-[var(--cafe-cream)] transition-colors duration-300 group-hover:text-[var(--cafe-gold)]">
                          {link.label}
                        </span>
                        <span className="cafe-mono text-[10px] text-[var(--cafe-gold)]/60">
                          {toPersianDigits(index + 1).padStart(2, "۰")}
                        </span>
                      </a>
                    ))}
                  </nav>

                  <div className="space-y-4 px-8 pb-8 pt-6">
                    <a
                      href={cafeBrand.phoneHref}
                      className="flex items-center gap-3 text-[13px] text-[var(--cafe-cream-dim)] transition-colors hover:text-[var(--cafe-gold)]"
                      dir="ltr"
                    >
                      <Phone className="size-4 text-[var(--cafe-gold)]" aria-hidden="true" />
                      {cafeBrand.phone}
                    </a>
                    <a
                      href={cafeBrand.instagramHref}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 text-[12px] text-[var(--cafe-muted)] transition-colors hover:text-[var(--cafe-gold)]"
                      dir="ltr"
                    >
                      <InstagramMark className="size-4 text-[var(--cafe-gold)]" />
                      {cafeBrand.instagram}
                    </a>
                    <p className="cafe-eyebrow-fa pt-2 text-[9px] text-[var(--cafe-muted)]">
                      {cafeBrand.hours}
                    </p>
                  </div>
                </DialogPrimitive.Popup>
              </DialogPrimitive.Portal>
            </DialogPrimitive.Root>
          </div>
        </div>
      </header>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
      <BagSheet />
    </>
  );
}
