import type { Metadata } from "next";
import { site } from "@/content";
import ContactForm from "@/components/ContactForm";
import { abs, ld, person } from "@/lib/seo";
import { toolLogos } from "@/components/toolLogos";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell me about your business and what you need help with: social media, ads, SEO, websites, AI or automation. I reply within one working day.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: `Contact · ${site.fullName}`, description: "Tell me about your business. I reply within one working day." },
};

// PLACEHOLDER: answers to confirm with Geetika
const faqs = [
  ["Do you only work with restaurants?", "No. I run content for a restaurant in London, but I work with shops, clinics, salons, startups, agencies and personal brands too. If you sell something, I can help people find it."],
  ["Do you work with businesses outside London?", "Yes. Almost everything I do works remotely, so I work with businesses across the UK and abroad. For photo and video I’ll either come in or work from what your team shoots."],
  ["How much does it cost?", "It depends on what you need, so every quote is built around your business after a short call. You’ll always know exactly what’s included before anything starts."],
  ["Can I start with just one thing?", "Of course. Most clients start with one area, like social media or their Google listing, and add more once they see it working."],
  ["Do I need to sign a long contract?", "No. Monthly work runs month to month, and projects have a clear scope and finish date."],
  ["Will I own everything you make?", "Yes. Posts, ads, copy, dashboards and automations are yours, set up on your accounts."],
];

const socials = [
  ["Instagram", site.instagram],
  ["LinkedIn", site.linkedin],
  ["WhatsApp", site.whatsapp],
];

export default function ContactPage() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={ld({
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "ContactPage", url: abs("/contact"), name: `Contact ${site.fullName}`, about: { "@id": person["@id"] }, mainEntity: { "@id": person["@id"] } },
            { "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
          ],
        })}
      />
      <section className="bg-char pb-20 pt-36 text-white md:pb-28 md:pt-44">
        <div className="mx-auto grid max-w-[84rem] grid-cols-1 gap-14 px-5 md:px-10 lg:grid-cols-[1fr_0.9fr] lg:items-end lg:gap-20">
          <div>
            <h1 className="font-cond whitespace-nowrap text-[17.5vw] uppercase leading-[0.85] md:text-[13vw] lg:text-[8.4vw]">Let’s talk</h1>
            <p className="mt-8 max-w-md font-serif text-2xl italic leading-snug text-white/75 md:text-[1.75rem]">
              Tell me what your business does and what isn’t working yet. I’ll reply within a working day, we’ll have a short call, and you’ll get a plan with a clear price.
            </p>
            <p className="mt-6 text-white/50">{site.availability}</p>

            <a href={`mailto:${site.email}`} className="font-cond mt-12 inline-block text-[7.6vw] uppercase leading-none underline decoration-white/20 decoration-2 underline-offset-[0.18em] transition-colors hover:text-pink hover:decoration-pink md:text-5xl">
              {site.email}
            </a>
            <div className="mt-8 flex items-center gap-6">
              {socials.map(([l, h]) => {
                const mark = toolLogos[l];
                return (
                  <a key={l} href={h} target="_blank" rel="noreferrer" aria-label={l} className="text-white/60 transition-colors hover:text-pink">
                    {mark && <svg viewBox={mark.vb} aria-hidden className="size-6 fill-current" dangerouslySetInnerHTML={{ __html: mark.body }} />}
                  </a>
                );
              })}
              <a href={site.callLink} target="_blank" rel="noreferrer" className="ml-2 text-sm text-white/60 underline decoration-white/20 underline-offset-4 transition-colors hover:text-pink hover:decoration-pink">
                Or book a 20-minute call
              </a>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="bg-white py-20 text-ink md:py-28">
        <div className="mx-auto grid max-w-[84rem] gap-12 px-5 md:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 className="font-cond text-[14vw] uppercase leading-[0.85] md:text-[6vw]">
              Good to
              <br />
              know
            </h2>
            <p className="mt-5 max-w-xs font-serif text-xl italic leading-snug text-ink/55">The questions business owners usually ask before getting in touch.</p>
          </div>
          <div>
            {faqs.map(([q, a]) => (
              <details key={q} className="group border-b border-ink/10 py-5 first:pt-0 [&_summary::-webkit-details-marker]:hidden">
                <summary className="font-cond flex cursor-pointer list-none items-center justify-between gap-6 text-2xl uppercase leading-tight md:text-3xl">
                  {q}
                  <span aria-hidden className="text-2xl text-ink/40 transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink/70">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
