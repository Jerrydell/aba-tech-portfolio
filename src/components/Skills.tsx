import { experience } from "@/data/profile";
import { skills } from "@/data/skills";
import { Card } from "./ui/Card";
import { SectionHeading } from "./ui/SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-20 border-t border-line px-5 py-16">
      <SectionHeading title="Skills and experience" intro="What I work with today, and where I’m still learning." />
      <div className="grid gap-4 sm:grid-cols-2">
        {Object.entries(skills).map(([group, items]) => (
          <Card key={group}>
            <h3 className="font-display text-lg font-semibold">{group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {items.map((s) => <li key={s} className="rounded-full border border-line px-3 py-1 text-sm text-muted">{s}</li>)}
            </ul>
          </Card>
        ))}
      </div>
      <ol className="mt-12 space-y-8 border-l border-accent/50 pl-6">
        {experience.map((e) => (
          <li key={e.title}>
            <h3 className="font-display text-lg font-semibold">{e.title}</h3>
            <p className="text-sm text-accent">{e.place}</p>
            <p className="mt-1 text-muted">{e.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
