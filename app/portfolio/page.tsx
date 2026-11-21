import { AnimatedSection } from "@/components/animated-section";
import { About } from "./_components/About";
import { Contact } from "./_components/Contact";
import { FeaturedProjects } from "./_components/FeaturedProjects";
import { Footer } from "./_components/Footer";
import { Hero } from "./_components/Hero";
import { Navbar } from "./_components/Navbar";
import { Music } from "./_components/Music";
import { Order } from "./_components/Order";
import { Projects } from "./_components/Projects";
import { Skills } from "./_components/Skills";

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="relative z-10">
        <AnimatedSection onLoad>
          <Hero />
        </AnimatedSection>
        <AnimatedSection>
          <About />
        </AnimatedSection>
        <AnimatedSection>
          <Skills />
        </AnimatedSection>
        <AnimatedSection>
          <FeaturedProjects />
        </AnimatedSection>
        <AnimatedSection>
          <Projects />
        </AnimatedSection>
        <AnimatedSection>
          <Order />
        </AnimatedSection>
        <AnimatedSection>
          <Music />
        </AnimatedSection>
        <AnimatedSection>
          <Contact />
        </AnimatedSection>
      </main>
      <Footer />
    </>
  );
}
