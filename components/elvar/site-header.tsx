"use client";

import { useEffect, useState } from "react";
import { Menu, ShoppingBag } from "lucide-react";
import { brandDetails } from "@/lib/elvar/content";
import { formatNumber } from "@/lib/elvar/format";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { BrandMark } from "./brand-mark";
import { LanguageToggle } from "./language-toggle";
import { MobileNav } from "./mobile-nav";
import { useBag } from "./bag-provider";
import { useLanguage } from "./language-provider";
import { useElvarFontClass } from "./font-class-context";

const NAV_LINKS = [
  { key: "home", href: "#home", section: "home" },
  { key: "menu", href: "#menu", section: "menu" },
  { key: "philosophy", href: "#philosophy", section: "philosophy" },
  { key: "experience", href: "#experience", section: "experience" },
  { key: "contact", href: "#contact", section: "contact" },
] as const;

export function SiteHeader({ fontClassName }: { fontClassName?: string }) {
  const { lang, copy } = useLanguage();
  const { count, openBag } = useBag();
  const fontClass = useElvarFontClass();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const frame = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.section),
    ).filter((element): element is HTMLElement => element !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -52% 0px", threshold: [0, 0.2, 0.55] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="elvar-header" data-scrolled={scrolled}>
        <div className="elvar-container elvar-header__inner">
          <a
            href="#home"
            className="elvar-header__brand"
            aria-label="ÉLVAR — home"
          >
            <BrandMark signature={copy.brand.signature} size="md" />
          </a>

          <NavigationMenu
            aria-label={copy.nav.primary}
            className="elvar-header__nav"
          >
            <NavigationMenuList className="elvar-nav-list">
              {NAV_LINKS.map((link) => (
                <NavigationMenuItem key={link.key}>
                  <NavigationMenuLink
                    href={link.href}
                    closeOnClick
                    aria-current={active === link.section ? "page" : undefined}
                    className="elvar-nav-link"
                  >
                    {copy.nav[link.key]}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <div className="elvar-header__actions">
            <a
              href={brandDetails.phoneHref}
              className="elvar-btn elvar-btn--ghost elvar-header__reserve"
            >
              {copy.nav.reserve}
            </a>

            <div className="elvar-header__lang">
              <LanguageToggle />
            </div>

            <button
              type="button"
              onClick={openBag}
              aria-label={
                count > 0
                  ? `${copy.nav.bag} — ${formatNumber(count, lang)} ${
                      count === 1 && lang === "en"
                        ? copy.bag.item
                        : copy.bag.items
                    }`
                  : copy.nav.bag
              }
              className="elvar-header__icon"
            >
              <ShoppingBag className="size-[19px]" aria-hidden="true" />
              {count > 0 ? (
                <span className="elvar-bag-count" aria-hidden="true">
                  {formatNumber(count, lang)}
                </span>
              ) : null}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={copy.nav.openMenu}
              className="elvar-header__icon elvar-header__burger"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav
        open={menuOpen}
        onOpenChange={setMenuOpen}
        fontClassName={fontClassName ?? fontClass}
      />
    </>
  );
}
