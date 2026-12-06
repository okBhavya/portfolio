import type { MetadataRoute } from "next";
import { profileConfig } from "@/data/profile";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profileConfig.name} — GTM, Growth & Technical Product Portfolio`,
    short_name: profileConfig.name,
    description: profileConfig.positioningStatement,
    start_url: "/",
    display: "standalone",
    background_color: "#fafafa",
    theme_color: "#065f46",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
