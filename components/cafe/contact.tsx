import Image from "next/image";
import { Clock, MapPin, Phone } from "lucide-react";
import { cafeBrand, cafeCopy } from "@/lib/cafe-menu";
import { InstagramMark } from "./ornament";
import { Reveal } from "./reveal";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 border-t border-[var(--cafe-line)] py-24 md:py-32"
    >
      <div className="cafe-container">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="cafe-eyebrow-fa text-[10px] text-[var(--cafe-gold)]">
                  {cafeCopy.contact.eyebrow}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-[var(--cafe-line)]"
                />
              </div>

              <h2 className="cafe-nastaliq mt-5 text-[clamp(2.5rem,5.2vw,4.4rem)] leading-[1.7] text-[var(--cafe-cream)]">
                {cafeCopy.contact.title}
              </h2>

              <dl className="mt-9 border-t border-[var(--cafe-line)]">
                <div className="grid grid-cols-[28px_88px_1fr] items-start gap-3 border-b border-[var(--cafe-line)] py-4">
                  <MapPin
                    className="mt-0.5 size-4 text-[var(--cafe-gold)]/80"
                    aria-hidden="true"
                  />
                  <dt className="cafe-eyebrow-fa text-[9px] text-[var(--cafe-muted)]">
                    {cafeCopy.contact.addressLabel}
                  </dt>
                  <dd className="text-[12.5px] leading-relaxed text-[var(--cafe-cream-dim)]">
                    {cafeBrand.address}
                  </dd>
                </div>

                <div className="grid grid-cols-[28px_88px_1fr] items-start gap-3 border-b border-[var(--cafe-line)] py-4">
                  <Clock
                    className="mt-0.5 size-4 text-[var(--cafe-gold)]/80"
                    aria-hidden="true"
                  />
                  <dt className="cafe-eyebrow-fa text-[9px] text-[var(--cafe-muted)]">
                    {cafeCopy.contact.hoursLabel}
                  </dt>
                  <dd className="cafe-mono-fa text-[12.5px] text-[var(--cafe-cream-dim)]">
                    {cafeBrand.hours}
                  </dd>
                </div>

                <div className="grid grid-cols-[28px_88px_1fr] items-start gap-3 border-b border-[var(--cafe-line)] py-4">
                  <Phone
                    className="mt-0.5 size-4 text-[var(--cafe-gold)]/80"
                    aria-hidden="true"
                  />
                  <dt className="cafe-eyebrow-fa text-[9px] text-[var(--cafe-muted)]">
                    {cafeCopy.contact.phoneLabel}
                  </dt>
                  <dd>
                    <a
                      href={cafeBrand.phoneHref}
                      dir="ltr"
                      className="cafe-mono inline-block text-[12.5px] text-[var(--cafe-cream-dim)] transition-colors hover:text-[var(--cafe-gold)]"
                    >
                      {cafeBrand.phone}
                    </a>
                  </dd>
                </div>

                <div className="grid grid-cols-[28px_88px_1fr] items-start gap-3 border-b border-[var(--cafe-line)] py-4">
                  <InstagramMark
                    className="mt-0.5 size-4 text-[var(--cafe-gold)]/80"
                  />
                  <dt className="cafe-eyebrow-fa text-[9px] text-[var(--cafe-muted)]">
                    {cafeCopy.contact.instagramLabel}
                  </dt>
                  <dd>
                    <a
                      href={cafeBrand.instagramHref}
                      target="_blank"
                      rel="noreferrer"
                      dir="ltr"
                      className="cafe-mono inline-block text-[12.5px] text-[var(--cafe-cream-dim)] transition-colors hover:text-[var(--cafe-gold)]"
                    >
                      {cafeBrand.instagram}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <a
                  href={cafeBrand.phoneHref}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--cafe-gold)]/60 px-6 text-[12px] text-[var(--cafe-gold-soft)] transition-colors duration-300 hover:bg-[var(--cafe-gold)] hover:text-[var(--cafe-ink)]"
                >
                  <Phone className="size-3.5" aria-hidden="true" />
                  {cafeCopy.contact.call}
                </a>
                <span className="text-[10.5px] text-[var(--cafe-muted)]">
                  {cafeCopy.contact.mapNote}
                </span>
              </div>

              <p className="mt-7 max-w-sm text-[11px] leading-relaxed text-[var(--cafe-gold)]/65">
                {cafeCopy.contact.note}
              </p>
            </Reveal>
          </div>

          <figure className="relative lg:col-span-5 lg:col-start-8 lg:mt-10">
            <Reveal delay={120}>
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src="/cafe/hero-interior.jpg"
                  alt="سالن کافه ماهور با چوب تیره و نور گرم"
                  fill
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-cover object-[45%_50%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--cafe-ink)]/75 via-transparent to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="cafe-grain pointer-events-none absolute inset-0"
                />
                <figcaption className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-5">
                  <span className="cafe-eyebrow-fa text-[9px] text-[var(--cafe-cream-dim)]">
                    {cafeCopy.contact.caption}
                  </span>
                  <span className="cafe-eyebrow text-[8px] text-[var(--cafe-gold)]/70">
                    TEHRAN
                  </span>
                </figcaption>
              </div>
            </Reveal>
          </figure>
        </div>
      </div>
    </section>
  );
}
