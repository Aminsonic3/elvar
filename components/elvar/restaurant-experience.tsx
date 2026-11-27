"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useLanguage } from "./language-provider";
import { SectionHead } from "./section-head";
import { Reveal } from "./reveal";

export function RestaurantExperience() {
  const { copy } = useLanguage();
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-3.5%", "3.5%"]);

  return (
    <section
      id="experience"
      ref={ref}
      className="elvar-section elvar-room"
      aria-labelledby="elvar-room-title"
    >
      <div className="elvar-container">
        <SectionHead
          eyebrow={copy.room.eyebrow}
          title={copy.room.title}
          id="elvar-room-title"
        />

        <div className="elvar-room__grid">
          <Reveal>
            <figure className="elvar-room__media elvar-room__media--tall">
              <motion.div
                className="elvar-room__parallax"
                style={reduced ? undefined : { y }}
              >
                <Image
                  src="/elvar/restaurant-room.webp"
                  alt={copy.room.imageAlt}
                  fill
                  quality={80}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="elvar-room__image"
                />
              </motion.div>
              <figcaption className="elvar-philosophy__caption">
                {copy.room.caption}
              </figcaption>
            </figure>
          </Reveal>

          <div className="elvar-room__copy">
            <Reveal delay={0.08}>
              <p className="elvar-body">{copy.room.body}</p>

              <blockquote className="elvar-room__quote">
                {copy.room.quote}
                <cite>{copy.room.quoteSource}</cite>
              </blockquote>

              <dl className="elvar-room__details">
                {copy.room.details.map((detail) => (
                  <div className="elvar-room__detail" key={detail.label}>
                    <dt>{detail.label}</dt>
                    <dd>{detail.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.16}>
              <figure className="elvar-room__inset">
                <Image
                  src="/elvar/restaurant-exterior.webp"
                  alt={copy.room.insetAlt}
                  fill
                  quality={78}
                  sizes="(min-width: 1024px) 30vw, 100vw"
                />
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
