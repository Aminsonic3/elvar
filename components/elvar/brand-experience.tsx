"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLanguage } from "./language-provider";
import { AmbientField } from "./ambient-field";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const media = window.matchMedia(REDUCED_MOTION_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

const ROW_ONE = [
  "/elvar/collage-1.webp",
  "/elvar/collage-2.webp",
  "/elvar/collage-3.webp",
  "/elvar/collage-4.webp",
  "/elvar/collage-5.webp",
];

const ROW_TWO = [
  "/elvar/collage-6.webp",
  "/elvar/collage-7.webp",
  "/elvar/collage-8.webp",
  "/elvar/collage-9.webp",
  "/elvar/collage-10.webp",
];

function CollageRow({
  images,
  reverse,
}: {
  images: string[];
  reverse?: boolean;
}) {
  const doubled = [...images, ...images];

  return (
    <div
      className={
        reverse
          ? "elvar-collage__row elvar-collage__row--reverse"
          : "elvar-collage__row"
      }
    >
      {doubled.map((src, index) => (
        <div className="elvar-collage__item" key={`${src}-${index}`}>
          <Image
            src={src}
            alt=""
            fill
            loading="eager"
            fetchPriority="low"
            quality={76}
            sizes="(min-width: 1024px) 20vw, 170px"
            className="elvar-collage__image"
          />
        </div>
      ))}
    </div>
  );
}

export function BrandExperience() {
  const { copy } = useLanguage();
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="world"
      ref={sectionRef}
      className="elvar-collage"
      data-paused={paused ? "true" : "false"}
      data-inview={inView ? "true" : "false"}
      aria-labelledby="elvar-world-title"
    >
      <h2 id="elvar-world-title" className="sr-only">
        {copy.collage.title}
      </h2>

      <div className="elvar-collage__rows" aria-hidden="true">
        <CollageRow images={ROW_ONE} />
        <CollageRow images={ROW_TWO} reverse />
      </div>

      <div className="elvar-collage__scrim" aria-hidden="true" />

      <div className="elvar-collage__center">
        <div className="elvar-wordmark-wrap">
          <AmbientField
            className="elvar-wordmark-particles"
            density={16}
            links={false}
            opacity={0.38}
          />
          <span className="elvar-wordmark-glow" aria-hidden="true">
            ÉLVAR
          </span>
          <span className="elvar-wordmark" dir="ltr" aria-label="ÉLVAR">
            ÉLVAR
          </span>
        </div>
      </div>

      <div className="elvar-collage__caption">
        <p className="elvar-eyebrow">{copy.collage.eyebrow}</p>
        <p className="elvar-collage__title">{copy.collage.title}</p>
        <p className="elvar-collage__intro">{copy.collage.intro}</p>
      </div>

      {!reduced ? (
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          aria-label={paused ? copy.collage.play : copy.collage.pause}
          className="elvar-collage__pause"
        >
          {paused ? (
            <Play className="size-3.5" aria-hidden="true" />
          ) : (
            <Pause className="size-3.5" aria-hidden="true" />
          )}
          {paused ? copy.collage.play : copy.collage.pause}
        </button>
      ) : null}
    </section>
  );
}
