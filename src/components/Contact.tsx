"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/data/site";
import { SectionHeading } from "./ui/SectionHeading";

const service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const template = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const key = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
const field = "mt-1 w-full rounded-xl border border-line bg-surface px-4 py-3 text-ink focus:border-accent";

export function Contact() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.website) return; // spam trap: people never see this field
    if (!service || !template || !key) {
      setStatus(`The form isn’t set up yet. Please email ${site.email}.`);
      return;
    }
    setSending(true);
    setStatus("");
    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service_id: service, template_id: template, user_id: key,
          template_params: { from_name: data.name, reply_to: data.email, message: data.message } }),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("Message sent. Thank you!");
    } catch {
      setStatus(`Your message wasn’t sent. Please try again or email ${site.email}.`);
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="mx-auto grid max-w-6xl scroll-mt-20 gap-10 border-t border-line px-5 py-16 md:grid-cols-2">
      <div>
        <SectionHeading title="Let’s work together" intro="Tell me what you want to build or learn." />
        <a href={`mailto:${site.email}`} className="break-all font-semibold text-accent hover:underline">{site.email}</a>
      </div>
      <form onSubmit={submit} className="space-y-4">
        <label className="block text-sm font-medium">Name<input name="name" required maxLength={80} autoComplete="name" className={field} /></label>
        <label className="block text-sm font-medium">Email<input name="email" type="email" required maxLength={120} autoComplete="email" className={field} /></label>
        <label className="block text-sm font-medium">Message<textarea name="message" required maxLength={2000} rows={5} className={field} /></label>
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <button type="submit" disabled={sending} className="min-h-11 w-full rounded-full bg-accent px-6 text-sm font-semibold text-on-accent hover:shadow-glow disabled:opacity-60">
          {sending ? "Sending…" : "Send message"}
        </button>
        <p role="status" className="text-sm text-muted">{status}</p>
      </form>
    </section>
  );
}
