import type { Metadata } from "next";
import { SITE_URL } from "@/src/constants/seo";

/* Imagen para compartir del sitio (1200×630, medida del archivo public/og/inicio.jpg). */
export const SHARE_IMAGE = { url: "/og/inicio.jpg", width: 1200, height: 630, alt: "Enzo Thome: ayudo a que tu negocio funcione sin que todo dependa de vos" };

export const PERSON_ID = `${SITE_URL}/#person`;
export const BUSINESS_ID = `${SITE_URL}/#business`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

type PageMeta = { path: string; title: string; description: string; shareTitle?: string; shareDescription?: string; image?: typeof SHARE_IMAGE; type?: "website" | "profile" | "article" };

/* Metadata de una página: canonical propia y Open Graph siempre con imagen
   (el openGraph de una página reemplaza el del layout raíz entero). */
export function pageMetadata({ path, title, description, shareTitle = title, shareDescription = description, image = SHARE_IMAGE, type = "website" }: PageMeta): Metadata {
  const url = SITE_URL + path;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type, title: shareTitle, description: shareDescription, url, siteName: "Enzo Thome", locale: "es_UY", images: [image] },
    twitter: { card: "summary_large_image", title: shareTitle, description: shareDescription, images: [image] },
  };
}

/* JSON-LD como texto seguro para un <script>. */
export function jsonLd(graph: object[]) {
  return { __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") };
}
