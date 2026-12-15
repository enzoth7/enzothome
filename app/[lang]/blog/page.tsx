import Image from "next/image";
import Link from "@/src/components/LocalLink";
import PortfolioLayout from "@/src/components/PortfolioLayout";
import { blogPosts } from "@/src/data/blog";
import { WEBSITE_ID, PERSON_ID, both, jsonLd, langOf, pageMetadata, pageUrl, type LangParams } from "@/src/lib/seo";
import "./blog.css";

/* Listado del blog: cada pregunta con su captura. Reglas de diseño en AGENTS.md
   (sin eyebrows, numeración, puntos medios, pills ni cajas de más). */

const copy = {
  title: both("Blog: preguntas de dueños de negocios en Uruguay | Enzo Thome", "Blog: questions small business owners ask me | Enzo Thome"),
  description: both(
    "Respuestas cortas a lo que me preguntan dueños de micro, pequeñas y medianas empresas de Uruguay: IA, planillas, página web y cómo dejar de depender de vos. Con casos reales.",
    "Short answers to what small and medium business owners ask me: AI, spreadsheets, websites and how to stop everything depending on you. With real cases."),
};

const text = {
  es: { h1: "Lo que me preguntan los dueños", intro: "Respuestas cortas a las preguntas que me hacen dueños de micro, pequeñas y medianas empresas de Uruguay. Cada una con un caso real.", home: "Inicio" },
  en: { h1: "What business owners ask me", intro: "Short answers to the questions small and medium business owners ask me. Each one with a real case.", home: "Home" },
} as const;

export async function generateMetadata({ params }: LangParams) {
  return pageMetadata({ lang: await langOf(params), path: "/blog", ...copy });
}

export default async function BlogPage({ params }: LangParams) {
  const lang = await langOf(params);
  const t = text[lang];
  const url = pageUrl(lang, "/blog");
  const schema = [
    { "@type": "CollectionPage", "@id": `${url}#page`, url, name: copy.title[lang], description: copy.description[lang], inLanguage: lang,
      isPartOf: { "@id": WEBSITE_ID }, author: { "@id": PERSON_ID }, mainEntity: { "@id": `${url}#posts` }, breadcrumb: { "@id": `${url}#breadcrumbs` } },
    { "@type": "ItemList", "@id": `${url}#posts`, itemListElement: blogPosts.map((post, index) => ({
      "@type": "ListItem", position: index + 1, url: pageUrl(lang, `/blog/${post.id}`), name: post[lang].title })) },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumbs`, itemListElement: [
      { "@type": "ListItem", position: 1, name: t.home, item: pageUrl(lang, "/") },
      { "@type": "ListItem", position: 2, name: "Blog", item: url },
    ] },
  ];

  return (
    <PortfolioLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <div className="blog wrap">
        <header className="blog-hero">
          <h1>{t.h1}</h1>
          <p>{t.intro}</p>
        </header>
        <ul className="blog-list">
          {blogPosts.map((post, index) => (
            <li key={post.id}>
              <Link href={`/blog/${post.id}`} className="blog-card">
                <div className={`blog-shot${post.cover.crop ? " crop" : ""}`} style={post.cover.crop ? undefined : { aspectRatio: `${post.cover.width} / ${post.cover.height}` }}>
                  <Image src={post.cover.src} alt={post[lang].coverAlt} fill unoptimized priority={index === 0} />
                </div>
                <h2>{post[lang].title}</h2>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </PortfolioLayout>
  );
}
