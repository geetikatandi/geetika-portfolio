"use client";
import { useState } from "react";
import { site } from "@/content";

const field = "mt-2 w-full border-b border-ink/15 bg-transparent pb-3 text-lg text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-ink";

/**
 * Three fields, nothing more. No backend yet: on submit it opens the visitor's email app,
 * filled in and addressed to Geetika. Swap `send` for a form service when one is set up.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) || "").trim();
    const subject = encodeURIComponent(`Hello from ${get("name")}`);
    const body = encodeURIComponent(`${get("message")}\n\n${get("name")}\n${get("email")}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <form onSubmit={send} className="rounded-3xl bg-white p-7 text-ink md:p-10">
      <label className="block">
        <span className="text-sm text-ink/55">Your name</span>
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="mt-8 block">
        <span className="text-sm text-ink/55">Email</span>
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className="mt-8 block">
        <span className="text-sm text-ink/55">What’s going on</span>
        <textarea name="message" required rows={5} className={`${field} resize-none`} placeholder="Your business, and what you’d like help with" />
      </label>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <button type="submit" className="rounded-full bg-ink px-8 py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-pink hover:text-ink">
          Send
        </button>
        <p className="text-sm text-ink/45">{sent ? "Your email app should open with this filled in" : "I reply within a working day"}</p>
      </div>
    </form>
  );
}
