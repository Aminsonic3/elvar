"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { GithubIcon } from "./BrandIcons";
import { useLanguage } from "./LanguageProvider";

export type Project = {
  title: string;
  tech: string[];
  image?: string;
  liveUrl?: string;
  githubUrl: string;
};

type ProjectShowcaseProps = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  labels: {
    details: string;
    live: string;
    github: string;
  };
  projects: Project[];
  descriptions: Record<string, string>;
  imageAltPrefix: string;
  imageAltSuffix: string;
  liveLinksOpenInNewTab?: boolean;
};

const linkButtonClass =
  "h-9 border-slate-900/10 bg-white/60 text-slate-700 hover:bg-slate-900/[0.04] hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white";

export function ProjectShowcase({
  id,
  eyebrow,
  title,
  subtitle,
  labels,
  projects,
  descriptions,
  imageAltPrefix,
  imageAltSuffix,
  liveLinksOpenInNewTab = false,
}: ProjectShowcaseProps) {
  const { lang } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const liveLinkProps = liveLinksOpenInNewTab
    ? ({ target: "_blank", rel: "noopener noreferrer" } as const)
    : {};

  return (
    <section id={id} className="pf-section relative">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400/90">
            {eyebrow}
          </p>
          <h2 className="pf-display mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {title}
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-[0.95rem] dark:text-slate-400">
            {subtitle}
          </p>
        </div>

        <div className="mt-10">
          <Carousel
            opts={{
              align: "start",
              loop: true,
              direction: lang === "fa" ? "rtl" : "ltr",
            }}
            className="w-full"
          >
            <CarouselContent>
              {projects.map((project, index) => (
                <CarouselItem
                  key={project.title}
                  className="basis-full sm:basis-1/2 lg:basis-1/3"
                >
                  <motion.div
                    className="pf-motion-enter h-full"
                    initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                    animate={reduceMotion ? { opacity: 1, y: 0 } : undefined}
                    whileInView={
                      reduceMotion ? undefined : { opacity: 1, y: 0 }
                    }
                    viewport={{ once: true, amount: 0.2 }}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.5,
                            ease: "easeOut",
                            delay: index * 0.1,
                          }
                    }
                    whileHover={
                      reduceMotion
                        ? undefined
                        : {
                            y: -4,
                            transition: { duration: 0.2, ease: "easeOut" },
                          }
                    }
                  >
                    <Card className="h-full gap-0 overflow-hidden rounded-2xl bg-white/70 py-0 shadow-sm shadow-slate-900/5 ring-1 ring-slate-900/10 backdrop-blur-sm transition-colors duration-300 hover:ring-blue-600/30 dark:bg-white/[0.03] dark:shadow-none dark:ring-white/10 dark:hover:ring-blue-400/30">
                      {project.image ? (
                        <HoverCard>
                          <HoverCardTrigger
                            render={<div className="block w-full cursor-zoom-in" />}
                          >
                            <AspectRatio ratio={16 / 10} className="overflow-hidden">
                              <Image
                                src={project.image}
                                alt={`${imageAltPrefix}${project.title}${imageAltSuffix}`}
                                fill
                                unoptimized
                                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                                className="object-cover"
                              />
                            </AspectRatio>
                          </HoverCardTrigger>

                          <HoverCardContent
                            side="top"
                            className="w-80 overflow-hidden p-0"
                          >
                            <AspectRatio ratio={16 / 10}>
                              <Image
                                src={project.image}
                                alt={`${imageAltPrefix}${project.title}${imageAltSuffix}`}
                                fill
                                unoptimized
                                className="object-cover"
                              />
                            </AspectRatio>
                            <div className="p-4">
                              <p className="pf-display text-sm font-semibold text-slate-900 dark:text-white">
                                {project.title}
                              </p>
                              <p className="mt-1.5 text-xs leading-6 text-slate-600 dark:text-slate-400">
                                {descriptions[project.title] ?? ""}
                              </p>
                            </div>
                          </HoverCardContent>
                        </HoverCard>
                      ) : null}

                      <CardHeader className="p-5 pb-3">
                        <CardTitle className="pf-display text-base font-semibold text-slate-900 dark:text-white">
                          {project.title}
                        </CardTitle>
                        <CardDescription className="line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                          {descriptions[project.title] ?? ""}
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="px-5">
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((item) => (
                            <Badge
                              key={item}
                              variant="secondary"
                              className="h-6 border-slate-900/10 bg-slate-900/[0.03] px-2.5 text-[11px] font-normal text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400"
                            >
                              {item}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>

                      <CardFooter className="mt-auto flex flex-wrap gap-2 border-0 bg-transparent px-5 pb-5 pt-4">
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => setActiveProject(project)}
                          className="pf-project-primary h-9 px-3.5 text-white shadow-[0_12px_30px_-16px_rgba(37,99,235,0.9)]"
                        >
                          {labels.details}
                        </Button>

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            {...liveLinkProps}
                            className={buttonVariants({
                              variant: "outline",
                              size: "sm",
                              className: linkButtonClass,
                            })}
                          >
                            {labels.live}
                            <ArrowUpRight className="size-3.5" aria-hidden="true" />
                          </a>
                        ) : null}

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={buttonVariants({
                            variant: "outline",
                            size: "sm",
                            className: linkButtonClass,
                          })}
                        >
                          <GithubIcon className="size-3.5" aria-hidden="true" />
                          {labels.github}
                        </a>
                      </CardFooter>
                    </Card>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <div className="mt-5 flex items-center justify-end gap-2">
              <CarouselPrevious className="static size-9 translate-y-0 border-slate-900/10 bg-white/60 text-slate-600 hover:bg-slate-900/[0.04] hover:text-slate-900 disabled:opacity-40 rtl:rotate-180 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-white" />
              <CarouselNext className="static size-9 translate-y-0 border-slate-900/10 bg-white/60 text-slate-600 hover:bg-slate-900/[0.04] hover:text-slate-900 disabled:opacity-40 rtl:rotate-180 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-white" />
            </div>
          </Carousel>
        </div>
      </div>

      <Dialog
        open={activeProject !== null}
        onOpenChange={(open) => {
          if (!open) setActiveProject(null);
        }}
      >
        {activeProject ? (
          <DialogContent className="max-w-lg gap-0 overflow-hidden p-0 sm:max-w-lg">
            {activeProject.image ? (
              <AspectRatio ratio={16 / 10}>
                <Image
                  src={activeProject.image}
                  alt={`${imageAltPrefix}${activeProject.title}${imageAltSuffix}`}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </AspectRatio>
            ) : null}

            <div className="space-y-4 p-5">
              <DialogHeader>
                <DialogTitle className="pf-display text-xl font-semibold text-slate-900 dark:text-white">
                  {activeProject.title}
                </DialogTitle>
                <DialogDescription className="text-sm leading-7 text-slate-600 dark:text-slate-400">
                  {descriptions[activeProject.title] ?? ""}
                </DialogDescription>
              </DialogHeader>

              <div className="flex flex-wrap gap-2">
                {activeProject.tech.map((item) => (
                  <Badge
                    key={item}
                    variant="secondary"
                    className="h-6 border-slate-900/10 bg-slate-900/[0.03] px-2.5 text-[11px] font-normal text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400"
                  >
                    {item}
                  </Badge>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {activeProject.liveUrl ? (
                  <a
                    href={activeProject.liveUrl}
                    {...liveLinkProps}
                    className={buttonVariants({
                      size: "sm",
                      className: "pf-project-primary h-9 px-3.5 text-white",
                    })}
                  >
                    {labels.live}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                ) : null}

                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({
                    variant: "outline",
                    size: "sm",
                    className: linkButtonClass,
                  })}
                >
                  <GithubIcon className="size-3.5" aria-hidden="true" />
                  {labels.github}
                </a>
              </div>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </section>
  );
}
