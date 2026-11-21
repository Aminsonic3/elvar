import { ArrowUp, Phone } from "lucide-react";
import { cafeBrand, cafeCopy, cafeNav } from "@/lib/cafe-menu";
import { CupMark, InstagramMark } from "./ornament";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--cafe-line)] bg-[var(--cafe-ink-2)]">
      <div className="cafe-container relative z-10 pt-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <CupMark className="size-8 text-[var(--cafe-gold)]" />
              <div>
                <p className="cafe-nastaliq text-2xl leading-[1.6] text-[var(--cafe-gold-soft)]">
                  {cafeBrand.name}
                </p>
                <p className="cafe-eyebrow text-[7.5px] text-[var(--cafe-muted)]">
                  {cafeBrand.subtitle}
                </p>
              </div>
            </div>
            <p className="cafe-nastaliq mt-4 max-w-[16rem] text-[13px] leading-[2.1] text-[var(--cafe-muted)]">
              {cafeCopy.footer.tagline}
            </p>
          </div>

          <nav
            aria-label={cafeCopy.navLabel}
            className="flex flex-wrap gap-x-8 gap-y-3"
          >
            {cafeNav.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="cafe-underline pb-1 text-[12px] text-[var(--cafe-cream-dim)] transition-colors hover:text-[var(--cafe-gold)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <a
              href={cafeBrand.phoneHref}
              dir="ltr"
              className="inline-flex items-center gap-2 text-[12px] text-[var(--cafe-cream-dim)] transition-colors hover:text-[var(--cafe-gold)]"
            >
              <Phone className="size-3.5 text-[var(--cafe-gold)]" aria-hidden="true" />
              {cafeBrand.phone}
            </a>
            <a
              href={cafeBrand.instagramHref}
              target="_blank"
              rel="noreferrer"
              dir="ltr"
              className="inline-flex items-center gap-2 text-[12px] text-[var(--cafe-muted)] transition-colors hover:text-[var(--cafe-gold)]"
            >
              <InstagramMark
                className="size-3.5 text-[var(--cafe-gold)]"
              />
              {cafeBrand.instagram}
            </a>
            <span className="cafe-eyebrow-fa mt-1 text-[9px] text-[var(--cafe-muted)]">
              {cafeBrand.hours}
            </span>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-[var(--cafe-line)] py-5">
          <span className="cafe-eyebrow-fa text-[9px] text-[var(--cafe-muted)]">
            {cafeCopy.footer.rights}
          </span>
          <span className="order-last inline-flex w-full flex-wrap items-center justify-center gap-x-1.5 gap-y-1 sm:order-none sm:w-auto">
            <span
              aria-hidden="true"
              className="hidden h-px w-4 shrink-0 bg-[var(--cafe-line-strong)] sm:inline-block"
            />
            <span className="cafe-eyebrow-fa text-[9.5px] text-[var(--cafe-muted)]">
              {cafeCopy.footer.designerLabel}
            </span>
            <a
              href={cafeCopy.footer.designerHref}
              target="_blank"
              rel="noreferrer"
              className="cafe-underline cafe-mono-fa whitespace-nowrap pb-0.5 text-[10px] font-medium text-[var(--cafe-gold-soft)] transition-colors hover:text-[var(--cafe-gold)]"
            >
              {cafeCopy.footer.designerName}
            </a>
          </span>
          <a
            href="#home"
            className="group inline-flex items-center gap-2 text-[9px] text-[var(--cafe-muted)] transition-colors hover:text-[var(--cafe-gold)]"
          >
            <ArrowUp
              className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
            {cafeCopy.footer.top}
          </a>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="cafe-nastaliq pointer-events-none relative z-0 -mb-[0.13em] select-none whitespace-nowrap text-center text-[clamp(7rem,25vw,20rem)] leading-[1.1] text-[var(--cafe-cream)]/5"
      >
        {cafeBrand.name}
      </p>
    </footer>
  );
}
