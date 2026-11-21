"use client";

import { featuredProjects } from "../_data/featured-projects";
import { useLanguage } from "./LanguageProvider";
import { ProjectShowcase } from "./ProjectShowcase";

const copy = {
  fa: {
    eyebrow: "منتخب",
    title: "پروژه‌های منتخب",
    subtitle:
      "چند پروژه شاخص که نماینده ارزشمندترین کارهای من هستند.",
    details: "جزئیات",
    live: "دموی زنده",
    github: "GitHub",
  },
  en: {
    eyebrow: "Selected work",
    title: "Featured Projects",
    subtitle:
      "A few projects that represent my most valuable work.",
    details: "Details",
    live: "Live Demo",
    github: "GitHub",
  },
};

export function FeaturedProjects() {
  const { lang, t } = useLanguage();
  const text = copy[lang];
  const descriptions = Object.fromEntries(
    featuredProjects.map((project) => [
      project.title,
      project.description[lang],
    ]),
  );

  return (
    <ProjectShowcase
      id="featured"
      eyebrow={text.eyebrow}
      title={text.title}
      subtitle={text.subtitle}
      labels={{
        details: text.details,
        live: text.live,
        github: text.github,
      }}
      projects={featuredProjects}
      descriptions={descriptions}
      imageAltPrefix={t.projects.imageAltPrefix}
      imageAltSuffix={t.projects.imageAltSuffix}
      liveLinksOpenInNewTab
    />
  );
}
