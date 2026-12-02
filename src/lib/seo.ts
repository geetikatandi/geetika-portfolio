import { site } from "@/content";

// PLACEHOLDER: set NEXT_PUBLIC_SITE_URL to the real domain before launch
export const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://geetikatandi.com").replace(/\/$/, "");
export const abs = (path = "/") => `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;

export const description =
  "Geetika Tandi is a London-based digital marketer and content specialist. Social media, paid ads, SEO, content writing, AI images and video, data dashboards and automation for businesses in any field.";

export const sameAs = [site.instagram, site.linkedin].filter((u) => !/^https?:\/\/(www\.)?(instagram|linkedin)\.com\/?$/.test(u)); // only real profile URLs

/** The person behind the site, reused on every page's structured data. */
export const person = {
  "@type": "Person",
  "@id": abs("/#geetika"),
  name: site.fullName,
  givenName: "Geetika",
  familyName: "Tandi",
  jobTitle: site.role,
  description,
  url: abs("/"),
  image: abs(site.heroImageDesktop),
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: "London", addressCountry: "GB" },
  knowsAbout: site.capabilities.flatMap((c) => [c.name, ...c.items.slice(0, 3)]),
  knowsLanguage: ["en"],
  ...(sameAs.length ? { sameAs } : {}),
};

export const website = {
  "@type": "WebSite",
  "@id": abs("/#website"),
  url: abs("/"),
  name: site.fullName,
  description,
  inLanguage: "en-GB",
  publisher: { "@id": person["@id"] },
};

/** Serialise JSON-LD safely for a <script> tag. */
export const ld = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
