import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Enzo Thome",
    short_name: "Enzo Thome",
    description: "Sistemas internos, tableros y webs a medida para que tu negocio funcione sin que todo dependa de vos.",
    start_url: "/",
    display: "browser",
    background_color: "#0F172A",
    theme_color: "#0F172A",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
