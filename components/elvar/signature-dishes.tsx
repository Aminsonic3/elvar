"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { signatureDishes } from "@/lib/elvar/menu";
import { formatPrice, pick } from "@/lib/elvar/format";
import { useLanguage } from "./language-provider";
import { SectionHead } from "./section-head";
import { AddToBag } from "./add-to-bag";

/**
 * Signature-only crops. These do not change the shared menu images used by the
 * bag, menu accordion or Chef's Selection.
 */
const SIGNATURE_IMAGES: Record<string, string> = {
  ribeye: "/elvar/signature/ribeye.webp",
  linguine: "/elvar/signature/linguine.webp",
  burger: "/elvar/signature/burger.webp",
  pork: "/elvar/signature/pork.webp",
  dessert: "/elvar/signature/dessert.webp",
  "old-fashioned": "/elvar/signature/old-fashioned.webp",
};

export function SignatureDishes() {
  const { lang, dir, copy } = useLanguage();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    direction: dir,
    containScroll: "trimSnaps",
  });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.reInit({ direction: dir });
  }, [emblaApi, dir]);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setCanPrev(emblaApi.canScrollPrev());
      setCanNext(emblaApi.canScrollNext());
    };

    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

  const NextIcon = dir === "rtl" ? ArrowLeft : ArrowRight;
  const PrevIcon = dir === "rtl" ? ArrowRight : ArrowLeft;

  return (
    <section
      id="signature"
      className="elvar-section elvar-signature"
      aria-labelledby="elvar-signature-title"
    >
      <div className="elvar-container">
        <SectionHead
          eyebrow={copy.signature.eyebrow}
          title={copy.signature.title}
          intro={copy.signature.intro}
          id="elvar-signature-title"
        />

        <div
          className="elvar-carousel"
          role="group"
          aria-roledescription="carousel"
          aria-label={copy.signature.carouselLabel}
        >
          <div className="elvar-carousel__viewport" ref={emblaRef}>
            <div className="elvar-carousel__track">
              {signatureDishes.map((dish) => (
                <div className="elvar-carousel__slide" key={dish.id}>
                  <Card className="elvar-dish-card">
                    <div className="elvar-dish-card__media">
                      <Image
                        src={SIGNATURE_IMAGES[dish.id] ?? dish.image}
                        alt={pick(dish.name, lang)}
                        fill
                        quality={80}
                        sizes="(min-width: 1024px) 390px, 82vw"
                        className="elvar-dish-card__image"
                      />
                      <div
                        className="elvar-dish-card__scrim"
                        aria-hidden="true"
                      />
                      {dish.tag ? (
                        <span className="elvar-dish-card__tag">
                          {pick(dish.tag, lang)}
                        </span>
                      ) : null}
                    </div>

                    <div className="elvar-dish-card__body">
                      <h3 className="elvar-dish-card__title">
                        {pick(dish.name, lang)}
                      </h3>
                      <p className="elvar-dish-card__description">
                        {pick(dish.description, lang)}
                      </p>

                      <div className="elvar-dish-card__footer">
                        <span className="elvar-price">
                          {formatPrice(dish.price, lang)}
                        </span>
                        <AddToBag
                          id={dish.id}
                          label={copy.signature.add}
                          addedLabel={copy.signature.added}
                        />
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          <div className="elvar-carousel__controls">
            <a
              href="#menu"
              className="elvar-btn elvar-btn--quiet"
              aria-label={copy.signature.viewMenu}
            >
              {copy.signature.viewMenu}
            </a>

            <div className="elvar-carousel__arrows">
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                disabled={!canPrev}
                aria-label={copy.signature.prev}
                className="elvar-arrow"
              >
                <PrevIcon className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                disabled={!canNext}
                aria-label={copy.signature.next}
                className="elvar-arrow"
              >
                <NextIcon className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
