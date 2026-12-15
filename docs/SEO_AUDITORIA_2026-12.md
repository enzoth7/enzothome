# Auditoría SEO, AEO y GEO de enzothome.com — 14/12/2026

Control punto por punto con la lista web-seo-checklist, contra el sitio publicado (www.enzothome.com) y el código.
Estados: hecho · fallido · N/A · pendiente · diferido. "Corregido" = estaba mal en el sitio publicado y quedó arreglado en el código (falta publicar).

## 1. Metadata base
- seo.meta.metadata-base: hecho · corregido: plantilla de título pasa a "%s | Enzo Thome" y la descripción usa la frase nueva del inicio.
- seo.meta.favicon-coherence: hecho · corregido: faltaban favicon.ico (404) y manifest (404). Agregados, con 192 y 512 del isotipo <ET>.
- seo.meta.canonical-all-pages: hecho · corregido: la canonical estaba en el layout raíz y /portal, /ops y /oauth/consent heredaban la de la home. Ahora va en cada página (helper pageMetadata).
- seo.meta.hreflang-real-locales: hecho · corregido: español sin prefijo (/casos, /servicios, /sobre-mi) e inglés bajo /en (/en/projects, /en/services, /en/about). Cada página declara su canonical, hreflang es y en, y x-default al español, en el HTML y en el sitemap. El botón de idioma lleva a la misma página en el otro idioma.
- seo.meta.robots-googlebot: hecho (max-snippet -1, max-image-preview large).
- seo.meta.geotargeting-signals: pendiente · dueño: Enzo (perfil de Google Business; ver pedidos).
- seo.meta.noindex-out-sitemap: hecho (/portal, /ops y /oauth/consent son noindex y no están en el sitemap).
- seo.meta.gsc-verification: pendiente · dueño: Enzo. No hay meta ni archivo; puede estar verificado por DNS. Confirmar en Search Console.

## 2. Arquitectura e indexación
- seo.arch.template-inventory: hecho. Plantillas: inicio, hub de servicios, 3 servicios, hub de casos, 6 casos, sobre mí; utilitarias noindex (portal, ops, oauth).
- seo.arch.navigable-hierarchy: hecho (menú y pie con enlaces reales).
- seo.arch.programmatic-landing-index-gate: N/A (no hay páginas programáticas).
- seo.arch.intent-template-onpage: hecho · corregido: títulos de servicios, casos y sobre mí reescritos con la marca al final.
- seo.onpage.titulos-con-busquedas: pendiente · dueño: Enzo + Search Console. Revisar H2 por página con las búsquedas reales antes de tocar textos visibles.
- seo.arch.contextual-bidirectional-interlinks: hecho (inicio ↔ casos ↔ servicios).
- seo.arch.stable-readable-urls: hecho · las direcciones cambiaron una sola vez para separar idiomas, con 308 directo y enlaces, canonical, hreflang y sitemap actualizados.
- seo.arch.redirect-map: hecho · corregido: 308 en un solo salto de las direcciones viejas a las nuevas (/projects→/casos, /services→/servicios, /about-me→/sobre-mi, y las anteriores /project, /about-us, /sistemas-internos, /sitios-web-para-empresas, /casos/operacion-centralizada). Las formas internas (/es/..., /en/about-me) redirigen a la pública.
- seo.arch.facets-search-zero-results: N/A (no hay filtros ni buscador).
- seo.arch.canonical-vs-redirect: hecho.
- seo.arch.sitemap-source-of-truth: hecho · corregido: lastmod con la fecha real del último cambio por página (se omite donde no hay fecha confirmada); imagen de la home ya no es el logo.
- seo.arch.support-content-crawlability: N/A.

## 3. Imagen para compartir
- seo.og.dedicated-1200x630: hecho · corregido: antes era el logo cuadrado (LogoET.png). Ahora public/og/inicio.jpg y una por caso (public/og/caso-*.jpg), 1200×630.
- seo.og.brand-composition: hecho (foto real de Enzo en el escenario, frase del inicio, logo <ET>, dominio; Plex desde los TTF del repo).
- seo.og.large-text: hecho (título 66 px, secundarios 34 y 26 px).
- seo.og.metadata-wiring: hecho (layout raíz y cada página con metadata propia).
- seo.og.measured-dimensions: hecho (1200×630 medidos del archivo).
- seo.og.verify-against-file: diferido · dueño: publicación.
- seo.og.no-empty-images: hecho (pageMetadata siempre incluye imagen).
- seo.og.no-portrait-no-logo: hecho · corregido.

## 4. Datos estructurados
- seo.schema.page-type: hecho · corregido: WebPage de la home salía en todas las páginas. Ahora: home WebPage; servicios WebPage + Service; casos CollectionPage + ItemList; cada caso WebPage + Article + BreadcrumbList; sobre mí ProfilePage.
- seo.schema.organization-specific-types: hecho parcial · corregido: ProfessionalService suma description, address, sameAs y logo cuadrado. Faltan teléfono, priceRange y fecha de inicio (pedidos).
- seo.schema.sameas-verification: hecho (Instagram, GitHub y Fiverr responden 200; LinkedIn bloquea bots con 999, el perfil existe).
- seo.schema.localbusiness-signals: pendiente · dueño: Enzo (horario, teléfono, Google Business).
- seo.schema.website-searchaction: hecho (sin SearchAction: no hay buscador).
- seo.schema.entity-ids: hecho.
- seo.schema.entity-stubs: hecho (verificado: ninguna referencia @id sin nodo en una página de cada tipo).
- seo.schema.person: hecho · corregido: worksFor Polarist, alumniOf UTU, foto del retrato en vez de una de 6000 px y 2,8 MB.
- seo.schema.breadcrumb-visible: hecho (casos: "Todos los casos" visible arriba y BreadcrumbList).
- seo.schema.faq-visible-only: N/A (no hay preguntas frecuentes).
- seo.schema.faq-answer-in-html: N/A.
- seo.schema.plain-text: hecho.
- seo.schema.template-matrix: hecho (ver 4. page-type).
- seo.schema.logo-square: hecho · corregido: icon-512.png.
- seo.schema.free-tool: N/A.
- seo.schema.clone-parity: N/A.
- seo.schema.data-integrity: hecho (Montevideo y los perfiles ya estaban; worksFor y alumniOf salen de Sobre mí).

## 5. Reseñas
- seo.reviews.no-fabrication: hecho (testimonios reales de los casos).
- seo.reviews.schema-authorized: N/A (no se marcan como Review).
- seo.reviews.aggregate-rating-self-serving: hecho (no hay aggregateRating).
- seo.reviews.gbp-review-link: pendiente · dueño: Enzo (no hay perfil de Google Business).

## 6. Verificación
- seo.qa.home-social-meta: hecho en local; diferido en el dominio · dueño: publicación.
- seo.qa.jsonld-parse: hecho (local, una página de cada tipo).
- seo.qa.jsonld-images-resolve: hecho (todas responden 200).
- seo.qa.og-http-size: hecho (JPEG de 55 a 85 KB).
- seo.qa.rich-results: diferido · dueño: publicación.
- seo.qa.sitemap-robots-200: hecho (todas 200, sin noindex, canonical a sí mismas).
- seo.qa.template-locale-matrix: hecho · 26 direcciones (13 por idioma) responden 200 con lang, título, canonical, hreflang, imagen para compartir y schema de su idioma; 46 enlaces internos sin roturas ni redirecciones; celular 375 sin scroll horizontal.
- seo.qa.visual-breakpoints: hecho para lo tocado hoy (inicio y casos de Pearl y Taxi Control).
- seo.qa.internal-links: hecho.

## 7. Después de publicar
- seo.postdeploy.social-rescrape: diferido · dueño: Enzo (necesita un token de app de Facebook; si no, pegar la URL en el depurador de Facebook y en LinkedIn Post Inspector).
- seo.postdeploy.sharing-debugger: diferido · dueño: publicación.

## 8. Blog
- seo.blog.exists: pendiente · dueño: Enzo (aprobar diseño en Figma y los borradores). Plan con 5 notas en docs/BLOG_PLAN.md.

## 9. Analítica
- seo.analytics.evidence-state: pendiente · dueño: Enzo. Configurado y etiqueta servida (G-FB5W87CZBB en el HTML del dominio); eventos sin verificar en DebugView.
- seo.analytics.public-domain: hecho.
- seo.analytics.lead-events: pendiente (hay eventos contact_cta_click y case_view; falta verlos llegar en DebugView).
- seo.analytics.resilient-cta: hecho ("Hablemos" es un enlace a #contacto).
- seo.analytics.crm-match: N/A (no hay CRM conectado al formulario).
- seo.analytics.consent-regions: pendiente · dueño: Enzo (no hay banner de cookies; aplica si apunta a clientes de la UE o el Reino Unido).
- seo.analytics.ai-channel: pendiente · dueño: Enzo (crear el grupo de canales de IA en GA4).
- seo.analytics.gtm-access: N/A (no usa Tag Manager).

## 10. Higiene técnica
- seo.tech.canonical-host: hecho (sin www → www con 308).
- seo.tech.https-redirect: hecho, con un salto de más: http://enzothome.com pasa por https://enzothome.com antes de www. Menor; se arregla en la configuración del dominio en Vercel.
- seo.tech.real-404: hecho (404 real).
- seo.tech.trailing-slash: hecho (/services/ → /services).
- seo.tech.safe-environments: hecho (las vistas previas de Vercel no son el dominio canónico).
- seo.tech.international-routing: hecho · corregido: la dirección decide el idioma; no hay cambio automático por país ni por navegador en el sitio público (el portal y operaciones mantienen su elección guardada).
- seo.tech.image-seo: hecho.
- seo.tech.llms-txt: hecho · corregido: suma los 6 casos desde los mismos datos que el sitemap.
- seo.cwv.assets: pendiente · los videos del inicio y de los casos no tienen caché larga (no tienen versión en el nombre). Sin datos de campo a mano.
- seo.security.headers: hecho · corregido: X-Content-Type-Options y Referrer-Policy.

## 11. GEO y AEO
- seo.aeo.ssr-content: hecho (la frase del inicio y los casos están en el HTML inicial).
- seo.aeo.initial-h1: hecho (un h1 por página).
- seo.aeo.robots-retrieval-training: hecho (buscadores de IA permitidos; entrenamiento también permitido, decisión de la marca).
- seo.aeo.performance: pendiente (ver CWV).
- seo.aeo.topic-clusters: pendiente · dueño: blog / Enzo.
- seo.aeo.intent-followups: pendiente · dueño: blog / Enzo.
- seo.aeo.information-gain: hecho (casos reales con datos propios).
- seo.aeo.extractable-blocks: pendiente.
- seo.aeo.summary-under-h1: hecho en casos; pendiente en servicios.
- seo.aeo.citable-data: hecho.
- seo.aeo.freshness: pendiente (los casos no muestran fecha).
- seo.offsite.presence-inventory: pendiente · dueño: Enzo.
- seo.offsite.entity-consistency: pendiente · dueño: Enzo (mismo nombre y descripción en Instagram, LinkedIn y Fiverr).
- seo.offsite.editorial-backlinks: pendiente · dueño: Enzo (clientes y Polarist pueden enlazar sus casos).
- seo.aeo.zero-click-mentions: pendiente · dueño: Enzo.

## Pedidos a Enzo
- Aprobar el diseño del blog en Figma y los borradores de docs/BLOG_PLAN.md.
- Perfil de Google Business (si lo querés) y su link de reseñas.
- Teléfono o WhatsApp público, rango de precios y año en que empezaste a trabajar por tu cuenta.
- Confirmar si Search Console está verificado y con qué cuenta.

RESULTADO: 60 hechos (16 corregidos hoy) · 0 fallidos · 20 pendientes · 4 diferidos · 10 N/A
