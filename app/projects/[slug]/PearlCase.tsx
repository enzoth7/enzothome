"use client";
/* eslint-disable @next/next/no-img-element -- the hand-drawn marks and the quote icon are plain SVG files from Figma */

import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import PortfolioLayout from "@/src/components/PortfolioLayout";
import { useLanguage } from "@/src/context/LanguageContext";
import { caseReviews } from "@/src/data/case-reviews";
import type { CaseStudy } from "@/src/data/case-studies";
import CaseChat from "./CaseChat";
import CaseNext from "./CaseNext";
import CaseBrand from "./CaseBrand";
import "./pearl.css";

/* Caso Pearl Connexions, pasado de Figma: "Caso, Pearl Connexions — Desktop 1440" y "Mobile 390".
   La portada y la ficha de la tirilla salen en alta del archivo PC-WEBSITE. */

const DRAW = "/projects/casos/pearl/";

const copy = {
  es: {
    allCases: "Todos los casos",
    enlarge: "Ampliar imagen",
    workText: "Una auditoría puede dejar varias acciones abiertas. El equipo pasa de la planilla al tablero para ver cuáles vencen primero y volver al hallazgo que necesita atención.",
    sheet: "La planilla de auditoría",
    board: "El tablero de calidad",
    chatTitle: "Las prioridades del equipo",
    chatText: "Instalamos un conector MCP para consultar los datos de calidad desde ChatGPT. El equipo también puede hacer estas preguntas desde Claude al conectarlo con el sistema.",
    chatQuestion: "¿Qué acciones de auditoría siguen abiertas y cuáles vencen primero?",
    chatAnswer: "La IA reúne las acciones pendientes y sus fechas de vencimiento para que el equipo sepa cuáles revisar primero.",
    role: "Director de Pearl Connexions",
    webTitle: "Una web para conocer las casas",
    webLead: "La portada presenta los tipos de apoyo. En la ficha de cada casa, las familias pueden ver los ambientes, los servicios y la zona antes de consultar.",
    webLeadShort: "La portada presenta los tipos de apoyo. En la ficha de cada casa, las familias pueden ver los ambientes, los servicios y la zona.",
  },
  en: {
    allCases: "All cases",
    enlarge: "Enlarge image",
    workText: "An audit can leave several actions open. The team moves from the spreadsheet to the dashboard to see which ones are due first and go back to the finding that needs attention.",
    sheet: "The audit spreadsheet",
    board: "The quality dashboard",
    chatTitle: "The team’s priorities",
    chatText: "We installed an MCP connector to query the quality data from ChatGPT. The team can also ask these questions from Claude by connecting it to the system.",
    chatQuestion: "Which audit actions are still open, and which are due first?",
    chatAnswer: "The AI gathers the outstanding actions and their due dates so the team knows which ones to review first.",
    role: "Director at Pearl Connexions",
    webTitle: "A website to get to know the homes",
    webLead: "The homepage presents the types of support. On each home’s page, families can see the rooms, the services and the area before getting in touch.",
    webLeadShort: "The homepage presents the types of support. On each home’s page, families can see the rooms, the services and the area.",
  },
} as const;

type Bi = { es: string; en: string };
type Note = { x: number; y: number; w: number; dark?: boolean; title: Bi; text: Bi };
type Mark = { file: string; x: number; y: number; w: number; h: number };

/* Coordenadas de Figma, en píxeles del marco (1440 de ancho en escritorio, 390 en celular),
   medidas desde el borde superior de la tirilla. Las capturas de PC-WEBSITE son más largas que
   las de WEB, así que las notas de abajo bajaron lo mismo que su parte de la captura. */
const DESK_NOTES: Note[] = [
  { x: 960, y: 68, w: 337, dark: true, title: { es: "Portada", en: "Homepage" },
    text: { es: "La foto y el mensaje presentan a quién acompaña la organización.", en: "The photo and the message show who the organisation supports." } },
  { x: 282, y: 802, w: 362, title: { es: "Apoyos", en: "Support" },
    text: { es: "Las familias pueden explorar los distintos tipos de acompañamiento.", en: "Families can explore the different types of support." } },
  { x: 242, y: 1121, w: 354, title: { es: "Consultas", en: "Enquiries" },
    text: { es: "La página ofrece un punto de entrada según el motivo de contacto.", en: "The page offers a starting point for each reason to get in touch." } },
  { x: 118, y: 1416, w: 335, title: { es: "Galería", en: "Gallery" },
    text: { es: "La ficha muestra la casa por fuera y por dentro.", en: "The page shows the home inside and out." } },
  { x: 605, y: 2452.5, w: 142, title: { es: "Ubicación", en: "Location" },
    text: { es: "El mapa sitúa la casa en su zona.", en: "The map places the home in its area." } },
  { x: 647, y: 3062.5, w: 340, title: { es: "Alternativas", en: "Alternatives" },
    text: { es: "Al final de la ficha se pueden explorar otras casas.", en: "At the end of the page, families can explore other homes." } },
];
const DESK_MARKS: Mark[] = [
  { file: "trazo-portada", x: 1073, y: 185, w: 80, h: 86 },
  { file: "trazo-apoyos", x: 614, y: 817, w: 155, h: 41 },
  { file: "trazo-consultas", x: 561, y: 1141, w: 203, h: 46 },
  { file: "trazo-galeria", x: 466, y: 1487, w: 195, h: 399 },
  { file: "trazo-ubicacion", x: 576, y: 2588.5, w: 110, h: 55 },
  { file: "trazo-alternativas", x: 575, y: 2951.5, w: 104, h: 102 },
];
const MOBILE_NOTES: Note[] = [
  { x: 13, y: 545, w: 90, title: { es: "Apoyos", en: "Support" }, text: { es: "Tipos de atención.", en: "Types of support." } },
  { x: 13, y: 721, w: 90, title: { es: "Consultas", en: "Enquiries" }, text: { es: "Por dónde empezar.", en: "Where to start." } },
  { x: 279, y: 1660, w: 101, title: { es: "Galería", en: "Gallery" }, text: { es: "La casa por dentro.", en: "The home inside." } },
  { x: 279, y: 2007, w: 101, title: { es: "Ubicación", en: "Location" }, text: { es: "El mapa de la zona.", en: "A map of the area." } },
];
const MOBILE_MARKS: Mark[] = [
  { file: "trazo-movil-apoyos", x: 79, y: 612, w: 37, h: 14 },
  { file: "trazo-movil-consultas", x: 79, y: 770, w: 37, h: 27 },
  { file: "trazo-movil-galeria", x: 263, y: 1727, w: 29, h: 14 },
  { file: "trazo-movil-galeria", x: 263, y: 2074, w: 29, h: 14 },
];

const desk = (x: number, y: number, w: number) => ({ "--x": x, "--y": y, "--w": w }) as CSSProperties;
const mobile = (x: number, y: number, w: number) => ({ "--mx": x, "--my": y, "--mw": w }) as CSSProperties;

export default function PearlCase({ study, next }: { study: CaseStudy; next: Pick<CaseStudy, "title" | "slug" | "client"> }) {
  const { language } = useLanguage();
  const c = copy[language];
  const { cover: board, supporting: sheet } = study;
  const [home, house] = study.strips ?? [];
  const review = caseReviews.pearl;

  return (
    <PortfolioLayout className="case-pearl">
      <section className="wrap pc-hero">
        <Link href="/projects" className="pc-back">{c.allCases}</Link>
        <CaseBrand slug={study.slug} client={study.client} />
        <h1>{study.title[language]}</h1>
        <div className="pc-lead">{study.intro[language]}</div>
        {board && (
          <div className="pc-frame">
            <a className="pc-capture" href={board.src} aria-label={`${c.enlarge}: ${board.alt[language]}`}>
              <Image src={board.src} width={board.width} height={board.height} alt={board.alt[language]} sizes="(max-width: 800px) 110vw, 930px" priority />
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

      <CaseChat title={c.chatTitle} text={c.chatText} question={c.chatQuestion} answer={c.chatAnswer} />

      <figure className="pc-review">
        <div className="wrap">
          <img className="pc-quote" src="/projects/casos/matearte/comillas.svg" width={44} height={44} alt="" />
          <blockquote lang={review.language}>{review.quote}</blockquote>
          <figcaption>
            <Image src="/home/logo-pearl.webp" width={44} height={44} alt="" />
            <div><strong>{review.author}</strong><div>{c.role}</div></div>
          </figcaption>
        </div>
      </figure>

      <section className="pc-web" aria-labelledby="pc-web-title">
        <div className="pc-web-canvas">
          <div className="pc-web-paper" aria-hidden="true" />
          <div className="pc-web-head" style={{ ...desk(72, 174, 612), ...mobile(22, 43, 346) }}>
            <h2 id="pc-web-title">{c.webTitle}</h2>
            <div className="pc-web-lead only-desk">{c.webLead}</div>
            <div className="pc-web-lead only-mob">{c.webLeadShort}</div>
          </div>
          {home && (
            <a className="pc-web-shot" href={home.image.src} aria-label={`${c.enlarge}: ${home.image.alt[language]}`}
              style={{ ...desk(752, 250, 576), ...mobile(109, 333, 260) }}>
              <Image src={home.image.src} width={home.image.width} height={home.image.height} alt={home.image.alt[language]} sizes="(max-width: 800px) 67vw, 576px" />
            </a>
          )}
          {house && (
            <a className="pc-web-shot" href={house.image.src} aria-label={`${c.enlarge}: ${house.image.alt[language]}`}
              style={{ ...desk(72, 1664, 510), ...mobile(22, 1601, 248) }}>
              <Image src={house.image.src} width={house.image.width} height={house.image.height} alt={house.image.alt[language]} sizes="(max-width: 800px) 64vw, 510px" />
            </a>
          )}
          {DESK_MARKS.map(mark => (
            <img key={mark.file} className="pc-mark only-desk" src={`${DRAW}${mark.file}.svg`} width={mark.w} height={mark.h} alt="" style={desk(mark.x, mark.y, mark.w)} />
          ))}
          {MOBILE_MARKS.map(mark => (
            <img key={`${mark.file}-${mark.y}`} className="pc-mark only-mob" src={`${DRAW}${mark.file}.svg`} width={mark.w} height={mark.h} alt="" style={mobile(mark.x, mark.y, mark.w)} />
          ))}
          {DESK_NOTES.map(note => (
            <div key={note.title.es} className={`pc-note only-desk${note.dark ? " dark" : ""}`} style={desk(note.x, note.y, note.w)}>
              <div className="pc-note-title">{note.title[language]}</div>
              <div className="pc-note-text">{note.text[language]}</div>
            </div>
          ))}
          {MOBILE_NOTES.map(note => (
            <div key={note.title.es} className="pc-note only-mob" style={mobile(note.x, note.y, note.w)}>
              <div className="pc-note-title">{note.title[language]}</div>
              <div className="pc-note-text">{note.text[language]}</div>
            </div>
          ))}
        </div>
      </section>

      <CaseNext next={next} language={language} />
    </PortfolioLayout>
  );
}
