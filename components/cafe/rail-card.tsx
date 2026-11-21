"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cafeCopy, type CafeMenuGroup } from "@/lib/cafe-menu";

export function RailCard({
  group,
  onOpen,
  instance = "rail",
}: {
  group: CafeMenuGroup;
  onOpen: (group: CafeMenuGroup) => void;
  instance?: string;
}) {
  const reduced = useReducedMotion() ?? false;
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 160, damping: 18, mass: 0.35 });
  const springY = useSpring(rotateY, { stiffness: 160, damping: 18, mass: 0.35 });

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (reduced || event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;

    rotateY.set(px * 8);
    rotateX.set(py * -8);
    event.currentTarget.style.setProperty("--mx", `${(px + 0.5) * 100}%`);
    event.currentTarget.style.setProperty("--my", `${(py + 0.5) * 100}%`);
  };

  const resetTilt = (event: React.PointerEvent<HTMLButtonElement>) => {
    rotateX.set(0);
    rotateY.set(0);
    event.currentTarget.style.setProperty("--mx", "50%");
    event.currentTarget.style.setProperty("--my", "50%");
  };

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(group)}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      aria-label={`${group.title} — ${cafeCopy.menu.showcase.open}`}
      style={{
        rotateX: springX,
        rotateY: springY,
        transformPerspective: 820,
        transformStyle: "preserve-3d",
      }}
      className="cafe-rail-card group relative flex w-full flex-col overflow-hidden rounded-[3px] border border-[var(--cafe-gold)]/35 bg-[#0b0705]/88 p-1.5 text-start shadow-[0_14px_36px_rgba(0,0,0,0.38)] transition-[border-color,box-shadow] duration-500 hover:border-[var(--cafe-gold)]/75 hover:shadow-[0_20px_52px_rgba(201,164,106,0.18)] focus-visible:border-[var(--cafe-gold)]/80"
    >
      <span
        aria-hidden="true"
        className="cafe-card-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[3px] rounded-[1px] border border-[var(--cafe-gold)]/12"
      />

      {/* ornate corner ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-10 size-3 border-l border-t border-[var(--cafe-gold)]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 z-10 size-3 border-r border-t border-[var(--cafe-gold)]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-10 size-3 border-b border-l border-[var(--cafe-gold)]/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 z-10 size-3 border-b border-r border-[var(--cafe-gold)]/60"
      />

      <span className="relative block aspect-[2.5/1] w-full overflow-hidden rounded-[1px] bg-[#050403]">
        <Image
          src={group.image}
          alt={group.alt}
          fill
          unoptimized
          sizes="(max-width: 767px) 45vw, (max-width: 1023px) 160px, 200px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0705]/85 via-transparent to-transparent"
        />
      </span>

      <span className="cafe-nastaliq mt-1.5 block pb-1 text-center text-[15px] leading-[1.8] text-[var(--cafe-cream)] transition-colors duration-300 group-hover:text-[var(--cafe-gold-soft)]">
        {group.title}
      </span>

      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <defs>
          <linearGradient
            id={`railTrace-${instance}-${group.id}`}
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop stopColor="#fff3dc" stopOpacity="0" />
            <stop offset="0.35" stopColor="#e4c794" stopOpacity="0.9" />
            <stop offset="0.62" stopColor="#c9a46a" stopOpacity="0.5" />
            <stop offset="1" stopColor="#fff3dc" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect
          x="0.8"
          y="0.8"
          width="98.4"
          height="98.4"
          fill="none"
          stroke={`url(#railTrace-${instance}-${group.id})`}
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          pathLength={1}
          strokeDasharray="0.22 0.78"
          className="cafe-card-trace"
        />
      </svg>
    </motion.button>
  );
}
