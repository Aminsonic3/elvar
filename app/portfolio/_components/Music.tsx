"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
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
import { useLanguage } from "./LanguageProvider";

type FavoriteSong = {
  songName: string;
  singerName: string;
  image: string;
};

const favoriteMusic: FavoriteSong[] = [
  { songName: "BEEM", singerName: "YAS", image: "/music/beem.jpg" },
  { songName: "BATEL SHOD", singerName: "PISHRO", image: "/music/batel.jpg" },
  { songName: "JAHANAM", singerName: "TATALOO", image: "/music/tatalo.jpg" },
  { songName: "VENOM", singerName: "EMINEM", image: "/music/Eminem.jpg" },
  { songName: "DIDGAH", singerName: "HO3EIN", image: "/music/Didgah.jpg" },
];

const copy = {
  fa: {
    eyebrow: "موسیقی",
    title: "موسیقی‌های محبوب من",
    subtitle: "چند آهنگی که این روزها بیشتر از همه گوش می‌دهم.",
    previous: "آهنگ قبلی",
    next: "آهنگ بعدی",
  },
  en: {
    eyebrow: "Music",
    title: "My Favorite Music",
    subtitle: "A few tracks I keep coming back to.",
    previous: "Previous song",
    next: "Next song",
  },
};

export function Music() {
  const { lang } = useLanguage();
  const text = copy[lang];
  const reduceMotion = useReducedMotion();

  return (
    <section id="music" className="pf-section relative">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400/90">
            {text.eyebrow}
          </p>
          <h2 className="pf-display mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {text.title}
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-[0.95rem] dark:text-slate-400">
            {text.subtitle}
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
              {favoriteMusic.map((song, index) => (
                <CarouselItem
                  key={song.songName}
                  className="basis-full sm:basis-1/2 lg:basis-1/3"
                >
                  {/* Stagger the cards and add a subtle hover scale. */}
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
                            scale: 1.03,
                            transition: { duration: 0.2, ease: "easeOut" },
                          }
                    }
                  >
                    <Card className="h-full gap-0 overflow-hidden rounded-2xl bg-white/70 py-0 shadow-sm shadow-slate-900/5 ring-1 ring-slate-900/10 backdrop-blur-sm transition-colors duration-300 hover:ring-blue-600/30 dark:bg-white/[0.03] dark:shadow-none dark:ring-white/10 dark:hover:ring-blue-400/30">
                      <CardContent className="p-0">
                        <div className="relative aspect-square w-full">
                          <Image
                            src={song.image}
                            alt={`${song.songName} — ${song.singerName}`}
                            fill
                            unoptimized
                            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                            className="object-cover"
                          />
                        </div>
                      </CardContent>
                      <CardHeader className="p-4">
                        <CardTitle className="pf-display text-base font-semibold text-slate-900 dark:text-white">
                          {song.songName}
                        </CardTitle>
                        <CardDescription className="text-sm text-slate-600 dark:text-slate-400">
                          {song.singerName}
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <div className="mt-5 flex items-center justify-end gap-2">
              <CarouselPrevious
                aria-label={text.previous}
                className="static size-9 translate-y-0 border-slate-900/10 bg-white/60 text-slate-600 hover:bg-slate-900/[0.04] hover:text-slate-900 disabled:opacity-40 rtl:rotate-180 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-white"
              />
              <CarouselNext
                aria-label={text.next}
                className="static size-9 translate-y-0 border-slate-900/10 bg-white/60 text-slate-600 hover:bg-slate-900/[0.04] hover:text-slate-900 disabled:opacity-40 rtl:rotate-180 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-white"
              />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
