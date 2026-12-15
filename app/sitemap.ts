import type { MetadataRoute } from "next";
import { SITE_URL } from "@/src/constants/seo";
import { caseStudies } from "@/src/data/case-studies";

/* lastModified = última fecha real en que cambió el contenido de esa página (a mano, nunca la hora del build).
   Se omite donde no hay una fecha confirmada. */
const UPDATED: Record<string, string> = {
  "": "2026-12-14",
  "/about-me": "2026-12-14",
  "/services/sistemas-internos": "2026-09-24",
  "/services/datos-y-tableros-de-gestion": "2026-09-24",
  "/services/sitios-web-para-empresas": "2026-09-24",
  "/projects/pearl-connexions": "2026-12-14",
  "/projects/taxi-control": "2026-12-14",
};

const entry = (path: string, images: string[] = []): MetadataRoute.Sitemap[number] => ({
  url: SITE_URL + path,
  ...(UPDATED[path] && { lastModified: new Date(`${UPDATED[path]}T00:00:00.000Z`) }),
  ...(images.length && { images: images.map(src => SITE_URL + src) }),
});

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry("", ["/og/inicio.jpg", "/home/hero-escenario.webp"]),
    entry("/services"),
    entry("/services/sistemas-internos", ["/se%C3%B1ales/a.jpg"]),
    entry("/services/datos-y-tableros-de-gestion", ["/se%C3%B1ales/b.png"]),
    entry("/services/sitios-web-para-empresas", ["/se%C3%B1ales/c.png"]),
    entry("/projects", caseStudies.flatMap(study => study.cover ? [study.cover.src] : [])),
    ...caseStudies.map(study => entry(`/projects/${study.slug}`,
      study.cover ? [study.cover, ...(study.strips ?? []).map(strip => strip.image)].map(image => image.src) : [])),
    entry("/about-me", ["/about/enzo-retrato-nitido.webp"]),
  ];
}
