"use client";

import { useEffect, useRef, useState } from "react";
import { cafeBrand, cafeCopy } from "@/lib/cafe-menu";
import { scrollToSection } from "@/lib/cafe-scroll";
import styles from "./full-menu.module.css";

export type MenuNavItem = {
  id: string;
  number: string;
  name: string;
};

const issueNumber =
  cafeBrand.issue.match(/[\u06F0-\u06F9]+/)?.[0] ?? "۰۷";

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? "");
  const key = ids.join("|");

  useEffect(() => {
    const sectionIds = key ? key.split("|") : [];
    if (!sectionIds.length) return;

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.15, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [key]);

  return [active, setActive] as const;
}

function useMenuNav(items: MenuNavItem[]) {
  const ids = items.map((item) => item.id);
  const [active, setActive] = useActiveSection(ids);

  const select = (id: string) => {
    const offset = window.matchMedia("(min-width: 1024px)").matches
      ? 112
      : 152;

    scrollToSection(id, offset);
    setActive(id);
  };

  return { active, select };
}

export function MenuNavDesktop({ items }: { items: MenuNavItem[] }) {
  const { active, select } = useMenuNav(items);

  return (
    <nav aria-label={cafeCopy.menu.navLabel} className={styles.navDesktop}>
      <div className={styles.navSticky}>
        <p className={styles.navLabel}>{cafeCopy.menu.navLabel}</p>

        <ul className={styles.navList}>
          {items.map((item) => {
            const isActive = active === item.id;

            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => select(item.id)}
                  aria-current={isActive ? "true" : undefined}
                  data-active={isActive ? "true" : "false"}
                  className={styles.navItem}
                >
                  <span className={styles.navNumber}>{item.number}</span>
                  <span className={styles.navName}>{item.name}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className={styles.navFoot} aria-hidden="true">
          <span className={styles.navFootLine} />
          <span>{cafeBrand.latin}</span>
          <span className={styles.navFootDot} />
          <span>{issueNumber}</span>
        </div>
      </div>
    </nav>
  );
}

export function MenuNavMobile({ items }: { items: MenuNavItem[] }) {
  const { active, select } = useMenuNav(items);
  const listRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const button = buttonRefs.current[active];
    if (!button) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    button.scrollIntoView({
      inline: "center",
      block: "nearest",
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [active]);

  return (
    <nav aria-label={cafeCopy.menu.navLabel} className={styles.navMobile}>
      <div ref={listRef} className={styles.navScroller}>
        {items.map((item) => {
          const isActive = active === item.id;

          return (
            <button
              key={item.id}
              ref={(node) => {
                buttonRefs.current[item.id] = node;
              }}
              type="button"
              onClick={() => select(item.id)}
              aria-current={isActive ? "true" : undefined}
              data-active={isActive ? "true" : "false"}
              className={styles.mobileItem}
            >
              <span className={styles.mobileNumber}>{item.number}</span>
              <span>{item.name}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
