"use client";

import Image from "next/image";
import Link from "@/src/components/LocalLink";
import { trackEvent } from "@/src/lib/analytics";
import type { SiteLanguage } from "@/src/lib/site-language";
import type { CaseStudy } from "@/src/data/case-studies";
import { useViewportVideo } from "./useViewportVideo";
import "./case-next.css";

/** Final de un caso: la banda de olas que lleva al siguiente y la invitación a trabajar juntos.
 *  Figma: "Section · Seguí con …" y "Section · ¿A tu negocio le pasa algo parecido?". */

const WAVES = { web: "/VideoBackground.web.v1.mp4", mobile: "/VideoBackground.mobile.v1.mp4" };
const LOGOS: Partial<Record<string, string>> = {
  matearte: "/home/logo-matearte.webp",
  "pearl-connexions": "/home/logo-pearl.webp",
  "taxi-control": "/home/logo-taxi.webp",
  aserradero: "/home/logo-aserradero.webp",
  ancap: "/home/logo-ancap.webp",
};

const copy = {
  es: { moreCases: "Más casos", next: (client: string) => `Seguí con ${client}`, close: "¿A tu negocio le pasa algo parecido?", cta: "Trabajemos juntos" },
  en: { moreCases: "More cases", next: (client: string) => `Continue with ${client}`, close: "Is something similar happening in your business?", cta: "Let’s work together" },
} as const;

/** Casos que en la banda no van con el nombre del cliente, como en Figma: el aserradero nunca por su marca. */
const NAMES: Partial<Record<string, { es: string; en: string }>> = {
  aserradero: { es: "el aserradero", en: "the sawmill" },
  "crm-agentes-leads": { es: "el asistente de WhatsApp", en: "the WhatsApp assistant" },
};

export default function CaseNext({ next, language }: { next: Pick<CaseStudy, "slug" | "client">; language: SiteLanguage }) {
  const c = copy[language];
  const waves = useViewportVideo(WAVES);
  const logo = LOGOS[next.slug];
  return <>
    <nav aria-label={c.moreCases}>
      <Link href={`/projects/${next.slug}`} className="case-next">
        <video ref={waves} muted loop playsInline preload="none" aria-hidden="true" />
        <div className="wrap">
          {logo && <Image src={logo} width={80} height={80} alt="" />}
          <strong>{c.next(NAMES[next.slug]?.[language] ?? next.client)}</strong>
        </div>
      </Link>
    </nav>
    <section className="wrap case-close">
      <h2>{c.close}</h2>
      <Link className="home-button dark" href="/#contacto" onClick={() => trackEvent("contact_cta_click", { location: "case_close" })}>
        {c.cta}
      </Link>
    </section>
  </>;
}
