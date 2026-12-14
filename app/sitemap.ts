import type { MetadataRoute } from "next";
import { SITE_URL } from "@/src/constants/seo";
import { caseStudies } from "@/src/data/case-studies";

const LAST_CONTENT_UPDATE = new Date("2026-09-24T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "weekly",
      priority: 1,
      images: [`${SITE_URL}/LogoET.png`],
    },
    {
      url: `${SITE_URL}/services`,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${SITE_URL}/projects/casos/servicios-trabajo.webp`],
    },
    {
      url: `${SITE_URL}/services/sistemas-internos`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${SITE_URL}/se%C3%B1ales/a.jpg`],
    },
    {
      url: `${SITE_URL}/services/datos-y-tableros-de-gestion`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${SITE_URL}/se%C3%B1ales/b.png`],
    },
    {
      url: `${SITE_URL}/services/sitios-web-para-empresas`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${SITE_URL}/se%C3%B1ales/c.png`],
    },
    {
      url: `${SITE_URL}/projects`,
      changeFrequency: "monthly",
      priority: 0.9,
      images: caseStudies.flatMap(study => study.cover ? [SITE_URL + study.cover.src] : []),
    },
    ...caseStudies.map(study => ({
      url: `${SITE_URL}/projects/${study.slug}`,
      ...(study.cover && { images: [study.cover, ...(study.strips ?? []).map(strip => strip.image)].map(image => SITE_URL + image.src) }),
    })),
    {
      url: `${SITE_URL}/about-me`,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/1_ext.webp`],
    },
  ];
}
