import { BUSINESS_ID, WEBSITE_ID, both, jsonLd, langOf, pageMetadata, pageUrl, type LangParams } from "@/src/lib/seo";

const path = "/services/sistemas-internos";
const copy = {
  title: both("Sistemas internos y paneles de gestión a medida | Enzo Thome", "Custom internal systems and management dashboards | Enzo Thome"),
  description: both(
    "Sistemas internos, paneles y portales a medida para centralizar datos, seguir operaciones y dar a cada empresa una fuente de información clara.",
    "Custom internal systems, dashboards and portals to bring data together, follow operations and give every company one clear source of information."),
  shareDescription: both("Centralizá datos y operaciones en una herramienta clara para toda la empresa.", "Bring data and operations together in one clear tool for the whole company."),
};
const name = both("Sistemas internos y control operativo", "Internal systems and operational control");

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
