"use client";

import { useState } from "react";
import { site } from "@/data/site";
import { images } from "@/lib/images";
import { Button } from "./ui/Button";
import { ThemeToggle } from "./ThemeToggle";

const links = ["About", "Skills", "Projects", "Contact"];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const items = links.map((l) => (
    <li key={l}>
      <a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="block py-3 text-sm font-medium text-muted hover:text-ink">{l}</a>
    </li>
  ));
  return (
    <header onKeyDown={(e) => e.key === "Escape" && setOpen(false)} className="sticky top-0 z-20 border-b border-line/60 bg-bg/85 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#top" className="flex items-center gap-2 font-display font-bold">
          <img src={images.logo} alt="" className="w-11" />
          {site.brand}
        </a>
        <ul className="hidden gap-8 md:flex">{items}</ul>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button href="#contact" className="!hidden md:!inline-flex">Let’s talk</Button>
          <button type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)} className="min-h-11 rounded-full border border-line px-4 text-sm font-semibold md:hidden">
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>
      {open && <ul id="mobile-menu" className="border-t border-line px-5 py-2 md:hidden">{items}</ul>}
    </header>
  );
}
