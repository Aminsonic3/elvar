import { cafeCopy } from "@/lib/cafe-menu";
import { About } from "@/components/cafe/about";
import { Contact } from "@/components/cafe/contact";
import { FeaturedDrink } from "@/components/cafe/featured-drink";
import { Footer } from "@/components/cafe/footer";
import { Hero } from "@/components/cafe/hero";
import { Menu } from "@/components/cafe/menu";
import { SiteHeader } from "@/components/cafe/site-header";

export default function CafePage() {
  return (
    <>
      <a
        href="#main"
        className="cafe-eyebrow-fa fixed start-4 top-4 z-[100] -translate-y-24 rounded-full bg-[var(--cafe-gold)] px-5 py-2.5 text-[10px] text-[var(--cafe-ink)] transition-transform duration-300 focus:translate-y-0"
      >
        {cafeCopy.skip}
      </a>

      <SiteHeader />

      <main id="main">
        <Hero />
        <Menu />
        <About />
        <FeaturedDrink />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
