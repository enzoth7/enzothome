import { PERSON_ID, WEBSITE_ID, both, jsonLd, langOf, pageMetadata, pageUrl, type LangParams } from "@/src/lib/seo";

export async function generateMetadata({ params }: LangParams) {
  return pageMetadata({
    lang: await langOf(params),
    path: "/about-me",
    title: both("Sobre Enzo Thome: datos, sistemas y desarrollo web | Enzo Thome", "About Enzo Thome: data, systems and web development | Enzo Thome"),
    description: both(
      "Soy Enzo Thome, analista de datos y desarrollador de sistemas internos para empresas. Basado en Uruguay, trabajo con empresas locales y de otros países.",
      "I’m Enzo Thome, a data analyst and developer of internal systems for businesses. Based in Uruguay, I work with local companies and companies abroad."),
    shareTitle: both("Sobre mí | Enzo Thome", "About me | Enzo Thome"),
    shareDescription: both(
      "Lo importante para mí es que el proyecto produzca un resultado real en tu negocio.",
      "What matters to me is that the project has a real result in your business."),
    type: "profile",
  });
}

/* Página de perfil: la persona es la entidad principal. */
export default async function AboutMeLayout({ children, params }: { children: React.ReactNode } & LangParams) {
  const lang = await langOf(params);
  const url = pageUrl(lang, "/about-me");
  const schema = [
    { "@type": "ProfilePage", "@id": `${url}#page`, url, name: lang === "es" ? "Sobre Enzo Thome" : "About Enzo Thome", inLanguage: lang, isPartOf: { "@id": WEBSITE_ID }, mainEntity: { "@id": PERSON_ID } },
  ];
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
    {children}
  </>;
}
