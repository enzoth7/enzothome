import { SITE_URL } from "@/src/constants/seo";
import { BUSINESS_ID, PERSON_ID, WEBSITE_ID, jsonLd, pageMetadata } from "@/src/lib/seo";
import HomePage from "@/src/components/home/HomePage";

export const metadata = pageMetadata({
  path: "",
  title: "Enzo Thome | Sistemas internos, datos y desarrollo web",
  description: "Soy Enzo Thome y ayudo a que tu negocio funcione sin que todo dependa de vos: sistemas internos, tableros y webs a medida. Desde Uruguay, con casos reales.",
  shareTitle: "Hola, soy Enzo",
  shareDescription: "Ayudo a que tu negocio funcione sin que todo dependa de vos.",
});

const schema = [
  { "@type": "WebPage", "@id": `${SITE_URL}/#webpage`, url: SITE_URL, name: "Enzo Thome | Sistemas internos, datos y desarrollo web", inLanguage: "es",
    isPartOf: { "@id": WEBSITE_ID }, about: { "@id": PERSON_ID }, mainEntity: { "@id": BUSINESS_ID } },
];

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
    <HomePage />
  </>;
}
