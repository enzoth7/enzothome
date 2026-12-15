import { notFound } from "next/navigation";
import { LanguageProvider } from "@/src/context/LanguageContext";
import type { SiteLanguage } from "@/src/lib/site-language";

/* Sitio público en dos idiomas. proxy.ts reescribe /casos → /es/projects y /en/projects → /en/projects. */
export default async function LanguageLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang !== "es" && lang !== "en") notFound();
  return <LanguageProvider initialLanguage={lang as SiteLanguage} fixed>{children}</LanguageProvider>;
}
