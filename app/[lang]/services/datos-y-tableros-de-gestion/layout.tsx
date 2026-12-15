import { BUSINESS_ID, WEBSITE_ID, both, jsonLd, langOf, pageMetadata, pageUrl, type LangParams } from "@/src/lib/seo";

const path = "/services/datos-y-tableros-de-gestion";
const copy = {
  title: both("Datos y tableros de gestión para empresas | Enzo Thome", "Data and management dashboards for businesses | Enzo Thome"),
  description: both(
    "Centralizá planillas y fuentes dispersas en tableros de gestión claros para seguir indicadores y decidir a tiempo.",
    "Bring scattered spreadsheets and sources into clear management dashboards to follow your numbers and decide in time."),
  shareDescription: both("Una vista clara de los datos que la empresa necesita para operar y decidir.", "A clear view of the data the company needs to run and decide."),
};
const name = both("Datos y tableros de gestión", "Data and management dashboards");

export async function generateMetadata({ params }: LangParams) {
  return pageMetadata({ lang: await langOf(params), path, ...copy });
}

export default async function Layout({ children, params }: { children: React.ReactNode } & LangParams) {
  const lang = await langOf(params);
  const url = pageUrl(lang, path);
  const schema = [
    { "@type": "WebPage", "@id": `${url}#page`, url, name: name[lang], inLanguage: lang, isPartOf: { "@id": WEBSITE_ID }, mainEntity: { "@id": `${url}#service` } },
    { "@type": "Service", "@id": `${url}#service`, name: name[lang], description: copy.description[lang], url, provider: { "@id": BUSINESS_ID },
      areaServed: [{ "@type": "Country", name: "Uruguay" }, { "@type": "Place", name: lang === "es" ? "Internacional" : "International" }] },
  ];
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
    {children}
  </>;
}
