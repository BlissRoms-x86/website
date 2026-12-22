import type { MetadataRoute } from "next";

import { site } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    lang: site.language,
    start_url: "/",
    display: site.manifestDisplay,
    background_color: site.backgroundColor,
    theme_color: site.themeColor,
    icons: [
      { src: "/brand/icons/bliss-os-192.webp", sizes: "192x192", type: "image/webp" },
      { src: "/brand/icons/bliss-os-512.webp", sizes: "512x512", type: "image/webp" },
    ],
  };
}
