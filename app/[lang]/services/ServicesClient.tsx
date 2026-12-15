"use client";

import Link from "@/src/components/LocalLink";
import PortfolioLayout from "@/src/components/PortfolioLayout";
import { useLanguage } from "@/src/context/LanguageContext";
import { trackEvent } from "@/src/lib/analytics";
import { useScrollReveal } from "@/src/components/useScrollReveal";
import "./services.css";

const copy = {
  es: {
    title: "Hago que tu negocio venda más y te lleve menos horas.",
    lead: "Ordeno cómo vendés, entregás y cobrás, para que el negocio crezca sin depender de vos.",
    changesTitle: "Lo que cambia en tu negocio",
    changes: [
      ["Vendés aunque no estés.", "Cada consulta recibe respuesta al momento, de día o de noche."],
      ["Te escriben más clientes.", "Quien entra a tu web entiende qué vendés y cómo comprarte."],
      ["Sabés cuánto ganás.", "Ves qué te deja plata y qué no, sin juntar planillas."],
      ["Entregás a tiempo.", "Sabés qué pedido está listo sin llamar a nadie."],
      ["Tu equipo avanza sin vos.", "Cada tarea tiene responsable y fecha, y nada se pierde en el chat."],
    ],
    close: "¿Qué querés que mejore en tu negocio?",
    closeLead: "Contame cómo trabajás hoy y te digo por dónde empezar.",
    cta: "Contame tu situación",
  },
  en: {
    title: "I help your business sell more and take up fewer of your hours.",
    lead: "I organise how you sell, deliver and get paid, so the business grows without depending on you.",
    changesTitle: "What changes in your business",
    changes: [
      ["You sell even when you’re away.", "Every enquiry gets an answer right away, day or night."],
      ["More customers get in touch.", "Anyone who visits your website understands what you sell and how to buy."],
      ["You know what you earn.", "You see what makes you money and what doesn’t, without pulling spreadsheets together."],
      ["You deliver on time.", "You know which order is ready without calling anyone."],
      ["Your team moves without you.", "Every task has an owner and a date, and nothing gets lost in a chat."],
    ],
    close: "What would you like to improve in your business?",
    closeLead: "Tell me how you work today and I’ll tell you where to start.",
    cta: "Tell me your situation",
  },
} as const;

export default function ServicesClient() {
  const { language } = useLanguage();
  const c = copy[language];
  useScrollReveal(".portfolio.services");
  const cta = (location: string) => (
    <Link className="folio-button services-cta" href="/#contacto" onClick={() => trackEvent("contact_cta_click", { location })}>{c.cta}</Link>
  );

  return (
    <PortfolioLayout className="services">
      <section className="wrap services-hero">
        <h1>{c.title}</h1>
        <div className="services-lead">{c.lead}</div>
        {cta("services_hero")}
      </section>

      <section className="services-changes">
        <div className="wrap">
          <h2 data-reveal="up">{c.changesTitle}</h2>
          <dl data-reveal="stagger">
            {c.changes.map(([result, detail]) => (
              <div key={result}><dt>{result}</dt><dd>{detail}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap services-close" data-reveal="stagger">
        <h2>{c.close}</h2>
        <div className="services-lead">{c.closeLead}</div>
        {cta("services_close")}
      </section>
    </PortfolioLayout>
  );
}
