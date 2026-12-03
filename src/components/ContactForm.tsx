"use client";
import { useState } from "react";
import { site } from "@/content";

const field = "mt-2 w-full border-b border-ink/15 bg-transparent pb-3 text-lg text-ink outline-none transition-colors placeholder:text-ink/30 focus:border-ink";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Three fields, nothing more. Sends through Web3Forms, which emails the message to Geetika
 * (reply-to is the visitor's address). The hidden "botcheck" box is a honeypot: bots tick it,
 * people never see it, and Web3Forms drops submissions where it's ticked.
 */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const get = (k: string) => String(f.get(k) || "").trim();
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: site.formKey,
          subject: `New enquiry from ${get("name")} via geetikatandi.com`,
          from_name: "geetikatandi.com",
          name: get("name"),
          email: get("email"),
          message: get("message"),
          botcheck: f.get("botcheck") ? true : "",
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const note = {
    idle: "I reply within a working day",
    sending: "Sending…",
    sent: "Thanks! Your message is on its way. I’ll reply within a working day.",
    error: `Sorry, that didn’t send. Please email me at ${site.email}`,
  }[status];

  return (
    <form onSubmit={send} className="rounded-3xl bg-white p-7 text-ink md:p-10">
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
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
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-ink px-8 py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-pink hover:text-ink disabled:opacity-50"
        >
          {status === "sending" ? "Sending…" : "Send"}
        </button>
        <p role="status" aria-live="polite" className={`text-sm ${status === "error" ? "text-red-600" : "text-ink/45"}`}>
          {note}
        </p>
      </div>
    </form>
  );
}
