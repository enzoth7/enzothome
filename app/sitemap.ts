import type { MetadataRoute } from "next";
import { SITE_URL } from "@/src/constants/seo";
import { caseStudies } from "@/src/data/case-studies";
import { blogPosts } from "@/src/data/blog";
import { pageUrl } from "@/src/lib/seo";

/* lastModified = última fecha real en que cambió el contenido de esa página (a mano, nunca la hora del build).
   Se omite donde no hay una fecha confirmada. Cada página va en español y en inglés, con su hreflang. */
const UPDATED: Record<string, string> = {
  "/": "2026-12-14",
  "/about-me": "2026-12-14",
  "/services/sistemas-internos": "2026-09-24",
  "/services/datos-y-tableros-de-gestion": "2026-09-24",
  "/services/sitios-web-para-empresas": "2026-09-24",
  "/projects/pearl-connexions": "2026-12-14",
  "/projects/taxi-control": "2026-12-14",
  "/blog": blogPosts.map(post => post.updated).sort().at(-1)!,
  ...Object.fromEntries(blogPosts.map(post => [`/blog/${post.id}`, post.updated])),
};

const PAGES: { path: string; images?: string[] }[] = [
  { path: "/", images: ["/home/hero-escenario.webp"] },
  { path: "/services" },
  { path: "/services/sistemas-internos", images: ["/se%C3%B1ales/a.jpg"] },
  { path: "/services/datos-y-tableros-de-gestion", images: ["/se%C3%B1ales/b.png"] },
  { path: "/services/sitios-web-para-empresas", images: ["/se%C3%B1ales/c.png"] },
  { path: "/projects", images: caseStudies.flatMap(study => study.cover ? [study.cover.src] : []) },
  ...caseStudies.map(study => ({
    path: `/projects/${study.slug}`,
    images: study.cover ? [study.cover, ...(study.strips ?? []).map(strip => strip.image)].map(image => image.src) : [],
  })),
  { path: "/about-me", images: ["/about/enzo-retrato-nitido.webp"] },
  { path: "/blog", images: blogPosts.map(post => post.cover.src) },
  ...blogPosts.map(post => ({ path: `/blog/${post.id}`, images: [post.cover.src] })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap(({ path, images = [] }) => (["es", "en"] as const).map(lang => ({
    url: pageUrl(lang, path),
    ...(UPDATED[path] && { lastModified: new Date(`${UPDATED[path]}T00:00:00.000Z`) }),
    alternates: { languages: { es: pageUrl("es", path), en: pageUrl("en", path), "x-default": pageUrl("es", path) } },
    ...(images.length && { images: images.map(src => SITE_URL + src) }),
  })));
}
