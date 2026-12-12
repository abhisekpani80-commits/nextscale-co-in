import type { MetadataRoute } from "next";
import { SITE_IDENTITY } from "@/lib/routes";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_IDENTITY.legalName} — Client Acquisition Studio`,
    short_name: SITE_IDENTITY.brand,
    description:
      "Websites, content and WhatsApp booking for service businesses.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8f9fb",
    theme_color: "#193dfa",
    lang: "en-IN",
    categories: ["business", "marketing", "productivity"],
    icons: [
      {
        src: "/nextscale-favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      { src: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
    ],
  };
}
