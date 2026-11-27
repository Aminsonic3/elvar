"use client";

import { useLanguage } from "./language-provider";
import { SectionHead } from "./section-head";
import { Reveal } from "./reveal";

export function Testimonials() {
  const { copy } = useLanguage();

  return (
    <section
      id="notes"
      className="elvar-section elvar-section--ivory elvar-testimonials"
      aria-labelledby="elvar-notes-title"
    >
      <div className="elvar-container">
        <SectionHead
          eyebrow={copy.testimonials.eyebrow}
          title={copy.testimonials.title}
          tone="light"
          id="elvar-notes-title"
        />

        <div className="elvar-quote-grid">
          {copy.testimonials.items.map((item) => (
            <Reveal key={item.name} className="elvar-quote">
              <span className="elvar-quote__mark" aria-hidden="true" />
              <blockquote>
                <p className="elvar-quote__text">{item.quote}</p>
              </blockquote>
              <p className="elvar-quote__meta">
                <span className="elvar-quote__name">{item.name}</span>
                {item.detail}
              </p>
            </Reveal>
          ))}
        </div>

        <p className="elvar-testimonials__note">
          {copy.testimonials.note}
        </p>
      </div>
    </section>
  );
}
