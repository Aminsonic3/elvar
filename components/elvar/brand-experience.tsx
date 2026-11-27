"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useLanguage } from "./language-provider";
import { AmbientField } from "./ambient-field";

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
  const reduced = useReducedMotion();

  return (
    <section
      id="world"
      className="elvar-collage"
      data-paused={paused ? "true" : "false"}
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

        <div className="elvar-collage__caption">
          <p className="elvar-eyebrow">{copy.collage.eyebrow}</p>
          <p className="elvar-collage__title">{copy.collage.title}</p>
          <p className="elvar-collage__intro">{copy.collage.intro}</p>
        </div>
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
