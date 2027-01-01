"use client";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  }
  return (
    <button type="button" onClick={toggle} aria-label="Switch light or dark mode" className="grid h-11 w-11 place-items-center rounded-full border border-line hover:border-accent">
      <span aria-hidden className="h-4 w-4 rounded-full border-2 border-accent bg-[linear-gradient(90deg,rgb(var(--accent))_50%,transparent_50%)]" />
    </button>
  );
}
