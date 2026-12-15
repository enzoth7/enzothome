import { SITE_URL } from "@/src/constants/seo";
import { BUSINESS_ID, WEBSITE_ID, jsonLd, pageMetadata } from "@/src/lib/seo";

const path = "/services/datos-y-tableros-de-gestion";
const url = SITE_URL + path;

export const metadata = pageMetadata({
  path,
  title: "Datos y tableros de gestión para empresas | Enzo Thome",
  description: "Centralizá planillas y fuentes dispersas en tableros de gestión claros para seguir indicadores y decidir a tiempo.",
  shareDescription: "Una vista clara de los datos que la empresa necesita para operar y decidir.",
});

const schema = [
  { "@type": "WebPage", "@id": `${url}#page`, url, name: "Datos y tableros de gestión", inLanguage: "es", isPartOf: { "@id": WEBSITE_ID }, mainEntity: { "@id": `${url}#service` } },
  { "@type": "Service", "@id": `${url}#service`, name: "Datos y tableros de gestión", description: "Centralizá planillas y fuentes dispersas en tableros de gestión claros para seguir indicadores y decidir a tiempo.", url, provider: { "@id": BUSINESS_ID },
    areaServed: [{ "@type": "Country", name: "Uruguay" }, { "@type": "Place", name: "Internacional" }] },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
    {children}
  </>;
}
