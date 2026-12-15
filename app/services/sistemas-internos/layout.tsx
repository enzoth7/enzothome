import { SITE_URL } from "@/src/constants/seo";
import { BUSINESS_ID, WEBSITE_ID, jsonLd, pageMetadata } from "@/src/lib/seo";

const path = "/services/sistemas-internos";
const url = SITE_URL + path;

export const metadata = pageMetadata({
  path,
  title: "Sistemas internos y paneles de gestión a medida | Enzo Thome",
  description: "Sistemas internos, paneles y portales a medida para centralizar datos, seguir operaciones y dar a cada empresa una fuente de información clara.",
  shareDescription: "Centralizá datos y operaciones en una herramienta clara para toda la empresa.",
});

const schema = [
  { "@type": "WebPage", "@id": `${url}#page`, url, name: "Sistemas internos y control operativo", inLanguage: "es", isPartOf: { "@id": WEBSITE_ID }, mainEntity: { "@id": `${url}#service` } },
  { "@type": "Service", "@id": `${url}#service`, name: "Sistemas internos y control operativo", description: "Sistemas internos, paneles y portales a medida para centralizar datos, seguir operaciones y dar a cada empresa una fuente de información clara.", url, provider: { "@id": BUSINESS_ID },
    areaServed: [{ "@type": "Country", name: "Uruguay" }, { "@type": "Place", name: "Internacional" }] },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
    {children}
  </>;
}
