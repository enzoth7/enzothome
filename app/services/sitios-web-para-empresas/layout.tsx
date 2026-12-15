import { SITE_URL } from "@/src/constants/seo";
import { BUSINESS_ID, WEBSITE_ID, jsonLd, pageMetadata } from "@/src/lib/seo";

const path = "/services/sitios-web-para-empresas";
const url = SITE_URL + path;

export const metadata = pageMetadata({
  path,
  title: "Desarrollo web para empresas: sitios, portales y tiendas | Enzo Thome",
  description: "Sitios web, portales y tiendas conectados con formularios, pagos y datos para acompañar la operación real de cada empresa.",
  shareDescription: "Sitios, portales y tiendas que forman parte de la operación de la empresa.",
});

const schema = [
  { "@type": "WebPage", "@id": `${url}#page`, url, name: "Sitios web y portales conectados", inLanguage: "es", isPartOf: { "@id": WEBSITE_ID }, mainEntity: { "@id": `${url}#service` } },
  { "@type": "Service", "@id": `${url}#service`, name: "Sitios web y portales conectados", description: "Sitios web, portales y tiendas conectados con formularios, pagos y datos para acompañar la operación real de cada empresa.", url, provider: { "@id": BUSINESS_ID },
    areaServed: [{ "@type": "Country", name: "Uruguay" }, { "@type": "Place", name: "Internacional" }] },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
    {children}
  </>;
}
