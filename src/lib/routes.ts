import type { SiteLanguage } from "./site-language";
import { BLOG_SLUGS } from "@/src/data/blog-slugs";

/* Direcciones públicas de cada idioma.
   El código usa la ruta interna (en inglés, como las carpetas de app/[lang]); la gente y Google ven la pública:
   español sin prefijo y con palabras en español, inglés bajo /en y con palabras en inglés. */
const SECTIONS: { internal: string; es: string; en: string }[] = [
  ...BLOG_SLUGS.map(post => ({ internal: `/blog/${post.id}`, es: `/blog/${post.id}`, en: `/blog/${post.en}` })),
  { internal: "/blog", es: "/blog", en: "/blog" },
  { internal: "/services/sistemas-internos", es: "/servicios/sistemas-internos", en: "/services/internal-systems" },
  { internal: "/services/datos-y-tableros-de-gestion", es: "/servicios/datos-y-tableros-de-gestion", en: "/services/data-dashboards" },
  { internal: "/services/sitios-web-para-empresas", es: "/servicios/sitios-web-para-empresas", en: "/services/business-websites" },
  { internal: "/services", es: "/servicios", en: "/services" },
  { internal: "/projects", es: "/casos", en: "/projects" },
  { internal: "/about-me", es: "/sobre-mi", en: "/about" },
];

const startsWith = (path: string, base: string) => path === base || path.startsWith(base + "/");

/** Ruta interna ("/projects/matearte", "/#contacto") → dirección pública del idioma ("/casos/matearte", "/en#contacto"). */
export function publicPath(language: SiteLanguage, internal: string): string {
  const cut = internal.search(/[?#]/);
  const path = (cut < 0 ? internal : internal.slice(0, cut)) || "/";
  const rest = cut < 0 ? "" : internal.slice(cut);
  const section = SECTIONS.find(s => startsWith(path, s.internal));
  const local = section ? section[language] + path.slice(section.internal.length) : path;
  if (language === "es") return local + rest;
  return (local === "/" ? "/en" : "/en" + local) + rest;
}

/** Dirección pública → idioma y ruta interna. null si no es una página del sitio público. */
export function internalPath(pathname: string): { language: SiteLanguage; path: string } | null {
  const language: SiteLanguage = startsWith(pathname, "/en") ? "en" : "es";
  const local = language === "en" ? pathname.slice(3) || "/" : pathname;
  if (local === "/") return { language, path: "/" };
  const section = SECTIONS.find(s => startsWith(local, s[language]));
  return section ? { language, path: section.internal + local.slice(section[language].length) } : null;
}

/** Para enlaces: traduce solo las páginas del sitio público; el resto (portal, archivos, externos) queda igual. */
export function localizeHref(language: SiteLanguage, href: string): string {
  if (!href.startsWith("/")) return href;
  const path = href.split(/[?#]/)[0] || "/";
  return path === "/" || SECTIONS.some(s => startsWith(path, s.internal)) ? publicPath(language, href) : href;
}

/** La misma página en el otro idioma. */
export function alternatePath(pathname: string): string {
  const match = internalPath(pathname);
  return match ? publicPath(match.language === "es" ? "en" : "es", match.path) : pathname;
}
