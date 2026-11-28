"use client";

import Image from "next/image";
import { useLanguage } from "./language-provider";
import { SectionHead } from "./section-head";
import { Reveal } from "./reveal";

export function Philosophy() {
  const { copy } = useLanguage();

  return (
    <section
      id="philosophy"
      className="elvar-section elvar-philosophy"
      aria-labelledby="elvar-philosophy-title"
    >
      <div className="elvar-container">
        <SectionHead
          eyebrow={copy.philosophy.eyebrow}
          title={copy.philosophy.title}
          intro={copy.philosophy.intro}
          id="elvar-philosophy-title"
        />

        <div className="elvar-philosophy__grid">
          <Reveal>
            <figure className="elvar-philosophy__media">
              <Image
                src="/elvar/philosophy-craft.webp"
                alt={copy.philosophy.imageAlt}
                fill
                quality={80}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="elvar-philosophy__image"
              />
              <figcaption className="elvar-philosophy__caption">
                {copy.philosophy.caption}
              </figcaption>
            </figure>
          </Reveal>

          <div className="elvar-philosophy__copy">
            <Reveal delay={0.08}>
              <div className="elvar-philosophy__body">
                {copy.philosophy.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 20)} className="elvar-body">
                    {paragraph}
                  </p>
                ))}
              </div>

              <blockquote className="elvar-philosophy__quote">
                <p>{copy.philosophy.quote}</p>
                <cite>{copy.philosophy.quoteSource}</cite>
              </blockquote>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="elvar-principles">
                {copy.philosophy.principles.map((principle) => (
                  <div key={principle.title} className="elvar-principle">
                    <h3 className="elvar-principle__title">
                      {principle.title}
                    </h3>
                    <p className="elvar-principle__body">{principle.body}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
