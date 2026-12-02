import type { Metadata, Viewport } from "next";
import { Archivo, Inter, Instrument_Serif } from "next/font/google";
import Providers from "@/components/Providers";
import Nav from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { site } from "@/content";
import { baseUrl, description, ld, person, website } from "@/lib/seo";
import "./globals.css";

const display = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });
const sans = Inter({ variable: "--font-inter", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: { default: `${site.fullName} · Digital Marketer, Content & AI Specialist in London`, template: `%s · ${site.fullName}` },
  description,
  applicationName: site.fullName,
  authors: [{ name: site.fullName, url: baseUrl }],
  creator: site.fullName,
  publisher: site.fullName,
  keywords: [
    "digital marketer London",
    "social media manager",
    "content creator for small businesses",
    "Meta ads",
    "Google Ads",
    "local SEO",
    "Google Business Profile",
    "AI content",
    "AI product photography",
    "marketing automation",
    "Zapier",
    "Tableau dashboards",
    "freelance marketer UK",
  ],
  category: "marketing",
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": [{ url: "/blog/rss.xml", title: `${site.fullName} · Blog` }] },
  },
  openGraph: {
    type: "website",
    siteName: site.fullName,
    locale: "en_GB",
    url: "/",
    title: `${site.fullName} · Digital Marketer, Content & AI Specialist`,
    description,
  },
  twitter: { card: "summary_large_image", title: `${site.fullName} · Digital Marketer, Content & AI Specialist`, description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: "#1f1f1c",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${display.variable} ${sans.variable} ${serif.variable} antialiased`}>
      <body>
        {/* who this site is about, on every page */}
        <script type="application/ld+json" dangerouslySetInnerHTML={ld({ "@context": "https://schema.org", "@graph": [person, website] })} />
        <a href="#main" className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-pink px-5 py-3 text-sm font-semibold text-ink transition-transform focus:translate-y-0">
          Skip to content
        </a>
        <Providers>
          <Nav />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
