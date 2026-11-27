"use client";

import Image from "next/image";
import { ArrowDown, Clock, MapPin } from "lucide-react";
import { Fragment } from "react";
import { useLanguage } from "./language-provider";
import { AmbientField } from "./ambient-field";

export function Hero() {
  const { copy } = useLanguage();
  const title = copy.hero.title;
  const words = title.split(/\s+/);

  return (
    <section
      id="home"
      className="elvar-hero"
      aria-labelledby="elvar-hero-title"
    >
      <div className="elvar-hero__media">
        <Image
          src="/elvar/hero-interior.webp"
          alt={copy.hero.imageAlt}
          fill
          priority
          quality={82}
          sizes="100vw"
          className="elvar-hero__image"
        />
      </div>

      <div className="elvar-hero__shade" aria-hidden="true" />
      <div className="elvar-hero__grid" aria-hidden="true" />
      <AmbientField
        className="elvar-hero__constellation"
        density={38}
        links
        opacity={0.55}
      />

      <div className="elvar-container elvar-hero__content">
        <div className="elvar-hero__eyebrow">
          <span className="elvar-rule-short" aria-hidden="true" />
          <p className="elvar-eyebrow">{copy.hero.eyebrow}</p>
        </div>

        <h1
          id="elvar-hero-title"
          className="elvar-h1 elvar-hero__title"
          aria-label={title}
        >
          <span aria-hidden="true">
            {words.map((word, index) => (
              <Fragment key={`${word}-${index}`}>
                <span
                  className="elvar-word"
                  style={{ animationDelay: `${0.18 + index * 0.085}s` }}
                >
                  {word}
                </span>{" "}
              </Fragment>
            ))}
          </span>
        </h1>

        <p className="elvar-hero__support">{copy.hero.support}</p>

        <div className="elvar-hero__actions">
          <a href="#menu" className="elvar-btn elvar-btn--gold">
            {copy.hero.primary}
          </a>
          <a href="#philosophy" className="elvar-btn elvar-btn--ghost">
            {copy.hero.secondary}
          </a>
        </div>

        <div className="elvar-hero__meta">
          <span className="elvar-hero__meta-item">
            <MapPin className="size-3.5 text-[var(--el-gold)]" aria-hidden="true" />
            {copy.hero.location}
          </span>
          <span className="elvar-hero__meta-item">
            <Clock className="size-3.5 text-[var(--el-gold)]" aria-hidden="true" />
            {copy.hero.hours}
          </span>
          <a href="#signature" className="elvar-scroll-cue">
            <span className="elvar-hero__meta-item">{copy.hero.scroll}</span>
            <span className="elvar-scroll-cue__line" aria-hidden="true" />
            <ArrowDown className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
