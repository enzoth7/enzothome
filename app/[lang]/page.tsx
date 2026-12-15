import { BUSINESS_ID, PERSON_ID, WEBSITE_ID, both, jsonLd, langOf, pageMetadata, pageUrl, type LangParams } from "@/src/lib/seo";
import HomePage from "@/src/components/home/HomePage";

const copy = {
  title: both("Enzo Thome | Sistemas internos, datos y desarrollo web", "Enzo Thome | Internal systems, data and web development"),
  description: both(
    "Soy Enzo Thome y ayudo a que tu negocio funcione sin que todo dependa de vos: sistemas internos, tableros y webs a medida. Desde Uruguay, con casos reales.",
    "I’m Enzo Thome and I help your business run without everything depending on you: custom internal systems, dashboards and websites. Based in Uruguay, with real cases."),
  shareTitle: both("Hola, soy Enzo", "Hi, I’m Enzo"),
  shareDescription: both("Ayudo a que tu negocio funcione sin que todo dependa de vos.", "I help your business run without everything depending on you."),
};

export async function generateMetadata({ params }: LangParams) {
  return pageMetadata({ lang: await langOf(params), path: "/", ...copy });
}

export default async function Home({ params }: LangParams) {
  const lang = await langOf(params);
  const url = pageUrl(lang, "/");
  const schema = [
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: copy.title[lang], inLanguage: lang,
      isPartOf: { "@id": WEBSITE_ID }, about: { "@id": PERSON_ID }, mainEntity: { "@id": BUSINESS_ID } },
  ];
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
    <HomePage />
  </>;
}
