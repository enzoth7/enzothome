import { SITE_URL } from "@/src/constants/seo";
import { caseStudies } from "@/src/data/case-studies";
import { blogPosts } from "@/src/data/blog";
import { pageUrl } from "@/src/lib/seo";

const content = `# Enzo Thome

> Ayudo a que tu negocio funcione sin que todo dependa de vos: sistemas internos, tableros de gestión y sitios web a medida para empresas.

Enzo Thome trabaja desde Montevideo, Uruguay, con empresas locales e internacionales. Diseña herramientas alrededor de la operación de cada empresa: sistemas internos, tableros de gestión, dashboards, portales y sitios web conectados.

## Páginas principales

- [Inicio](${SITE_URL}): presentación general, servicios, proyectos y contacto.
- [Servicios](${pageUrl("es", "/services")}): resumen de las áreas de trabajo.
- [Casos](${pageUrl("es", "/projects")}): casos reales, con el problema, lo que se construyó y cómo quedó funcionando.
- [Sobre Enzo](${pageUrl("es", "/about-me")}): perfil profesional y forma de trabajo.
- [Blog](${pageUrl("es", "/blog")}): respuestas a preguntas de dueños de negocios en Uruguay.

## Servicios

- [Sistemas internos y control operativo](${pageUrl("es", "/services/sistemas-internos")})
- [Datos y tableros de gestión](${pageUrl("es", "/services/datos-y-tableros-de-gestion")})
- [Sitios web y portales conectados](${pageUrl("es", "/services/sitios-web-para-empresas")})

## Casos

${caseStudies.map(study => `- [${study.title.es}](${pageUrl("es", `/projects/${study.slug}`)}): ${study.description.es}`).join("\n")}

## Blog

${blogPosts.map(post => `- [${post.es.title}](${pageUrl("es", `/blog/${post.id}`)}): ${post.es.summary}`).join("\n")}

## English

- [English version](${pageUrl("en", "/")}): the same site in English, under /en.

## Contacto

- Email: enzothome1@gmail.com
- Sitio canónico: ${SITE_URL}
- Ubicación: Montevideo, Uruguay
`;

export function GET() {
  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
