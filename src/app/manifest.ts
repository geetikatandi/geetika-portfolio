import type { MetadataRoute } from "next";
import { site } from "@/content";
import { description } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.fullName} · ${site.role}`,
    short_name: site.fullName,
    description,
    start_url: "/",
    display: "browser",
    background_color: "#1f1f1c",
    theme_color: "#1f1f1c",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/logo-square.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/logo-square.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
