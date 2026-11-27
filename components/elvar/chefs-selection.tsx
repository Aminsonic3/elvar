"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { chefSlides, menuItemIndex } from "@/lib/elvar/menu";
import { formatIndex, formatPrice, pick } from "@/lib/elvar/format";
import { useLanguage } from "./language-provider";
import { SectionHead } from "./section-head";
import { AddToBag } from "./add-to-bag";

export function ChefsSelection() {
  const { lang, dir, copy } = useLanguage();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(true);
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();

  const active = chefSlides[index];
  const item = menuItemIndex.get(active.itemId);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setVisible(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.12 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || hovered || reduced || !visible) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % chefSlides.length);
    }, 7000);

    return () => window.clearInterval(timer);
  }, [paused, hovered, reduced, visible, index]);

  const goPrev = () =>
    setIndex((current) =>
      (current - 1 + chefSlides.length) % chefSlides.length,
    );

  const goNext = () =>
    setIndex((current) => (current + 1) % chefSlides.length);

  const NextIcon = dir === "rtl" ? ArrowLeft : ArrowRight;
  const PrevIcon = dir === "rtl" ? ArrowRight : ArrowLeft;

  if (!item) return null;

  return (
    <section
      id="chef"
      ref={sectionRef}
      className="elvar-chef"
      aria-labelledby="elvar-chef-title"
      aria-roledescription="carousel"
      aria-label={copy.chef.eyebrow}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <div className="elvar-chef__bg" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.div
            key={active.itemId}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.045 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.05, ease: "easeInOut" },
              scale: { duration: 7, ease: "linear" },
            }}
          >
            <Image
              src={item.image}
              alt=""
              fill
              quality={82}
              sizes="100vw"
              className="elvar-chef__image"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="elvar-chef__shade" aria-hidden="true" />

      <div className="elvar-container elvar-chef__content">
        <SectionHead
          eyebrow={copy.chef.eyebrow}
          title={copy.chef.title}
          intro={copy.chef.intro}
          id="elvar-chef-title"
        />

        <div className="elvar-chef__slide">
          <div className="elvar-chef__slide-main" aria-live="polite">
            <p className="elvar-chef__course">
              {pick(active.course, lang)} · {copy.chef.slide}{" "}
              {formatIndex(index + 1, lang)} {copy.chef.of}{" "}
              {formatIndex(chefSlides.length, lang)}
            </p>
            <h3 className="elvar-chef__name">{pick(item.name, lang)}</h3>
            <p className="elvar-chef__note">{pick(active.note, lang)}</p>

            <div className="elvar-chef__meta">
              <span className="elvar-price">
                {formatPrice(item.price, lang)}
              </span>
              <AddToBag
                id={item.id}
                label={copy.signature.add}
                addedLabel={copy.signature.added}
              />
            </div>
          </div>

          <div className="elvar-chef__controls">
            <button
              type="button"
              onClick={goPrev}
              aria-label={copy.chef.prev}
              className="elvar-arrow"
            >
              <PrevIcon className="size-4" aria-hidden="true" />
            </button>

            {!reduced ? (
              <button
                type="button"
                onClick={() => setPaused((value) => !value)}
                aria-label={paused ? copy.chef.play : copy.chef.pause}
                aria-pressed={paused}
                className="elvar-chef__pause"
              >
                {paused ? (
                  <Play className="size-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="size-3.5" aria-hidden="true" />
                )}
              </button>
            ) : null}

            <button
              type="button"
              onClick={goNext}
              aria-label={copy.chef.next}
              className="elvar-arrow"
            >
              <NextIcon className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="elvar-chef__thumbs">
          {chefSlides.map((slide, slideIndex) => {
            const thumbItem = menuItemIndex.get(slide.itemId);
            if (!thumbItem) return null;

            return (
              <button
                key={slide.itemId}
                type="button"
                onClick={() => setIndex(slideIndex)}
                data-active={slideIndex === index ? "true" : "false"}
                aria-label={pick(thumbItem.name, lang)}
                aria-pressed={slideIndex === index}
                className="elvar-chef__thumb"
              >
                <span className="elvar-chef__thumb-media">
                  <Image
                    src={thumbItem.image}
                    alt=""
                    fill
                    quality={70}
                    sizes="128px"
                  />
                </span>
                <span className="elvar-chef__thumb-label">
                  {pick(thumbItem.name, lang)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
