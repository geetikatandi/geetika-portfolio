import type { Metadata } from "next";
import { Archivo, Inter, Instrument_Serif } from "next/font/google";
import Providers from "@/components/Providers";
import Nav from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { site } from "@/content";
import "./globals.css";

const display = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });
const sans = Inter({ variable: "--font-inter", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

export const metadata: Metadata = {
  // PLACEHOLDER: set NEXT_PUBLIC_SITE_URL to the real domain before launch
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://geetikatandi.com"),
  title: { default: `${site.fullName} · ${site.role}`, template: `%s · ${site.fullName}` },
  description: "Social media, paid ads, SEO, content writing, AI images and video, and data and automation for businesses in any field. See my work and get in touch.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${serif.variable} antialiased`}>
      <body>
        <Providers>
          <Nav />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
