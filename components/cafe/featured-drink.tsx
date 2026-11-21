import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { cafeCopy, cafeFeatured } from "@/lib/cafe-menu";
import { AddToBag } from "./add-to-bag";
import { Price } from "./price";
import { Reveal } from "./reveal";

export function FeaturedDrink() {
  return (
    <section
      aria-labelledby="featured-title"
      className="relative overflow-hidden border-y border-[var(--cafe-line)] bg-[var(--cafe-surface)]/35"
    >
      <div className="grid lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] w-full lg:aspect-auto lg:h-full lg:min-h-[620px]">
            <Image
              src={cafeFeatured.image}
              alt="فنجان قهوهٔ دمی ماهور با لاته‌آرت و بخار"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-[52%_50%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--cafe-ink)]/70 via-transparent to-transparent"
            />
            <div
              aria-hidden="true"
              className="cafe-grain pointer-events-none absolute inset-0"
            />
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal className="flex h-full flex-col justify-center px-5 py-16 md:px-12 lg:px-16 lg:py-20">
            <div className="flex items-center gap-4">
              <span className="cafe-eyebrow-fa text-[10px] text-[var(--cafe-gold)]">
                {cafeCopy.featured.eyebrow}
              </span>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-[var(--cafe-line)]"
              />
            </div>

            <h2
              id="featured-title"
              className="cafe-nastaliq mt-5 text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.6] text-[var(--cafe-cream)]"
            >
              {cafeFeatured.name}
            </h2>

            <p className="cafe-eyebrow-fa mt-1 text-[9.5px] text-[var(--cafe-gold)]/70">
              {cafeFeatured.origin}
            </p>

            <p className="mt-6 max-w-md text-[13px] leading-[2] text-[var(--cafe-muted)]">
              {cafeFeatured.story}
            </p>

            <dl className="mt-9 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-[var(--cafe-line)] pt-6">
              {cafeFeatured.specs.map((spec) => (
                <div key={spec.label}>
                  <dt className="cafe-eyebrow-fa text-[9px] text-[var(--cafe-muted)]">
                    {spec.label}
                  </dt>
                  <dd className="mt-1 text-[12.5px] text-[var(--cafe-cream-dim)]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-9 flex flex-wrap items-center justify-between gap-5 border-t border-[var(--cafe-line)] pt-6">
              <div className="flex items-center gap-4">
                <AddToBag
                  id={cafeFeatured.id}
                  name={cafeFeatured.name}
                  variant="featured"
                />
                <span className="cafe-mono text-lg text-[var(--cafe-gold-soft)]">
                  <Price value={cafeFeatured.price} />
                </span>
              </div>

              <a
                href="#filter"
                className="group inline-flex items-center gap-3 text-[12px] text-[var(--cafe-cream-dim)] transition-colors hover:text-[var(--cafe-gold)]"
              >
                {cafeCopy.featured.cta}
                <ArrowLeft
                  className="size-4 transition-transform duration-500 group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
