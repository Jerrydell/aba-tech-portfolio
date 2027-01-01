import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

// Placeholders: Phase 3 fills About and Skills, Phase 4 Projects, Phase 5 Contact.
const upcoming = [
  { id: "about", title: "About me" },
  { id: "skills", title: "Skills and experience" },
  { id: "projects", title: "Projects" },
];

export default function Home() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <Hero />
        {upcoming.map((s) => (
          <section key={s.id} id={s.id} className="mx-auto max-w-6xl scroll-mt-20 border-t border-line px-5 py-16">
            <SectionHeading title={s.title} intro="This section is coming soon." />
          </section>
        ))}
        <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 border-t border-line px-5 py-16">
          <SectionHeading title="Let’s work together" intro="Tell me what you want to build or learn." />
          <Button href={`mailto:${site.email}`}>Email me</Button>
        </section>
      </main>
    </div>
  );
}
