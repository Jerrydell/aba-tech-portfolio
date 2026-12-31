import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";
import { images } from "@/lib/images";

// Temporary design system preview. Phase 2 replaces it with navigation and hero.
export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12">
      <img src={images.logo} alt={`${site.brand} logo`} className="mb-6 w-24" />
      <h1 className="font-display text-5xl font-extrabold sm:text-7xl">{site.brand}</h1>
      <p className="mt-4 text-lg text-muted">{site.tagline}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href={`mailto:${site.email}`}>Email me</Button>
        <Button href={site.github} variant="secondary">View GitHub</Button>
      </div>
      <section className="mt-16">
        <SectionHeading title="What I do" />
        <div className="grid gap-4 sm:grid-cols-3">
          {site.services.map((s, i) => (
            <Card key={s} featured={i === 0}><h3 className="font-display text-xl font-semibold">{s}</h3></Card>
          ))}
        </div>
      </section>
      <img src={images.portrait} alt={site.name} className="mt-16 w-full max-w-sm rounded-2xl border border-line" />
    </main>
  );
}
