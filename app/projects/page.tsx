import { SITE_URL } from "@/src/constants/seo";
import { caseStudies } from "@/src/data/case-studies";
import { WEBSITE_ID, jsonLd } from "@/src/lib/seo";
import ProjectsClient from "./ProjectsClient";

const url = `${SITE_URL}/projects`;

/* La página lista los mismos casos que caseStudies, en el mismo orden. */
const schema = [
  { "@type": "CollectionPage", "@id": `${url}#page`, url, name: "Casos", inLanguage: "es", isPartOf: { "@id": WEBSITE_ID }, mainEntity: { "@id": `${url}#cases` } },
  { "@type": "ItemList", "@id": `${url}#cases`, itemListElement: caseStudies.map((study, index) => ({ "@type": "ListItem", position: index + 1, url: `${url}/${study.slug}`, name: study.title.es })) },
];

export default function ProjectsPage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
    <ProjectsClient />
  </>;
}
