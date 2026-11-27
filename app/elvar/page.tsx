import { SiteHeader } from "@/components/elvar/site-header";
import { Hero } from "@/components/elvar/hero";
import { SignatureDishes } from "@/components/elvar/signature-dishes";
import { Philosophy } from "@/components/elvar/philosophy";
import { BrandExperience } from "@/components/elvar/brand-experience";
import { MenuCategories } from "@/components/elvar/menu-categories";
import { ChefsSelection } from "@/components/elvar/chefs-selection";
import { RestaurantExperience } from "@/components/elvar/restaurant-experience";
import { Testimonials } from "@/components/elvar/testimonials";
import { SiteFooter } from "@/components/elvar/site-footer";

export default function ElvarPage() {
  return (
    <>
      <SiteHeader />
      <main id="elvar-main">
        <Hero />
        <SignatureDishes />
        <Philosophy />
        <BrandExperience />
        <MenuCategories />
        <ChefsSelection />
        <RestaurantExperience />
        <Testimonials />
      </main>
      <SiteFooter />
    </>
  );
}
