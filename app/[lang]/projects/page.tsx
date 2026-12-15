import { caseStudies } from "@/src/data/case-studies";
import { WEBSITE_ID, jsonLd, langOf, pageUrl, type LangParams } from "@/src/lib/seo";
import ProjectsClient from "./ProjectsClient";

/* La página lista los mismos casos que caseStudies, en el mismo orden. */
export default async function ProjectsPage({ params }: LangParams) {
  const lang = await langOf(params);
  const url = pageUrl(lang, "/projects");
  const schema = [
    { "@type": "CollectionPage", "@id": `${url}#page`, url, name: lang === "es" ? "Casos" : "Cases", inLanguage: lang, isPartOf: { "@id": WEBSITE_ID }, mainEntity: { "@id": `${url}#cases` } },
    { "@type": "ItemList", "@id": `${url}#cases`, itemListElement: caseStudies.map((study, index) => ({ "@type": "ListItem", position: index + 1, url: pageUrl(lang, `/projects/${study.slug}`), name: study.title[lang] })) },
  ];
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
    <ProjectsClient />
  </>;
}
