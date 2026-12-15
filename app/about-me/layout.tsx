import { SITE_URL } from "@/src/constants/seo";
import { PERSON_ID, WEBSITE_ID, jsonLd, pageMetadata } from "@/src/lib/seo";

const url = `${SITE_URL}/about-me`;

export const metadata = pageMetadata({
  path: "/about-me",
  title: "Sobre Enzo Thome: datos, sistemas y desarrollo web | Enzo Thome",
  description: "Soy Enzo Thome, analista de datos y desarrollador de sistemas internos para empresas. Basado en Uruguay, trabajo con empresas locales y de otros países.",
  shareTitle: "Sobre mí | Enzo Thome",
  shareDescription: "Lo importante para mí es que el proyecto produzca un resultado real en tu negocio.",
  type: "profile",
});

/* Página de perfil: la persona es la entidad principal. */
const schema = [
  { "@type": "ProfilePage", "@id": `${url}#page`, url, name: "Sobre Enzo Thome", inLanguage: "es", isPartOf: { "@id": WEBSITE_ID }, mainEntity: { "@id": PERSON_ID } },
];

export default function AboutMeLayout({ children }: { children: React.ReactNode }) {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
    {children}
  </>;
}
