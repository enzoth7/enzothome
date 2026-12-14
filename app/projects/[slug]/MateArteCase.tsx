"use client";
/* eslint-disable @next/next/no-img-element -- the hand-drawn marks and icons are plain SVG files from Figma */

import { useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import { IBM_Plex_Sans } from "next/font/google";
import PortfolioLayout from "@/src/components/PortfolioLayout";
import { useLanguage } from "@/src/context/LanguageContext";
import { caseReviews } from "@/src/data/case-reviews";
import type { CaseStudy } from "@/src/data/case-studies";
import CaseChat from "./CaseChat";
import CaseNext from "./CaseNext";
import { useViewportVideo } from "./useViewportVideo";
import "./matearte.css";

/* Caso MateArte, pasado de Figma: "Caso · MateArte — Desktop 1440" y "Mobile 390". */

const plexItalic = IBM_Plex_Sans({ subsets: ["latin"], weight: "400", style: "italic", variable: "--ma-italic", preload: false });

const SHOP_URL = "https://www.matearteuruguay.com/";
const DRAW = "/projects/casos/matearte/";

const copy = {
  es: {
    lead: "Un sistema interno para un taller de productos artesanales personalizados, en Uruguay.",
    video: "Recorrido por el panel de MateArte: resumen, pedidos y producción.",
    beforeAfter: "Antes y después",
    compare: "Mover el divisor entre antes y después",
    before: "El talonario donde el taller anotaba los pedidos a mano",
    after: "Los pedidos en el sistema, con su cliente, producto y estado",
    builtTitle: "Qué construimos",
    built: [
      ["resumen", "Resumen de la operación", "Lo pendiente, lo que está en producción y los valores del mes, de un vistazo."],
      ["pedidos", "Pedidos y variantes", "Cada pedido con su estado, sus variantes y su historial."],
      ["produccion", "Estados de producción", "El avance del taller, visible para todo el equipo."],
      ["clientes", "Clientes y productos", "Una base común, sin planillas paralelas."],
    ],
    role: "Director de MateArte",
    storeTitle: "Después vino la tienda",
    storeLead: "Con la operación ordenada, sumamos un sitio de venta con catálogo, filtros y personalización de productos.",
    storeLink: "Ver la tienda en vivo",
    enlarge: "Ampliar imagen",
    chatTitle: "Los pedidos, desde el chat",
    chatText: "Instalamos un conector MCP entre la gestión del taller y ChatGPT. El equipo puede consultar sus pedidos desde la conversación. También puede usar Claude con el mismo conector.",
    chatQuestion: "¿Qué pedidos están listos para entregar y cuáles siguen en producción?",
    chatAnswer: "La IA consulta los estados registrados y separa los pedidos listos de los que todavía están en el taller.",
    allCases: "Todos los casos",
  },
  en: {
    lead: "An internal system for a workshop that makes personalised handcrafted products in Uruguay.",
    video: "A walk through the MateArte dashboard: overview, orders and production.",
    beforeAfter: "Before and after",
    compare: "Move the divider between before and after",
    before: "The order pad the workshop used to record orders by hand",
    after: "Orders in the system, with customer, product and status",
    builtTitle: "What we built",
    built: [
      ["resumen", "Operations overview", "What is pending, what is in production and the month’s figures at a glance."],
      ["pedidos", "Orders and variants", "Every order with its status, variants and history."],
      ["produccion", "Production stages", "The workshop’s progress, visible to the whole team."],
      ["clientes", "Customers and products", "One shared base, with no parallel spreadsheets."],
    ],
    role: "Director at MateArte",
    storeTitle: "Then came the shop",
    storeLead: "With operations in order, we added an online shop with a catalog, filters and product personalisation.",
    storeLink: "See the live shop",
    enlarge: "Enlarge image",
    chatTitle: "Orders, straight from the chat",
    chatText: "We installed an MCP connector between the workshop’s management system and ChatGPT. The team can check its orders from the conversation. They can also use Claude with the same connector.",
    chatQuestion: "Which orders are ready to deliver, and which are still in production?",
    chatAnswer: "The AI checks the recorded stages and separates the orders that are ready from the ones still in the workshop.",
    allCases: "All cases",
  },
} as const;

type Bi = { es: string; en: string };
type Note = { x: number; y: number; w: number; r?: number; dark?: boolean; title: Bi; lines: { es: string[]; en: string[] } };
type MobileNote = { x: number; y: number; w: number; title: Bi; text: Bi };
type Mark = { file: string; x: number; y: number; w: number; h: number };

/* Coordenadas de Figma, en píxeles del marco (1440 de ancho en escritorio, 390 en celular),
   medidas desde el borde superior de la sección de la tienda. */
const DESK_NOTES: Note[] = [
  { x: 908.6, y: 60.1, w: 239, r: 3, dark: true, title: { es: "Identidad", en: "Identity" },
    lines: { es: ["Una portada que pone", "el producto en escena."], en: ["A homepage that puts", "the product centre stage."] } },
  { x: 369.3, y: 829.7, w: 259, title: { es: "Más vendidos", en: "Best sellers" },
    lines: { es: ["Lo que más se vende,", "a un toque del carrito."], en: ["What sells most,", "one tap from the cart."] } },
  { x: 369, y: 1209, w: 237, title: { es: "A medida", en: "Custom" },
    lines: { es: ["Modelo, color y nombre,", "en 3D antes de pedirlo."], en: ["Model, colour and name,", "in 3D before ordering."] } },
  { x: 204.2, y: 1650.3, w: 292, r: -1.91, title: { es: "Filtros", en: "Filters" },
    lines: { es: ["Categorías, colores y precio", "para afinar la búsqueda."], en: ["Categories, colours and price", "to narrow the search."] } },
];
const DESK_MARKS: Mark[] = [
  { file: "trazo-identidad-flecha", x: 865, y: 155.6, w: 122, h: 228 },
  { file: "trazo-identidad-circulo-grande", x: 943, y: 342, w: 254, h: 236 },
  { file: "trazo-colecciones-lazo", x: 770, y: 733, w: 158, h: 94 },
  { file: "trazo-colecciones-flecha", x: 612, y: 810, w: 178, h: 99 },
  { file: "trazo-oficio-flecha", x: 552, y: 1221.4, w: 400, h: 65 },
  { file: "trazo-oficio-circulo", x: 952, y: 1240, w: 184, h: 72 },
  { file: "trazo-filtros-flecha", x: 68.5, y: 1756, w: 115, h: 271 },
  { file: "trazo-filtros-lazo", x: 89.5, y: 2025, w: 85, h: 323 },
];
const MOBILE_NOTES: MobileNote[] = [
  { x: 13, y: 500.5, w: 90, title: { es: "Más vendidos", en: "Best sellers" }, text: { es: "Directo al carrito.", en: "Straight to the cart." } },
  { x: 13, y: 773.5, w: 90, title: { es: "A medida", en: "Custom" }, text: { es: "Modelo, color y nombre.", en: "Model, colour and name." } },
  { x: 279, y: 1735, w: 101, title: { es: "Filtros", en: "Filters" }, text: { es: "Categoría, talle o color.", en: "Category, size or colour." } },
  { x: 279, y: 2402.7, w: 101, title: { es: "Diseño", en: "Design" }, text: { es: "Acceso al personalizador.", en: "Access to the customiser." } },
];
const MOBILE_MARKS: Mark[] = [
  { file: "trazo-movil-colecciones", x: 81.3, y: 569.8, w: 33, h: 9 },
  { file: "trazo-movil-oficio", x: 81.3, y: 824.8, w: 33, h: 36 },
  { file: "trazo-movil-filtros", x: 265.4, y: 1804.3, w: 25, h: 9 },
  { file: "trazo-movil-filtros", x: 265.4, y: 2472, w: 25, h: 9 },
];

const desk = (x: number, y: number, w: number) => ({ "--x": x, "--y": y, "--w": w }) as CSSProperties;
const mobile = (x: number, y: number, w: number) => ({ "--mx": x, "--my": y, "--mw": w }) as CSSProperties;

function Compare({ label, before, after }: { label: string; before: string; after: string }) {
  const [split, setSplit] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const place = (event: ReactPointerEvent<HTMLDivElement>) => {
    const rect = box.current?.getBoundingClientRect();
    if (!rect) return;
    // Side by side on desktop, stacked on the phone.
    const ratio = rect.height > rect.width ? (event.clientY - rect.top) / rect.height : (event.clientX - rect.left) / rect.width;
    setSplit(Math.round(Math.min(88, Math.max(12, ratio * 100))));
  };
  return (
    <div ref={box} className="ma-compare" style={{ "--split": `${split}%` } as CSSProperties}>
      <figure className="ma-compare-before">
        <Image src="/projects/casos/matearte-antes.webp" alt={before} fill sizes="(max-width: 800px) 78vw, 1100px" />
      </figure>
      <figure className="ma-compare-after">
        <Image src="/projects/casos/matearte-pedidos.webp" alt={after} fill sizes="(max-width: 800px) 78vw, 1240px" />
      </figure>
      <div
        className="ma-compare-handle"
        aria-hidden="true"
        onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); place(event); }}
        onPointerMove={event => { if (event.currentTarget.hasPointerCapture(event.pointerId)) place(event); }}
      >
        <img src={`${DRAW}deslizar.svg`} width={26} height={26} alt="" draggable={false} />
      </div>
      <input
        className="ma-compare-range"
        type="range"
        min={12}
        max={88}
        value={split}
        aria-label={label}
        onChange={event => setSplit(Number(event.target.value))}
      />
    </div>
  );
}

export default function MateArteCase({ study, next }: { study: CaseStudy; next: Pick<CaseStudy, "title" | "slug" | "client"> }) {
  const { language } = useLanguage();
  const c = copy[language];
  const panel = useViewportVideo();
  const [shop, catalog] = study.strips ?? [];
  const review = caseReviews.matearte;

  return (
    <PortfolioLayout className={`case-matearte ${plexItalic.variable}`} footerBack={{ href: "/projects", label: c.allCases }}>
      <section className="wrap ma-hero">
        <Image className="ma-logo" src="/home/logo-matearte.webp" width={76} height={76} alt="" priority />
        <div className="ma-client">{study.client}</div>
        <h1>{study.title[language]}</h1>
        <div className="ma-lead">{c.lead}</div>
        <div className="ma-window">
          <div className="ma-window-bar" aria-hidden="true" />
          <video
            ref={panel}
            src="/home/panel-matearte-completo.mp4"
            poster="/home/panel-matearte-completo-poster.webp"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={c.video}
          />
        </div>
      </section>

      <section className="wrap ma-block">
        <h2 className="ma-title">{c.beforeAfter}</h2>
        <Compare label={c.compare} before={c.before} after={c.after} />
      </section>

      <section className="wrap ma-block ma-built">
        <h2 className="ma-title">{c.builtTitle}</h2>
        <ul>
          {c.built.map(([icon, title, text]) => (
            <li key={icon}>
              <img src={`${DRAW}icono-${icon}.svg`} width={30} height={30} alt="" />
              <h3>{title}</h3>
              <div>{text}</div>
            </li>
          ))}
        </ul>
      </section>

      <figure className="ma-review">
        <div className="wrap">
          <img className="ma-quote" src={`${DRAW}comillas.svg`} width={44} height={44} alt="" />
          <blockquote lang={review.language}>{review.quote}</blockquote>
          <figcaption>
            <Image src="/testimonials/Richard Ortiz.jpg" width={44} height={44} alt="" />
            <div><strong>{review.author}</strong><div>{c.role}</div></div>
          </figcaption>
        </div>
      </figure>

      <section className="ma-store" aria-labelledby="ma-store-title">
        <div className="ma-store-canvas">
          <div className="ma-store-paper" aria-hidden="true" />
          <div className="ma-store-head" style={{ ...desk(72, 252.7, 504.3), ...mobile(22, 42.5, 346) }}>
            <h2 id="ma-store-title">{c.storeTitle}</h2>
            <div className="ma-store-lead">{c.storeLead}</div>
            <a className="ma-store-link" href={SHOP_URL} target="_blank" rel="noreferrer">{c.storeLink}</a>
          </div>
          {shop && (
            <a className="ma-shot" href={shop.image.src} aria-label={`${c.enlarge}: ${shop.image.alt[language]}`}
              style={{ ...desk(751, 306, 586), ...mobile(109, 350.5, 260) }}>
              <Image src={shop.image.src} width={shop.image.width} height={shop.image.height} alt={shop.image.alt[language]} sizes="(max-width: 800px) 67vw, 586px" />
            </a>
          )}
          {catalog && (
            <a className="ma-shot" href={catalog.image.src} aria-label={`${c.enlarge}: ${catalog.image.alt[language]}`}
              style={{ ...desk(72, 1900, 590), ...mobile(22, 1699, 248) }}>
              <Image src={catalog.image.src} width={catalog.image.width} height={catalog.image.height} alt={catalog.image.alt[language]} sizes="(max-width: 800px) 64vw, 590px" />
            </a>
          )}
          {DESK_MARKS.map(mark => (
            <img key={mark.file} className="ma-mark only-desk" src={`${DRAW}${mark.file}.svg`} width={mark.w} height={mark.h} alt="" style={desk(mark.x, mark.y, mark.w)} />
          ))}
          {MOBILE_MARKS.map(mark => (
            <img key={`${mark.file}-${mark.y}`} className="ma-mark only-mob" src={`${DRAW}${mark.file}.svg`} width={mark.w} height={mark.h} alt="" style={mobile(mark.x, mark.y, mark.w)} />
          ))}
          {DESK_NOTES.map(note => (
            <div key={note.title.es} className={`ma-note only-desk${note.dark ? " dark" : ""}`} style={{ ...desk(note.x, note.y, note.w), "--r": `${note.r ?? 0}deg` } as CSSProperties}>
              <div className="ma-note-title">{note.title[language]}</div>
              <div className="ma-note-text">{note.lines[language].map((line, index) => <div key={index}>{line}</div>)}</div>
            </div>
          ))}
          {MOBILE_NOTES.map(note => (
            <div key={note.title.es} className="ma-note ma-note-mobile only-mob" style={mobile(note.x, note.y, note.w)}>
              <div className="ma-note-title">{note.title[language]}</div>
              <div className="ma-note-text">{note.text[language]}</div>
            </div>
          ))}
        </div>
      </section>

      <CaseChat title={c.chatTitle} text={c.chatText} question={c.chatQuestion} answer={c.chatAnswer} />

      <CaseNext next={next} language={language} />
    </PortfolioLayout>
  );
}
