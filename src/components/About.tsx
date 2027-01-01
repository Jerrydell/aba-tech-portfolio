import { about, objective } from "@/data/profile";
import { site } from "@/data/site";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";
import { SectionHeading } from "./ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 border-t border-line px-5 py-16">
      <SectionHeading title="About me" />
      <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4 text-lg text-muted">
          {about.map((p) => <p key={p}>{p}</p>)}
          <Button href="/cv.pdf" download="Jeremiah-Abaye-CV.pdf">Download my CV</Button>
        </div>
        <Card featured>
          <h3 className="font-display text-xl font-semibold">My goal</h3>
          <p className="mt-3 text-muted">{objective}</p>
          <p className="mt-4 font-semibold">{site.services.join(" · ")}</p>
        </Card>
      </div>
    </section>
  );
}
