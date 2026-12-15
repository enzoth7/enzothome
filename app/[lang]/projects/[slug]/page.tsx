import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies } from "@/src/data/case-studies";
import { SITE_URL } from "@/src/constants/seo";
import { languageAlternates, pageUrl } from "@/src/lib/seo";
import CaseDetail from "./CaseDetail";

type Props = { params: Promise<{ slug: string; lang: string }> };

async function loadCase({ params }: Props) {
  const { slug, lang: routeLang } = await params;
  const index = caseStudies.findIndex(study => study.slug === slug);
  if (index < 0) notFound();
  const study = caseStudies[index];
  const lang = routeLang === "en" ? "en" as const : "es" as const;
  return { study, index, lang, path: `/projects/${study.slug}`, url: pageUrl(lang, `/projects/${study.slug}`) };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { study, lang, path, url } = await loadCase(props);
  const title = `${study.searchTitle[lang]} | Enzo Thome`;
  const description = study.description[lang];
  // Tarjeta de 1200×630 por caso (public/og/caso-<slug>.jpg), armada desde la captura del caso.
  const images = [{ url: `/og/caso-${study.slug}${lang === "en" ? "-en" : ""}.jpg`, width: 1200, height: 630, alt: study.cover?.alt[lang] ?? study.title[lang] }];
  return {
    title: { absolute: title }, description, alternates: languageAlternates(lang, path),
    openGraph: { type: "article", title, description, url, images, siteName: "Enzo Thome", locale: lang === "es" ? "es_UY" : "en_US" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function CasePage(props: Props) {
  const { study, lang, index, url } = await loadCase(props);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${url}#page`, url, name: study.title[lang], inLanguage: lang,
        description: study.intro[lang], isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumbs` }, mainEntity: { "@id": `${url}#case` } },
      { "@type": "Article", "@id": `${url}#case`, headline: study.title[lang], description: study.intro[lang],
        inLanguage: lang, mainEntityOfPage: { "@id": `${url}#page` }, author: { "@id": `${SITE_URL}/#person` }, publisher: { "@id": `${SITE_URL}/#business` },
        ...(study.cover ? { image: [study.cover, ...(study.strips ?? []).map(strip => strip.image)].map(img => SITE_URL + img.src) } : {}) },
      { "@type": "BreadcrumbList", "@id": `${url}#breadcrumbs`, itemListElement: [
        { "@type": "ListItem", position: 1, name: lang === "es" ? "Todos los casos" : "All cases", item: pageUrl(lang, "/projects") },
        { "@type": "ListItem", position: 2, name: study.title[lang], item: url },
      ] },
    ],
  };
  const next = caseStudies[(index + 1) % caseStudies.length];
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <CaseDetail study={study} next={{ slug: next.slug, title: next.title, client: next.client }} />
  </>;
}
