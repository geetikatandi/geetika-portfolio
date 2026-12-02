import type { Metadata } from "next";
import Hero from "@/components/Hero";
import { site } from "@/content";
import { abs, ld, logo, person } from "@/lib/seo";
import { About, Capabilities, CaseStudy, Services, Skills, Statement, Testimonials, Toolkit, Work } from "@/components/Sections";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// what she offers, as structured data (services + the work behind them)
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": abs("/#business"),
      name: `${site.fullName} · Digital Marketing`,
      url: abs("/"),
      image: abs(site.heroImageDesktop),
      logo: { "@type": "ImageObject", url: abs(logo.square), width: 512, height: 512 },
      email: site.email,
      founder: { "@id": person["@id"] },
      areaServed: [{ "@type": "City", name: "London" }, { "@type": "Country", name: "United Kingdom" }, "Worldwide (remote)"],
      address: { "@type": "PostalAddress", addressLocality: "London", addressCountry: "GB" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: site.capabilities.map((c) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: c.name, description: `${c.when} ${c.items.join(", ")}.`, provider: { "@id": person["@id"] } },
        })),
      },
    },
    {
      "@type": "ItemList",
      name: "Selected work",
      itemListElement: site.work.map((w, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "CreativeWork", name: w.title, about: w.category, description: `${w.what} ${w.did}`, creator: { "@id": person["@id"] } } })),
    },
  ],
};

export default function Home() {
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(jsonLd)} />
      <Hero />
      <About />
      <Skills />
      <Capabilities />
      <Toolkit />
      <Statement />
      <Work />
      <CaseStudy />
      <Services />
      <Testimonials />
    </main>
  );
}
