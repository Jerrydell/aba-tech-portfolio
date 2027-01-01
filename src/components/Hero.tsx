"use client";

import { MotionConfig, motion } from "framer-motion";
import { site } from "@/data/site";
import { images } from "@/lib/images";
import { Button } from "./ui/Button";

export function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:grid-cols-[1.2fr_1fr] md:py-20">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-6xl">{site.tagline}</h1>
          <p className="mt-6 max-w-lg text-lg text-muted">
            I’m {site.name}, a computer science student at Tarkwa Senior High School. I build digital products, consult and teach technology.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#projects">View my projects</Button>
            <Button href="#contact" variant="secondary">Get in touch</Button>
          </div>
        </motion.div>
        <div className="relative mx-auto w-full max-w-sm">
          <img src={images.portrait} alt={`Portrait of ${site.name}`} className="aspect-[4/5] w-full rounded-b-3xl rounded-t-full border border-accent/50 object-cover shadow-glow" />
          <motion.div aria-hidden initial={{ opacity: 0, rotate: 0 }} animate={{ opacity: 1, rotate: -14 }} transition={{ duration: 1.2, delay: 0.3 }}
            className="pointer-events-none absolute -inset-x-3 bottom-10 h-24 rounded-[50%] border-b-2 border-accent" />
        </div>
      </section>
    </MotionConfig>
  );
}
