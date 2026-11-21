"use client";

import { useLanguage } from "./LanguageProvider";
import { ProjectShowcase, type Project } from "./ProjectShowcase";

const projects: Project[] = [
  {
    title: "Todos App",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    image: "/projects/todos.jpg",
    liveUrl: "/todos",
    githubUrl: "https://github.com/Aminsonic3/Backend-todos-app",
  },
  {
    title: "Product List",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    image: "/projects/product.jpg",
    liveUrl: "/shop",
    githubUrl: "https://github.com/Aminsonic3/API-Produsct-List",
  },
  {
    title: "Shopping Cart",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    image: "/projects/shopping.jpg",
    liveUrl: "/cart",
    githubUrl: "https://github.com/Aminsonic3/API-Shopping-Cart",
  },
  {
    title: "Weather App",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    image: "/projects/wether.jpg",
    liveUrl: "/Weather",
    githubUrl: "https://github.com/Aminsonic3/API-weather-project",
  },
];

const copy = {
  fa: {
    eyebrow: "نمونه کارها",
    title: "پروژه‌ها",
    subtitle: "چند پروژه‌ای که ساخته‌ام؛ از ایده اولیه تا پیاده‌سازی.",
    details: "جزئیات",
    live: "مشاهده پروژه",
    github: "GitHub",
  },
  en: {
    eyebrow: "Portfolio",
    title: "Projects",
    subtitle: "A selection of projects I've built, from first idea to implementation.",
    details: "Details",
    live: "Live demo",
    github: "GitHub",
  },
};

export function Projects() {
  const { lang, t } = useLanguage();
  const text = copy[lang];

  return (
    <ProjectShowcase
      id="projects"
      eyebrow={text.eyebrow}
      title={text.title}
      subtitle={text.subtitle}
      labels={{
        details: text.details,
        live: text.live,
        github: text.github,
      }}
      projects={projects}
      descriptions={t.projects.descriptions}
      imageAltPrefix={t.projects.imageAltPrefix}
      imageAltSuffix={t.projects.imageAltSuffix}
    />
  );
}
