import { About } from "@/components/About";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

// Phase 5 fills Contact.
export default function Home() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 border-t border-line px-5 py-16">
          <SectionHeading title="Let’s work together" intro="Tell me what you want to build or learn." />
          <Button href={`mailto:${site.email}`}>Email me</Button>
        </section>
      </main>
    </div>
  );
}
