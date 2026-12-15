import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "@/src/components/LocalLink";
import PortfolioLayout from "@/src/components/PortfolioLayout";
import { caseStudies } from "@/src/data/case-studies";
import { anchor, blogPost } from "@/src/data/blog";
import { BUSINESS_ID, PERSON_ID, WEBSITE_ID, jsonLd, languageAlternates, pageUrl } from "@/src/lib/seo";
import { SITE_URL } from "@/src/constants/seo";
import "../blog.css";

type Props = { params: Promise<{ lang: string; slug: string }> };

const text = {
  es: { home: "Inicio", written: "Escrito por", on: "el", steps: "Qué hacer esta semana", close: "¿Te pasa algo parecido en tu negocio?", cta: "Hablemos", locale: "es-UY", back: "Volver al blog" },
  en: { home: "Home", written: "Written by", on: "on", steps: "What to do this week", close: "Does something similar happen in your business?", cta: "Let’s talk", locale: "en-GB", back: "Back to the blog" },
} as const;

async function load({ params }: Props) {
  const { lang: routeLang, slug } = await params;
  const post = blogPost(slug);
  if (!post) notFound();
  const lang = routeLang === "en" ? "en" as const : "es" as const;
  const path = `/blog/${post.id}`;
  return { post, lang, path, url: pageUrl(lang, path), copy: post[lang] };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { post, lang, path, url, copy } = await load(props);
  const title = `${copy.seoTitle} | Enzo Thome`;
  const images = [{ url: `/og/blog-${post.id}${lang === "en" ? "-en" : ""}.jpg`, width: 1200, height: 630, alt: copy.title }];
  return {
    title: { absolute: title }, description: copy.description, alternates: languageAlternates(lang, path),
    openGraph: { type: "article", title, description: copy.description, url, images, siteName: "Enzo Thome", locale: lang === "es" ? "es_UY" : "en_US",
      publishedTime: post.published, modifiedTime: post.updated, authors: [pageUrl(lang, "/about-me")] },
    twitter: { card: "summary_large_image", title, description: copy.description, images },
  };
}

export default async function BlogPostPage(props: Props) {
  const { post, lang, url, copy } = await load(props);
  const t = text[lang];
  const study = caseStudies.find(item => item.slug === post.caseSlug);
  const date = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString(t.locale, { day: "numeric", month: "long", year: "numeric" });
  const crumbs = [
    { name: t.home, item: pageUrl(lang, "/") },
    { name: "Blog", item: pageUrl(lang, "/blog") },
    { name: copy.title, item: url },
  ];
  const schema = [
    { "@type": "WebPage", "@id": `${url}#page`, url, name: copy.seoTitle, inLanguage: lang, isPartOf: { "@id": WEBSITE_ID },
      breadcrumb: { "@id": `${url}#breadcrumbs` }, mainEntity: { "@id": `${url}#post` } },
    { "@type": "BlogPosting", "@id": `${url}#post`, headline: copy.title, alternativeHeadline: copy.seoTitle, description: copy.description,
      abstract: copy.summary, articleSection: copy.category, inLanguage: lang, url, mainEntityOfPage: { "@id": `${url}#page` },
      image: [SITE_URL + post.cover.src, `${SITE_URL}/og/blog-${post.id}${lang === "en" ? "-en" : ""}.jpg`],
      datePublished: post.published, dateModified: post.updated,
      author: { "@id": PERSON_ID }, publisher: { "@id": BUSINESS_ID }, isPartOf: { "@id": `${pageUrl(lang, "/blog")}#page` } },
    { "@type": "CollectionPage", "@id": `${pageUrl(lang, "/blog")}#page`, url: pageUrl(lang, "/blog"), name: "Blog" },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumbs`, itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem", position: index + 1, name: crumb.name, item: crumb.item })) },
  ];

  return (
    <PortfolioLayout footerBack={{ href: "/blog", label: t.back }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <article className="blog wrap">
        <header className="post-head">
          <h1>{copy.title}</h1>
          <p className="post-lead">{copy.summary}</p>
          <div className="post-byline">
            <Image src="/about/enzo-retrato-nitido.webp" width={44} height={44} alt="" />
            <p>{t.written} <Link href="/about-me" rel="author">Enzo Thome</Link> {t.on} <time dateTime={post.updated}>{date(post.updated)}</time></p>
          </div>
        </header>

        <figure className="post-cover">
          <div className={`blog-shot${post.cover.crop ? " crop" : ""}`} style={post.cover.crop ? undefined : { aspectRatio: `${post.cover.width} / ${post.cover.height}` }}>
            <Image src={post.cover.src} alt={copy.coverAlt} fill unoptimized priority />
          </div>
          {study && <figcaption><Link href={`/projects/${study.slug}`}>{copy.caseLink}</Link></figcaption>}
        </figure>

        <div className="post-text">
          {copy.sections.map(section => (
            <section key={section.title} id={anchor(section.title)}>
              <h2>{section.title}</h2>
              {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              {section.list && <ul>{section.list.map(item => <li key={item}>{item}</li>)}</ul>}
            </section>
          ))}

          <section id={anchor(copy.caseTitle)}>
            <h2>{copy.caseTitle}</h2>
            <p>{copy.caseText}</p>
            <div className="post-links">
              {study && <Link href={`/projects/${study.slug}`}>{copy.caseLink}</Link>}
              <Link href={post.service}>{copy.serviceLink}</Link>
            </div>
          </section>

          <section id={anchor(t.steps)}>
            <h2>{t.steps}</h2>
            <ul>{copy.steps.map(step => <li key={step}>{step}</li>)}</ul>
          </section>
        </div>
      </article>

      <section className="wrap blog-close">
        <h2>{t.close}</h2>
        <Link className="home-button dark" href="/#contacto">{t.cta}</Link>
      </section>
    </PortfolioLayout>
  );
}
