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
      { src: "/icon", sizes: "64x64", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
