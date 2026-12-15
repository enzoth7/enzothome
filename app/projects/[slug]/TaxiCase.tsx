"use client";

import Image from "next/image";
import Link from "next/link";
import PortfolioLayout from "@/src/components/PortfolioLayout";
import CaseBrand from "./CaseBrand";
import { useLanguage } from "@/src/context/LanguageContext";
import type { CaseStudy } from "@/src/data/case-studies";
import CaseNext from "./CaseNext";
import "./pearl.css";
import "./taxi.css";

/* Caso Taxi Control, pasado de Figma: "Caso, Taxi Control — Desktop 1440" y "Mobile 390".
   Tiene la misma portada y el mismo bloque de dos capturas que el caso Pearl (pearl.css). */

const copy = {
  es: {
    allCases: "Todos los casos",
    enlarge: "Ampliar imagen",
    workText: "Un cierre cuenta qué pasó con un taxi ese día. Al reunir los cierres, el responsable de la flota puede comparar períodos y volver al turno que necesita revisar.",
    sheet: "El cierre en planilla",
    board: "La recaudación del período",
  },
  en: {
    allCases: "All cases",
    enlarge: "Enlarge image",
    workText: "A shift record tells what happened with one taxi that day. With all the records together, the fleet manager can compare periods and go back to the shift that needs a closer look.",
    sheet: "The shift record in a spreadsheet",
    board: "Takings for the period",
  },
} as const;

export default function TaxiCase({ study, next }: { study: CaseStudy; next: Pick<CaseStudy, "title" | "slug" | "client"> }) {
  const { language } = useLanguage();
  const c = copy[language];
  const { cover: board, supporting: sheet } = study;

  return (
    <PortfolioLayout className="case-taxi">
      <section className="wrap pc-hero">
        <Link href="/projects" className="pc-back">{c.allCases}</Link>
        <CaseBrand slug={study.slug} client={study.client} />
        <h1>{study.title[language]}</h1>
        <div className="pc-lead">{study.intro[language]}</div>
        {board && (
          <div className="pc-frame">
            <a className="pc-capture" href={board.src} aria-label={`${c.enlarge}: ${board.alt[language]}`}>
              <Image src={board.src} width={board.width} height={board.height} alt={board.alt[language]} sizes="(max-width: 800px) 110vw, 1208px" priority />
            </a>
          </div>
        )}
      </section>

      <section className="wrap pc-work">
        <h2>{study.chapter[language]}</h2>
        <div className="pc-work-text">{c.workText}</div>
        <div className="pc-work-shots">
          {sheet && (
            <figure className="pc-sheet">
              <figcaption>{c.sheet}</figcaption>
              <a href={sheet.src} aria-label={`${c.enlarge}: ${sheet.alt[language]}`}>
                <Image src={sheet.src} width={sheet.width} height={sheet.height} alt={sheet.alt[language]} sizes="(max-width: 800px) 110vw, 634px" />
              </a>
            </figure>
          )}
          {board && (
            <figure className="pc-board">
              <figcaption>{c.board}</figcaption>
              <a href={board.src} aria-label={`${c.enlarge}: ${board.alt[language]}`}>
                <Image src={board.src} width={board.width} height={board.height} alt={board.alt[language]} sizes="(max-width: 800px) 110vw, 634px" />
              </a>
            </figure>
          )}
        </div>
      </section>

      <CaseNext next={next} language={language} />
    </PortfolioLayout>
  );
}
