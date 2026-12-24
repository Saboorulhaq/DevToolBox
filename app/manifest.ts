import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DevToolbox",
    short_name: "DevToolbox",
    description: "Free online developer utilities. Most tools run in your browser.",
    start_url: "/",
    display: "standalone",
    background_color: "#050806",
    theme_color: "#050806",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
