"use client";

import { Mail, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { brandDetails } from "@/lib/elvar/content";
import { InstagramMark } from "./social-icons";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { useLanguage } from "./language-provider";
import { BrandMark } from "./brand-mark";
import { LanguageToggle } from "./language-toggle";

const SECTION_LINKS = [
  { key: "home", href: "#home" },
  { key: "menu", href: "#menu" },
  { key: "philosophy", href: "#philosophy" },
  { key: "experience", href: "#experience" },
  { key: "contact", href: "#contact" },
] as const;

export function MobileNav({
  open,
  onOpenChange,
  fontClassName,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  fontClassName?: string;
}) {
  const { lang, dir, copy } = useLanguage();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side={dir === "rtl" ? "left" : "right"}
        dir={dir}
        lang={lang}
        showCloseButton={false}
        overlayClassName="elvar-portal z-[70] bg-[#070706]/80 backdrop-blur-md"
        className={cn(
          "elvar-portal elvar-mobile-nav z-[80] w-full max-w-none gap-0 border-0 p-0 sm:max-w-none",
          fontClassName,
        )}
      >
        <div className="elvar-mobile-nav__head">
          <BrandMark signature={copy.brand.signature} size="sm" />
          <SheetClose
            aria-label={copy.nav.closeMenu}
            className="elvar-sheet__close"
          >
            <X className="size-5" aria-hidden="true" />
          </SheetClose>
        </div>

        <SheetTitle className="sr-only">{copy.common.menu}</SheetTitle>
        <SheetDescription className="sr-only">
          {copy.nav.primary}
        </SheetDescription>

        <nav className="elvar-mobile-nav__links" aria-label={copy.nav.primary}>
          {SECTION_LINKS.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="elvar-mobile-nav__link"
              onClick={() => onOpenChange(false)}
            >
              <span>{copy.nav[link.key]}</span>
            </a>
          ))}
        </nav>

        <div className="elvar-mobile-nav__foot">
          <LanguageToggle />

          <div className="elvar-mobile-nav__contact">
            <a href={brandDetails.phoneHref} dir="ltr">
              <Phone
                className="me-2 inline size-3.5 text-[var(--el-gold)]"
                aria-hidden="true"
              />
              {brandDetails.phone}
            </a>
            <a href={brandDetails.emailHref} dir="ltr">
              <Mail
                className="me-2 inline size-3.5 text-[var(--el-gold)]"
                aria-hidden="true"
              />
              {brandDetails.email}
            </a>
            <a
              href={brandDetails.instagramHref}
              target="_blank"
              rel="noreferrer"
              dir="ltr"
            >
              <InstagramMark
                className="me-2 inline size-3.5 text-[var(--el-gold)]"
                aria-hidden="true"
              />
              {brandDetails.instagram}
            </a>
          </div>

          <p className="mt-4 whitespace-pre-line text-[11px] leading-relaxed text-[var(--el-stone-light)]">
            {copy.footer.hours}
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
