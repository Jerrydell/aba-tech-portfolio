export function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="mb-8 max-w-xl">
      <h2 className="font-display text-3xl font-bold sm:text-4xl">{title}</h2>
      {intro && <p className="mt-3 text-muted">{intro}</p>}
    </header>
  );
}
