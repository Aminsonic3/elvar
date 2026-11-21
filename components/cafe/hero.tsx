import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { cafeBrand, cafeCopy } from "@/lib/cafe-menu";
import { HeroOrnament } from "./ornament";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] overflow-hidden bg-[var(--cafe-ink)]"
    >
      <div className="cafe-container relative z-10 flex flex-col justify-start pb-10 pt-28 lg:grid lg:min-h-[100svh] lg:grid-cols-12 lg:items-center lg:justify-normal lg:pb-20 lg:pt-24">
        <div className="relative isolate lg:col-span-5">
          <HeroOrnament className="pointer-events-none absolute -start-6 -top-2 -z-10 hidden h-[540px] w-[740px] opacity-60 lg:block" />

          <div className="cafe-rise flex items-center gap-4">
            <span className="cafe-eyebrow text-[10px] text-[var(--cafe-gold)]">
              {cafeBrand.subtitle}
            </span>
            <span
              aria-hidden="true"
              className="h-px w-10 bg-[var(--cafe-line-strong)]"
            />
            <span className="cafe-eyebrow-fa text-[10px] text-[var(--cafe-muted)]">
              {cafeCopy.hero.meta}
            </span>
          </div>

          <h1
            className="cafe-rise cafe-nastaliq cafe-gold-text mt-4 text-[clamp(5.5rem,15vw,10.5rem)] leading-[1.4] lg:mt-2 lg:leading-[1.45]"
            style={{ animationDelay: "120ms" }}
          >
            {cafeBrand.name}
          </h1>

          <div
            className="cafe-rise mt-4 flex items-center gap-4 lg:mt-2"
            style={{ animationDelay: "240ms" }}
          >
            <span
              aria-hidden="true"
              className="hidden h-px w-14 bg-gradient-to-l from-[var(--cafe-gold)]/60 to-transparent sm:block"
            />
            <p className="cafe-nastaliq text-[clamp(1.35rem,2.3vw,1.95rem)] leading-[2] text-[var(--cafe-cream)]">
              {cafeBrand.tagline}
            </p>
          </div>

          <div
            className="cafe-rise mt-10 flex flex-wrap items-center gap-6"
            style={{ animationDelay: "360ms" }}
          >
            <a
              href="#menu"
              className="group inline-flex h-12 items-center gap-3 rounded-full border border-[var(--cafe-gold)]/65 px-7 text-[13px] text-[var(--cafe-gold-soft)] transition-all duration-500 hover:bg-[var(--cafe-gold)] hover:text-[var(--cafe-ink)]"
            >
              {cafeCopy.hero.cta}
              <ArrowLeft
                className="size-4 transition-transform duration-500 group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </a>
            <span className="cafe-eyebrow hidden text-[9px] text-[var(--cafe-muted)] sm:block">
              {cafeBrand.issue}
            </span>
          </div>

          <div className="cafe-rise mt-12 hidden items-center gap-6 border-t border-[var(--cafe-line)] pt-5 lg:flex">
            <span className="cafe-mono-fa text-[11px] text-[var(--cafe-cream-dim)]">
              {cafeBrand.hours}
            </span>
            <span
              aria-hidden="true"
              className="h-1 w-1 rounded-full bg-[var(--cafe-gold)]/60"
            />
            <span className="text-[11px] text-[var(--cafe-muted)]">
              {cafeBrand.address}
            </span>
          </div>
        </div>
      </div>

      {/* One image for both layouts — swap this file for a high-res render. */}
      <div className="relative h-[54svh] w-full overflow-hidden lg:absolute lg:inset-y-0 lg:end-0 lg:h-auto lg:w-[61%]">
        <Image
          src="/cafe/hero-atelier.jpg"
          alt="فضای کافه ماهور؛ نور گرم چراغ‌ها و فنجان قهوه با لاته‌آرت"
          fill
          preload
          loading="eager"
          sizes="(max-width: 1023px) 100vw, 62vw"
          className="object-cover object-[68%_48%] lg:object-[78%_50%]"
        />

        {/* Soften the seam between photo (left) and type (right). */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 start-0 hidden w-[14%] bg-gradient-to-r from-transparent to-[var(--cafe-ink)] lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[var(--cafe-ink)] to-transparent lg:hidden"
        />
        <div
          aria-hidden="true"
          className="cafe-hero-bottom pointer-events-none absolute inset-x-0 bottom-0 h-[45%]"
        />
        <div
          aria-hidden="true"
          className="cafe-grain pointer-events-none absolute inset-0"
        />

        <div className="absolute bottom-8 end-8 z-10 hidden items-center gap-3 lg:flex">
          <span className="cafe-eyebrow cafe-vertical text-[8px] text-[var(--cafe-gold)]/70">
            {cafeCopy.hero.scroll}
          </span>
          <span
            aria-hidden="true"
            className="h-16 w-px bg-gradient-to-b from-[var(--cafe-gold)]/50 to-transparent"
          />
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-5 lg:hidden">
          <p className="max-w-[14rem] text-[10.5px] leading-relaxed text-[var(--cafe-cream-dim)]">
            {cafeCopy.hero.caption}
          </p>
          <span className="cafe-eyebrow text-[8px] text-[var(--cafe-gold)]/70">
            {cafeBrand.latin}
          </span>
        </div>
      </div>
    </section>
  );
}
