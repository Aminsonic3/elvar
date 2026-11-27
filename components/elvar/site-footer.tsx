"use client";

import { ArrowUp, Mail, Phone } from "lucide-react";
import { brandDetails } from "@/lib/elvar/content";
import { useLanguage } from "./language-provider";
import { BrandMark } from "./brand-mark";
import { InstagramMark } from "./social-icons";

export function SiteFooter() {
  const { copy } = useLanguage();

  return (
    <footer id="contact" className="elvar-footer">
      <div className="elvar-footer__halftone" aria-hidden="true" />

      <div className="elvar-container">
        <div className="elvar-footer__top">
          <div className="elvar-footer__brand">
            <BrandMark signature={copy.brand.signature} size="lg" />
            <p className="elvar-footer__tagline">{copy.footer.tagline}</p>
            <p className="elvar-footer__note">{copy.footer.note}</p>
            <a
              href={brandDetails.emailHref}
              className="elvar-btn elvar-btn--gold mt-6"
            >
              {copy.footer.reserve}
            </a>
          </div>

          <div className="elvar-footer__columns">
            <div>
              <p className="elvar-footer__col-title">{copy.footer.explore}</p>
              <nav className="elvar-footer__links" aria-label={copy.footer.explore}>
                <a href="#home" className="elvar-footer__link">
                  {copy.nav.home}
                </a>
                <a href="#menu" className="elvar-footer__link">
                  {copy.nav.menu}
                </a>
                <a href="#philosophy" className="elvar-footer__link">
                  {copy.nav.philosophy}
                </a>
                <a href="#experience" className="elvar-footer__link">
                  {copy.nav.experience}
                </a>
              </nav>
            </div>

            <div>
              <p className="elvar-footer__col-title">{copy.footer.contact}</p>
              <div className="elvar-footer__links">
                <a
                  href={brandDetails.phoneHref}
                  className="elvar-footer__link"
                  dir="ltr"
                >
                  <Phone
                    className="me-2 inline size-3.5 text-[var(--el-gold)]"
                    aria-hidden="true"
                  />
                  {brandDetails.phone}
                </a>
                <a
                  href={brandDetails.emailHref}
                  className="elvar-footer__link"
                  dir="ltr"
                >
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
                  className="elvar-footer__link"
                  dir="ltr"
                >
                  <InstagramMark
                    className="me-2 inline size-3.5 text-[var(--el-gold)]"
                    aria-hidden="true"
                  />
                  {brandDetails.instagram}
                </a>
              </div>
            </div>

            <div>
              <p className="elvar-footer__col-title">{copy.footer.hoursTitle}</p>
              <p className="elvar-footer__small">{copy.footer.hours}</p>

              <p className="elvar-footer__col-title mt-6">
                {copy.footer.addressTitle}
              </p>
              <p className="elvar-footer__small">{copy.footer.address}</p>
            </div>
          </div>
        </div>

        <p className="elvar-footer__word" aria-hidden="true">
          ÉLVAR
        </p>

        <div className="elvar-footer__bottom">
          <p>{copy.footer.rights}</p>

          <div className="elvar-footer__socials">
            <a
              href={brandDetails.instagramHref}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="elvar-footer__social"
            >
              <InstagramMark className="size-4" aria-hidden="true" />
            </a>
            <a
              href={brandDetails.phoneHref}
              aria-label={copy.footer.phoneLabel}
              className="elvar-footer__social"
            >
              <Phone className="size-4" aria-hidden="true" />
            </a>
            <a
              href={brandDetails.emailHref}
              aria-label={copy.footer.emailLabel}
              className="elvar-footer__social"
            >
              <Mail className="size-4" aria-hidden="true" />
            </a>
          </div>

          <a href="#home" className="elvar-footer__social">
            <ArrowUp className="size-4" aria-hidden="true" />
            <span className="sr-only">{copy.footer.backToTop}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
