export function Card({ featured = false, className = "", children }: { featured?: boolean; className?: string; children: React.ReactNode }) {
  const tone = featured ? "border-accent/60 bg-accent/10 shadow-glow" : "border-line bg-surface";
  return <article className={`rounded-2xl border p-6 ${tone} ${className}`}>{children}</article>;
}
