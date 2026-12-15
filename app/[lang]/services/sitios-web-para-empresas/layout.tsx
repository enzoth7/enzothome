import { BUSINESS_ID, WEBSITE_ID, both, jsonLd, langOf, pageMetadata, pageUrl, type LangParams } from "@/src/lib/seo";

const path = "/services/sitios-web-para-empresas";
const copy = {
  title: both("Desarrollo web para empresas: sitios, portales y tiendas | Enzo Thome", "Web development for businesses: websites, portals and shops | Enzo Thome"),
  description: both(
    "Sitios web, portales y tiendas conectados con formularios, pagos y datos para acompañar la operación real de cada empresa.",
    "Websites, portals and shops connected to forms, payments and data to support how each company really works."),
  shareDescription: both("Sitios, portales y tiendas que forman parte de la operación de la empresa.", "Websites, portals and shops that are part of how the company runs."),
};
const name = both("Sitios web y portales conectados", "Connected websites and portals");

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
