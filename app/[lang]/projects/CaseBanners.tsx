"use client";

import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "@/src/components/LocalLink";
import { useRouter } from "next/navigation";
import { localizeHref } from "@/src/lib/routes";
import { caseStudies } from "@/src/data/case-studies";
import { useLanguage } from "@/src/context/LanguageContext";
import "./casos.css";

/* Una frase por caso, al lado de "1 de 6" (Figma, "Pila de casos"). */
const TAGLINES: Record<string, { es: string; en: string }> = {
  matearte: { es: "Del pedido personalizado a la entrega.", en: "From the custom order to delivery." },
  "pearl-connexions": { es: "Auditorías del equipo y fichas de las casas.", en: "Team audits and a page for every house." },
  "taxi-control": { es: "Viajes, kilómetros e ingresos por turno.", en: "Trips, distance and takings for every shift." },
  aserradero: { es: "Del pedido de madera a la entrega.", en: "From the timber order to delivery." },
  ancap: { es: "Consulta de empresas, personas y vehículos.", en: "Look up companies, people and vehicles." },
  "crm-agentes-leads": { es: "Seguimiento de consultas comerciales.", en: "Follow-up on sales enquiries." },
};

export default function CaseBanners() {
  const { language } = useLanguage();
  const es = language === "es";
  const [active, setActive] = useState(0);
  const router = useRouter();
  const count = caseStudies.length;
  useEffect(() => {
    const openLegacyCase = () => {
      const hash = window.location.hash.slice(1);
      const slug = hash === "operacion-centralizada" ? "matearte" : hash;
      if (caseStudies.some(study => study.slug === slug)) router.replace(localizeHref(language, `/projects/${slug}`));
    };
    openLegacyCase();
    window.addEventListener("hashchange", openLegacyCase);
    return () => window.removeEventListener("hashchange", openLegacyCase);
  }, [router, language]);

  return <section className="wrap folder-index">
    <header><h1>{es ? "Casos reales" : "Real projects"}</h1>
      <p>{es ? "Elegí un proyecto para ver cómo trabajaban antes y qué construimos." : "Choose a project to see how the team worked before and what we built."}</p>
    </header>
    <div>
      <div className="folder-stack" style={{ "--count": count } as CSSProperties}>
        {caseStudies.map((study, i) => {
          const level = (i - active + count) % count;
          return <Link key={study.slug} href={`/projects/${study.slug}`} className="case-folder" onFocus={() => setActive(i)}
            style={{ "--level": level, zIndex: count - level } as CSSProperties}>
            <h2>{study.banner[language]}</h2>
            {study.cover ? <div className="folder-image"><Image src={study.cover.src} alt={study.cover.alt[language]} fill sizes="(max-width: 800px) 90vw, 54vw" className="object-cover object-top" /></div>
              : <div className="folder-draft">{es ? "En desarrollo" : "In development"}</div>}
          </Link>;
        })}
      </div>
      <div className="folder-controls">
        <button onClick={() => setActive((active + count - 1) % count)} aria-label={es ? "Caso anterior" : "Previous case"}>‹</button>
        <button onClick={() => setActive((active + 1) % count)} aria-label={es ? "Caso siguiente" : "Next case"}>›</button>
        <span className="folder-count" aria-live="polite">{active + 1} {es ? "de" : "of"} {count}</span>
        <p className="folder-tagline">{TAGLINES[caseStudies[active].slug]?.[language]}</p>
        <Link className="home-button dark" href={`/projects/${caseStudies[active].slug}`}>{es ? "Ver caso" : "View case"}</Link>
      </div>
    </div>
  </section>;
}
