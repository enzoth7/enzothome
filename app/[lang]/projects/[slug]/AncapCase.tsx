"use client";

import Image from "next/image";
import Link from "@/src/components/LocalLink";
import PortfolioLayout from "@/src/components/PortfolioLayout";
import CaseBrand from "./CaseBrand";
import { useLanguage } from "@/src/context/LanguageContext";
import { trackEvent } from "@/src/lib/analytics";
import type { CaseStudy } from "@/src/data/case-studies";
import { useViewportVideo } from "./useViewportVideo";
import "./pearl.css";
import "./ancap.css";

/* Caso ANCAP, pasado de Figma: "Caso, ANCAP — Desktop 1440" y "Mobile 390".
   Usa la portada y las secciones del caso Pearl (pearl.css); ancap.css suma las tablets, la lista de SharePoint y el cierre del caso MateArte.
   Las capturas salen de la app de control de acceso y de SharePoint, con datos de prueba. */

const WAVES = { web: "/VideoBackground.web.v1.mp4", mobile: "/VideoBackground.mobile.v1.mp4" };
const SHOT = "/projects/casos/";
const LOGOS: Partial<Record<string, string>> = {
  matearte: "/home/logo-matearte.webp",
  "crm-agentes-leads": "/home/logo-matearte.webp",
  "pearl-connexions": "/home/logo-pearl.webp",
  "taxi-control": "/home/logo-taxi.webp",
  aserradero: "/home/logo-aserradero.webp",
};

const copy = {
  es: {
    allCases: "Todos los casos",
    enlarge: "Ampliar imagen",
    linkTitle: "¿Quién está vinculado a esta contratista?",
    linkText: "El punto de partida es el nombre de la empresa. Desde su ficha se consultan los contratos, las personas y los vehículos para resolver la consulta en el momento.",
    linkCaption: "Búsqueda y lista de empresas",
    gateTitle: "¿Quién está adentro ahora?",
    gateText: "En la portería, el guardia trabaja desde una tablet: busca la cédula, registra el ingreso o la salida y ve quién sigue dentro de la planta y desde hace cuánto. Así queda trazado todo lo que entra y sale.",
    gateCaption: "Portería, desde la tablet",
    gateEntry: "Registro de ingreso en la tablet de portería: tipo de ingreso, cédula, empresa, vehículo, persona y trabajo",
    gateInside: "Personas dentro de la planta en la tablet: cuántas personas, vehículos y visitas hay, y desde cuándo está cada una",
    logTitle: "Cada movimiento queda registrado",
    logText: "Cada ingreso y salida se guarda en listas de SharePoint: quién entró, con qué vehículo, para qué trabajo, por qué portería y a qué hora salió.",
    logCaption: "Movimientos de acceso en SharePoint",
    logAlt: "Lista de movimientos de acceso en SharePoint con persona, vehículo, trabajo, portería y horas de ingreso y salida",
    moreCases: "Más casos",
    next: (slug: string, client: string) => `Seguí con ${slug === "crm-agentes-leads" ? "el asistente de WhatsApp" : client}`,
    close: "¿A tu negocio le pasa algo parecido?",
    closeCta: "Trabajemos juntos",
  },
  en: {
    allCases: "All cases",
    enlarge: "Enlarge image",
    linkTitle: "Who is linked to this contractor?",
    linkText: "It starts with the company name. Its record brings together the contracts, people and vehicles, so the team can answer the question on the spot.",
    linkCaption: "Contractor search and list",
    gateTitle: "Who is inside right now?",
    gateText: "At the gate, the guard works from a tablet: looks up the ID number, records the entry or exit and sees who is still inside the plant and for how long. Everything that comes in and goes out is traced.",
    gateCaption: "The gate, from the tablet",
    gateEntry: "Entry registration on the gate tablet: entry type, ID number, company, vehicle, person and job",
    gateInside: "People inside the plant on the tablet: how many people, vehicles and visitors there are, and since when each one has been inside",
    logTitle: "Every movement is recorded",
    logText: "Each entry and exit is saved in SharePoint lists: who came in, in which vehicle, for which job, through which gate and when they left.",
    logCaption: "Access log in SharePoint",
    logAlt: "SharePoint list of access movements with person, vehicle, job, gate and entry and exit times",
    moreCases: "More cases",
    next: (slug: string, client: string) => `Continue with ${slug === "crm-agentes-leads" ? "the WhatsApp assistant" : client}`,
    close: "Is something similar happening in your business?",
    closeCta: "Let’s work together",
  },
} as const;

export default function AncapCase({ study, next }: { study: CaseStudy; next: Pick<CaseStudy, "title" | "slug" | "client"> }) {
  const { language } = useLanguage();
  const c = copy[language];
  const waves = useViewportVideo(WAVES);
  const cover = study.cover;
  const tablets = [
    { src: `${SHOT}ancap-porteria-registro.webp`, alt: c.gateEntry },
    { src: `${SHOT}ancap-porteria-dentro.webp`, alt: c.gateInside },
  ];
  const log = `${SHOT}ancap-sharepoint.webp`;
  const nextLogo = LOGOS[next.slug];

  return (
    <PortfolioLayout className="case-ancap">
      <section className="wrap pc-hero">
        <Link href="/projects" className="pc-back">{c.allCases}</Link>
        <CaseBrand slug={study.slug} client={study.client} />
        <h1>{study.title[language]}</h1>
        <div className="pc-lead">{study.intro[language]}</div>
        {cover && (
          <div className="pc-frame">
            <a className="pc-capture an-cover" href={cover.src} aria-label={`${c.enlarge}: ${cover.alt[language]}`}>
              <Image src={cover.src} width={cover.width} height={cover.height} alt={cover.alt[language]} sizes="(max-width: 800px) 150vw, 1208px" priority />
            </a>
          </div>
        )}
      </section>

      <section className="wrap pc-work">
        <h2>{c.linkTitle}</h2>
        <div className="pc-work-text">{c.linkText}</div>
        {cover && (
          <figure className="an-shot an-companies">
            <figcaption>{c.linkCaption}</figcaption>
            <a href={cover.src} aria-label={`${c.enlarge}: ${cover.alt[language]}`}>
              <Image src={cover.src} width={cover.width} height={cover.height} alt={cover.alt[language]} sizes="(max-width: 800px) 140vw, 1296px" />
            </a>
          </figure>
        )}
      </section>

      <section className="wrap an-sec">
        <h2>{c.gateTitle}</h2>
        <div className="pc-work-text">{c.gateText}</div>
        <figure className="an-gate">
          <figcaption>{c.gateCaption}</figcaption>
          <div className="an-tablets">
            {tablets.map(tablet => (
              <a key={tablet.src} className="an-tablet" href={tablet.src} aria-label={`${c.enlarge}: ${tablet.alt}`}>
                <Image src={tablet.src} width={1228} height={921} alt={tablet.alt} sizes="(max-width: 800px) 86vw, 560px" />
              </a>
            ))}
          </div>
        </figure>
      </section>

      <section className="wrap an-sec">
        <h2>{c.logTitle}</h2>
        <div className="pc-work-text">{c.logText}</div>
        <figure className="an-shot an-log">
          <figcaption>{c.logCaption}</figcaption>
          <a href={log} aria-label={`${c.enlarge}: ${c.logAlt}`}>
            <Image src={log} width={2369} height={1166} alt={c.logAlt} sizes="(max-width: 800px) 125vw, 1296px" />
          </a>
        </figure>
      </section>

      {/* Mismo cierre que el caso MateArte: el siguiente caso con su logo y, debajo, la pregunta con el botón. */}
      <nav aria-label={c.moreCases}>
        <Link href={`/projects/${next.slug}`} className="an-next">
          <video ref={waves} muted loop playsInline preload="none" aria-hidden="true" />
          <div className="wrap">
            {nextLogo && <Image src={nextLogo} width={80} height={80} alt="" />}
            <strong>{c.next(next.slug, next.client)}</strong>
          </div>
        </Link>
      </nav>

      <section className="wrap an-close">
        <h2>{c.close}</h2>
        <Link className="home-button dark" href="/#contacto" onClick={() => trackEvent("contact_cta_click", { location: "case_close" })}>
          {c.closeCta}
        </Link>
      </section>
    </PortfolioLayout>
  );
}
