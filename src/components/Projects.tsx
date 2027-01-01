"use client";

import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/data/projects";
import { Button } from "./ui/Button";
import { SectionHeading } from "./ui/SectionHeading";

function Shot({ src, title }: { src?: string; title: string }) {
  return src ? (
    <img src={src} alt={`${title} screenshot`} loading="lazy" className="aspect-video w-full object-cover object-top" />
  ) : (
    <div className="grid aspect-video w-full place-items-center bg-accent/10 px-4 text-center font-display font-bold text-accent">{title}<span className="text-xs font-normal text-muted">Preview coming soon</span></div>
  );
}

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const [shot, setShot] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (active) dialog.current?.showModal();
  }, [active]);

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 border-t border-line px-5 py-16">
      <SectionHeading title="Projects" intro="Select a project to see more." />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <button key={p.slug} type="button" onClick={() => { setShot(0); setActive(p); }}
            className="group overflow-hidden rounded-2xl border border-line bg-surface text-left transition hover:-translate-y-1 hover:border-accent hover:shadow-glow">
            <Shot src={p.images[0]} title={p.title} />
            <span className="block p-6">
              <span className="font-display text-xl font-semibold">{p.title}</span>
              {p.status && <span className="ml-3 rounded-full border border-accent/50 px-2 py-0.5 text-xs text-accent">{p.status}</span>}
              <span className="mt-2 block text-muted">{p.summary}</span>
            </span>
          </button>
        ))}
      </div>

      <dialog ref={dialog} onClose={() => setActive(null)} aria-labelledby="project-title"
        className="max-h-[90vh] w-[min(56rem,94vw)] rounded-2xl border border-line bg-surface p-0 text-ink backdrop:bg-black/75">
        {active && (
          <div className="p-5 sm:p-8">
            <div className="mb-4 flex items-start justify-between gap-4">
              <h3 id="project-title" className="font-display text-2xl font-bold">{active.title}</h3>
              <button type="button" onClick={() => dialog.current?.close()} className="min-h-11 rounded-full border border-line px-4 text-sm font-semibold">Close</button>
            </div>
            <div className="overflow-hidden rounded-xl border border-line"><Shot src={active.images[shot]} title={active.title} /></div>
            {active.images.length > 1 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {active.images.map((src, i) => (
                  <button key={src} type="button" onClick={() => setShot(i)} aria-label={`Screenshot ${i + 1}`} aria-pressed={i === shot}
                    className={`w-20 overflow-hidden rounded-lg border-2 ${i === shot ? "border-accent" : "border-line"}`}>
                    <img src={src} alt="" className="aspect-video object-cover object-top" />
                  </button>
                ))}
              </div>
            )}
            <p className="mt-5 text-muted">{active.details}</p>
            <p className="mt-3 text-sm text-accent">{active.tech.join(" · ")}</p>
            {active.url && <Button href={active.url} target="_blank" rel="noreferrer" className="mt-5">Visit project</Button>}
          </div>
        )}
      </dialog>
    </section>
  );
}
