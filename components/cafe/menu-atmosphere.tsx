"use client";

import { useState } from "react";
import Image from "next/image";
import { cafeRailGroups, type CafeMenuGroup } from "@/lib/cafe-menu";
import { CategoryDialog } from "./category-dialog";
import { GoldParticles } from "./gold-particles";
import { RailCard } from "./rail-card";

function GoldFrame() {
  const diamonds = [
    "left-0 top-0 -translate-x-1/2 -translate-y-1/2",
    "right-0 top-0 translate-x-1/2 -translate-y-1/2",
    "left-0 bottom-0 -translate-x-1/2 translate-y-1/2",
    "right-0 bottom-0 translate-x-1/2 translate-y-1/2",
    "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2",
    "left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2",
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-3 z-20 md:inset-4 lg:inset-5"
    >
      <div className="absolute inset-0 border border-[var(--cafe-gold)]/30" />
      <div className="absolute inset-1 border border-[var(--cafe-gold)]/15" />

      {diamonds.map((position) => (
        <span
          key={position}
          className={`absolute ${position} size-1.5 rotate-45 border border-[var(--cafe-gold)]/60 bg-[#050403]`}
        />
      ))}
    </div>
  );
}

export function MenuAtmosphere() {
  const [activeGroup, setActiveGroup] = useState<CafeMenuGroup | null>(null);
  const [open, setOpen] = useState(false);

  const openGroup = (group: CafeMenuGroup) => {
    setActiveGroup(group);
    setOpen(true);
  };

  return (
    <div className="relative min-h-[640px] overflow-hidden border-b border-[var(--cafe-line)] bg-[#050403] md:min-h-[700px] lg:min-h-[740px]">
      <Image
        src="/cafe/menu-salon.jpg"
        alt="سالن کافه ماهور؛ سنگ مرمر، برنج و نورهای آویز"
        fill
        unoptimized
        sizes="100vw"
        className="object-cover object-[42%_50%] brightness-[1.08] contrast-[1.02]"
      />

      {/* Cinematic grade */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,4,3,0.06)_0%,rgba(5,4,3,0.2)_50%,rgba(5,4,3,0.86)_78%,#050403_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(85%_75%_at_14%_74%,transparent_0%,rgba(5,4,3,0.35)_72%,rgba(5,4,3,0.86)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(46%_42%_at_20%_70%,rgba(224,169,91,0.18),transparent_70%)]" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#050403]/85 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#050403] via-[#050403]/55 to-transparent" />

      {/* Soften the baked-in wave so the live particle field owns it */}
      <div className="cafe-wave-suppress absolute inset-0 bg-[#050403]/65 backdrop-blur-2xl" />
      <div className="absolute inset-0 bg-[radial-gradient(66%_46%_at_52%_26%,rgba(5,3,2,0.94)_0%,rgba(5,3,2,0.78)_42%,rgba(5,3,2,0.35)_64%,transparent_80%)]" />

      <GoldParticles />
      <GoldFrame />

      {/* Desktop rail — five cards on the right, as in the reference */}
      <div className="absolute inset-y-5 right-4 z-30 hidden w-[186px] flex-col justify-center gap-2 md:flex lg:right-6 lg:w-[200px] lg:gap-2.5">
        <span
          aria-hidden="true"
          className="absolute inset-y-2 -left-3 w-px bg-gradient-to-b from-transparent via-[var(--cafe-gold)]/25 to-transparent"
        />
        {cafeRailGroups.map((group) => (
          <RailCard
            key={group.id}
            group={group}
            onOpen={openGroup}
            instance="desktop"
          />
        ))}
      </div>

      {/* Mobile / small-tablet rail — the same five cards as a snap row */}
      <div className="absolute inset-x-0 bottom-4 z-30 px-4 md:hidden">
        <div className="cafe-no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1">
          {cafeRailGroups.map((group) => (
            <div key={group.id} className="w-[168px] shrink-0 snap-start">
              <RailCard
                group={group}
                onOpen={openGroup}
                instance="mobile"
              />
            </div>
          ))}
        </div>
      </div>

      {activeGroup ? (
        <CategoryDialog
          group={activeGroup}
          open={open}
          onOpenChange={setOpen}
        />
      ) : null}
    </div>
  );
}
