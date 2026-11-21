"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type AnimatedSectionProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Animate on mount instead of when scrolled into view (used by the hero). */
  onLoad?: boolean;
};

const hidden = { opacity: 0, y: 40 };
const visible = { opacity: 1, y: 0 };

export function AnimatedSection({
  children,
  className,
  delay = 0,
  onLoad = false,
}: AnimatedSectionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className ? `pf-motion-enter ${className}` : "pf-motion-enter"}
      initial={hidden}
      animate={onLoad || reduceMotion ? visible : undefined}
      whileInView={!onLoad && !reduceMotion ? visible : undefined}
      viewport={{ once: true, amount: 0.2 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { duration: 0.6, ease: "easeOut", delay }
      }
    >
      {children}
    </motion.div>
  );
}
