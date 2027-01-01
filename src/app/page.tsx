import { About } from "@/components/About";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Skills } from "@/components/Skills";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

// Phase 4 fills Projects, Phase 5 Contact.
export default function Home() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 border-t border-line px-5 py-16">
          <SectionHeading title="Projects" intro="This section is coming soon." />
        </section>
        <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 border-t border-line px-5 py-16">
          <SectionHeading title="Let’s work together" intro="Tell me what you want to build or learn." />
          <Button href={`mailto:${site.email}`}>Email me</Button>
        </section>
      </main>
    </div>
  );
}
