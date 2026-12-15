"use client";

import Image from "next/image";
import Link from "@/src/components/LocalLink";
import PortfolioLayout from "@/src/components/PortfolioLayout";
import CaseBrand from "./CaseBrand";
import { useLanguage } from "@/src/context/LanguageContext";
import type { CaseStudy } from "@/src/data/case-studies";
import CaseChat from "./CaseChat";
import CaseNext from "./CaseNext";
import "./pearl.css";
import "./aserradero.css";

/* Caso del aserradero, pasado de Figma: "Caso, Aserradero — Desktop 1440" y "Mobile 390".
   Las capturas salen del tablero con datos de prueba y los nombres de empresas difuminados;
   las planillas de "Antes" salen de los archivos originales, también difuminadas. */

const IMG = "/projects/casos/aserradero/";

type Bi = { es: string; en: string };
type Shot = { file: string; width: number; height: number; alt: Bi };

const SHEETS: Shot[] = [
  { file: "antes-plan-semanal", width: 2364, height: 1444, alt: { es: "Planilla del plan semanal de producción", en: "Weekly production plan spreadsheet" } },
  { file: "antes-dia-clientes", width: 2364, height: 1444, alt: { es: "Planilla de entregas por día, cliente y producto", en: "Spreadsheet of deliveries by day, customer and product" } },
  { file: "antes-quiebre-stock", width: 2364, height: 1444, alt: { es: "Planilla de control de quiebre de stock", en: "Stock shortage control spreadsheet" } },
];
const ORDER: Shot = { file: "nuevo-pedido", width: 1940, height: 1293, alt: { es: "Formulario para cargar un pedido nuevo con productos y cantidades", en: "Form to add a new order with products and quantities" } };
const PRODUCED: Shot = { file: "produccion-real", width: 2710, height: 1807, alt: { es: "Producción real registrada por día frente a lo planificado", en: "Actual production recorded each day against the plan" } };
const CALENDAR: Shot = { file: "calendario-produccion", width: 2880, height: 1800, alt: { es: "Calendario de producción por fábrica y por día, con la capacidad de cada una", en: "Production calendar by factory and day, with each one’s capacity" } };

const copy = {
  es: {
    allCases: "Todos los casos",
    enlarge: "Ampliar imagen",
    beforeTitle: "Antes, cada pedido estaba repartido en seis planillas",
    beforeText: "Plan semanal, órdenes de compra, entregas del día y control de stock vivían en archivos separados. Para saber si un pedido llegaba a tiempo había que cruzarlos a mano.",
    workText: "Cuando entra un pedido de madera, el equipo registra el producto y la cantidad. A medida que avanza el corte, producción actualiza ese mismo pedido.",
    order: "Un pedido nuevo",
    produced: "Lo que se produjo cada día",
    calendarTitle: "Cada fábrica sabe qué le toca esta semana",
    calendarText: "El plan reparte cada pedido por día y por quién lo produce. Si alguien pasa su capacidad, el calendario lo marca en rojo.",
    loadTitle: "Qué se puede cargar hoy",
    loadText: "Antes de coordinar el camión, logística ve qué pedidos están listos. La decisión de qué cargar parte del avance que registró el aserradero.",
    loadCaption: "Salidas de la semana",
    chatTitle: "Las entregas de la semana",
    chatText: "Conectamos el sistema del aserradero con ChatGPT mediante MCP. El equipo puede consultar pedidos, producción y entregas desde el chat, también desde Claude si conecta su cuenta.",
    chatAnswer: "La IA cruza las entregas previstas con las cantidades producidas y resume lo pendiente por pedido.",
  },
  en: {
    allCases: "All cases",
    enlarge: "Enlarge image",
    beforeTitle: "Before, every order was spread across six spreadsheets",
    beforeText: "The weekly plan, purchase orders, daily deliveries and stock control lived in separate files. Knowing whether an order would arrive on time meant cross-checking them by hand.",
    workText: "When a lumber order comes in, the team records the product and quantity. As cutting moves forward, production updates that same order.",
    order: "A new order",
    produced: "What was produced each day",
    calendarTitle: "Every factory knows its work for the week",
    calendarText: "The plan splits each order by day and by who produces it. If someone goes over capacity, the calendar marks it in red.",
    loadTitle: "What can be loaded today",
    loadText: "Before arranging the truck, logistics sees which orders are ready. What gets loaded depends on the progress the mill recorded.",
    loadCaption: "This week’s dispatches",
    chatTitle: "This week’s deliveries",
    chatText: "We connected the sawmill’s system to ChatGPT using MCP. The team can ask about orders, production and deliveries from the chat, and from Claude too if they connect their account.",
    chatAnswer: "The AI matches planned deliveries against the quantities produced and sums up what is pending for each order.",
  },
} as const;

export default function AserraderoCase({ study, next }: { study: CaseStudy; next: Pick<CaseStudy, "title" | "slug" | "client"> }) {
  const { language } = useLanguage();
  const c = copy[language];
  const { cover, supporting: dispatches } = study;
  const shot = (s: Shot, className: string, sizes: string) => (
    <a key={s.file} className={className} href={`${IMG}${s.file}.webp`} aria-label={`${c.enlarge}: ${s.alt[language]}`}>
      <Image src={`${IMG}${s.file}.webp`} width={s.width} height={s.height} alt={s.alt[language]} sizes={sizes} />
    </a>
  );

  return (
    <PortfolioLayout className="case-aserradero">
      <section className="wrap pc-hero">
        <Link href="/projects" className="pc-back">{c.allCases}</Link>
        <CaseBrand slug={study.slug} client={study.client} />
        <h1>{study.title[language]}</h1>
        <div className="pc-lead">{study.intro[language]}</div>
        {cover && (
          <div className="pc-frame">
            <a className="pc-capture" href={cover.src} aria-label={`${c.enlarge}: ${cover.alt[language]}`}>
              <Image src={cover.src} width={cover.width} height={cover.height} alt={cover.alt[language]} sizes="(max-width: 800px) 82vw, 1208px" priority />
            </a>
          </div>
        )}
      </section>

      <section className="wrap as-before">
        <h2>{c.beforeTitle}</h2>
        <div className="as-text">{c.beforeText}</div>
        <div className="as-pile">
          {SHEETS.map(sheet => shot(sheet, "as-sheet", "(max-width: 800px) 75vw, 820px"))}
        </div>
      </section>

      <section className="wrap pc-work as-work">
        <h2>{study.chapter[language]}</h2>
        <div className="pc-work-text">{c.workText}</div>
        <div className="pc-work-shots">
          <figure>
            <figcaption>{c.order}</figcaption>
            {shot(ORDER, "as-shot", "(max-width: 800px) 89vw, 634px")}
          </figure>
          <figure>
            <figcaption>{c.produced}</figcaption>
            {shot(PRODUCED, "as-shot", "(max-width: 800px) 89vw, 634px")}
          </figure>
        </div>
      </section>

      <section className="wrap as-calendar">
        <h2>{c.calendarTitle}</h2>
        <div className="as-text">{c.calendarText}</div>
        {shot(CALENDAR, "as-calendar-shot", "(max-width: 800px) 89vw, 1296px")}
      </section>

      <section className="as-load">
        <div className="wrap">
          <h2>{c.loadTitle}</h2>
          <div className="as-text">{c.loadText}</div>
          {dispatches && (
            <figure>
              <figcaption>{c.loadCaption}</figcaption>
              <a className="as-shot" href={dispatches.src} aria-label={`${c.enlarge}: ${dispatches.alt[language]}`}>
                <Image src={dispatches.src} width={dispatches.width} height={dispatches.height} alt={dispatches.alt[language]} sizes="(max-width: 800px) 89vw, 1296px" />
              </a>
            </figure>
          )}
        </div>
      </section>

      {study.question && <CaseChat title={c.chatTitle} text={c.chatText} question={study.question[language]} answer={c.chatAnswer} />}

      <CaseNext next={next} language={language} />
    </PortfolioLayout>
  );
}
