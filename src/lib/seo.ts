import type { Metadata } from "next";
import { SITE_URL } from "@/src/constants/seo";
import { publicPath } from "@/src/lib/routes";
import type { SiteLanguage } from "@/src/lib/site-language";

export type Bilingual = { es: string; en: string };
export const both = (es: string, en: string): Bilingual => ({ es, en });

/* Imagen para compartir del sitio (1200×630, medidas de public/og/inicio*.jpg). */
export const SHARE_IMAGE = {
  es: { url: "/og/inicio.jpg", width: 1200, height: 630, alt: "Enzo Thome: ayudo a que tu negocio funcione sin que todo dependa de vos" },
  en: { url: "/og/inicio-en.jpg", width: 1200, height: 630, alt: "Enzo Thome: I help your business run without everything depending on you" },
};

export const PERSON_ID = `${SITE_URL}/#person`;
export const BUSINESS_ID = `${SITE_URL}/#business`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Dirección absoluta de una página en un idioma (la home sin barra final, como la canonical histórica). */
export function pageUrl(language: SiteLanguage, internal: string) {
  const path = publicPath(language, internal);
  return path === "/" ? SITE_URL : SITE_URL + path;
}

/** canonical propia + hreflang a la misma página en el otro idioma; x-default es el español. */
export function languageAlternates(language: SiteLanguage, internal: string): Metadata["alternates"] {
  return {
    canonical: pageUrl(language, internal),
    languages: { es: pageUrl("es", internal), en: pageUrl("en", internal), "x-default": pageUrl("es", internal) },
  };
}

type PageMeta = {
  lang: SiteLanguage; path: string; title: Bilingual; description: Bilingual;
  shareTitle?: Bilingual; shareDescription?: Bilingual; type?: "website" | "profile" | "article";
  image?: { url: string; width: number; height: number; alt: string };
};

/* Metadata de una página: canonical y hreflang propios, y Open Graph siempre con imagen
   (el openGraph de una página reemplaza el del layout raíz entero). */
export function pageMetadata({ lang, path, title, description, shareTitle = title, shareDescription = description, type = "website", image = SHARE_IMAGE[lang] }: PageMeta): Metadata {
  return {
    title: { absolute: title[lang] },
    description: description[lang],
    alternates: languageAlternates(lang, path),
    openGraph: { type, title: shareTitle[lang], description: shareDescription[lang], url: pageUrl(lang, path), siteName: "Enzo Thome", locale: lang === "es" ? "es_UY" : "en_US", alternateLocale: lang === "es" ? "en_US" : "es_UY", images: [image] },
    twitter: { card: "summary_large_image", title: shareTitle[lang], description: shareDescription[lang], images: [image] },
  };
}

export type LangParams = { params: Promise<{ lang: string }> };
export async function langOf(params: LangParams["params"]): Promise<SiteLanguage> {
  return (await params).lang === "en" ? "en" : "es";
}

/* JSON-LD como texto seguro para un <script>. */
export function jsonLd(graph: object[]) {
  return { __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") };
}
