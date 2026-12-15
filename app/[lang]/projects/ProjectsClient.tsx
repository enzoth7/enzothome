"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "@/src/components/LocalLink";
import { Hurricane } from "next/font/google";
import PortfolioLayout from "@/src/components/PortfolioLayout";
import { useLanguage } from "@/src/context/LanguageContext";
import { trackEvent } from "@/src/lib/analytics";
import CaseBanners from "./CaseBanners";
import "./casos.css";

/* Página Casos, pasada de Figma: "Casos — Desktop 1440" y "Casos — Mobile 390".
   En escritorio la carpeta de casos va directo al cierre; en el celular, antes del cierre, van los productos propios. */

const hurricane = Hurricane({ weight: "400", subsets: ["latin"], display: "swap" });

const both = (es: string, en: string) => ({ es, en });
const PRODUCTS = [
  { id: "polarist-club", name: "Polarist", href: "https://polaristclub.com", text: both("Asesorías y formaciones para incorporar inteligencia artificial.", "Advisory and training to bring artificial intelligence into your work.") },
  { id: "miadmi", name: "Mi Admi", href: "https://miadmi.com", text: both("Sueldo, aguinaldo, despido y gastos en Uruguay.", "Salary, year-end bonus, severance and costs in Uruguay.") },
  { id: "rumbo", name: "Rumbo Fijo", href: "https://rumbolisto.vercel.app", text: both("Planificá tu Working Holiday.", "Plan your Working Holiday.") },
  { id: "vianostra", name: "Via Nostra", href: "https://vianostra.vercel.app", text: both("Hallá tus raíces italianas desde Uruguay.", "Trace your Italian roots from Uruguay.") },
];

const copy = {
  es: {
    products: "Productos propios", prev: "Producto anterior", next: "Producto siguiente",
    closeDesktop: ["¿Buscás algo así para tu ", "negocio?"], closeMobile: ["¿Tu negocio se parece a ", "alguno?"],
    ctaDesktop: "Trabajemos juntos", ctaMobile: "Contame tu situación",
  },
  en: {
    products: "My own products", prev: "Previous product", next: "Next product",
    closeDesktop: ["Looking for something like this for your ", "business?"], closeMobile: ["Does your business look like ", "any of these?"],
    ctaDesktop: "Let’s work together", ctaMobile: "Tell me about your business",
  },
} as const;

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" style={back ? { transform: "scaleX(-1)" } : undefined}>
      <path d="m8 5 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ProjectsPage() {
  const { language } = useLanguage();
  const c = copy[language];
  const track = useRef<HTMLDivElement>(null);
  const slide = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".cs-product");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 300) + 22), behavior: "smooth" });
  };

  return (
    <PortfolioLayout>
      <CaseBanners />

      <section className="cs-products" aria-labelledby="cs-products-title">
        <div className="wrap">
          <h2 id="cs-products-title">{c.products}</h2>
          <div className="cs-arrows">
            <button type="button" onClick={() => slide(-1)} aria-label={c.prev}><Arrow back /></button>
            <button type="button" onClick={() => slide(1)} aria-label={c.next}><Arrow /></button>
          </div>
        </div>
        <div className="cs-track" ref={track}>
          {PRODUCTS.map(product => (
            <a key={product.id} className="cs-product" href={product.href} target="_blank" rel="noreferrer">
              <span className="cs-shot"><Image src={`/home/producto-${product.id}-hq.webp`} alt="" fill sizes="300px" /></span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="cs-logo" src={`/home/prod-${product.id}-logo.webp`} width={44} height={44} alt="" loading="lazy" />
              <span className="cs-text"><strong>{product.name}</strong>{product.text[language]}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="wrap cs-close">
        <h2>
          <span className="cs-desktop">{c.closeDesktop[0]}<em className={hurricane.className}>{c.closeDesktop[1]}</em></span>
          <span className="cs-mobile">{c.closeMobile[0]}<em className={hurricane.className}>{c.closeMobile[1]}</em></span>
        </h2>
        <Link className="home-button dark" href="/#contacto" onClick={() => trackEvent("contact_cta_click", { location: "projects_close" })}>
          <span className="cs-desktop">{c.ctaDesktop}</span>
          <span className="cs-mobile">{c.ctaMobile}</span>
        </Link>
      </section>
    </PortfolioLayout>
  );
}
