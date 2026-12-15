"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "@/src/components/LocalLink";
import PortfolioLayout from "@/src/components/PortfolioLayout";
import { useLanguage } from "@/src/context/LanguageContext";
import { trackEvent } from "@/src/lib/analytics";
import type { CaseStudy } from "@/src/data/case-studies";
import MateArteCase from "./MateArteCase";
import PearlCase from "./PearlCase";
import AserraderoCase from "./AserraderoCase";
import AncapCase from "./AncapCase";
import TaxiCase from "./TaxiCase";
import { CaseLogic, CaseVoice } from "./CaseVoice";
import CaseNext from "./CaseNext";
import CaseBrand from "./CaseBrand";

export default function CaseDetail({ study, next }: { study: CaseStudy; next: Pick<CaseStudy, "title" | "slug" | "client"> }) {
  const { language } = useLanguage();
  const es = language === "es";
  useEffect(() => { trackEvent("case_view", { case_name: study.slug, location: "case_page" }); }, [study.slug]);
  // MateArte, Pearl, Taxi Control, el aserradero y ANCAP ya tienen su diseño nuevo en Figma; el resto de los casos sigue con la plantilla de siempre.
  if (study.slug === "matearte") return <MateArteCase study={study} next={next} />;
  if (study.slug === "pearl-connexions") return <PearlCase study={study} next={next} />;
  if (study.slug === "aserradero") return <AserraderoCase study={study} next={next} />;
  if (study.slug === "ancap") return <AncapCase study={study} next={next} />;
  if (study.slug === "taxi-control") return <TaxiCase study={study} next={next} />;
  return <PortfolioLayout>
    <div className="wrap case-opening">
      <Link href="/projects" className="folio-link">{es ? "Todos los casos" : "All cases"}</Link>
      <CaseBrand slug={study.slug} client={study.client} />
      <h1>{study.title[language]}</h1>
      <p>{study.intro[language]}</p>
      {study.cover && <a href={study.cover.src} aria-label={`${es ? "Ampliar imagen" : "Enlarge image"}: ${study.cover.alt[language]}`} className="case-cover">
        <Image src={study.cover.src} alt={study.cover.alt[language]} width={study.cover.width} height={study.cover.height} sizes="(max-width: 720px) 94vw, (max-width: 1440px) 86vw, 1240px" priority />
      </a>}
    </div>
    {study.voice && <CaseVoice voice={study.voice} language={language} />}
    <section className={`wrap case-chapter${study.teamChat ? " with-team-chat" : ""}`}>
      <h2>{study.chapter[language]}</h2><p>{study.story[language]}</p>
      {study.supporting && <figure>
        <a href={study.supporting.src}>
          <Image src={study.supporting.src} width={study.supporting.width} height={study.supporting.height}
            alt={study.supporting.alt[language]} sizes="(max-width: 800px) 89vw, 55vw" />
        </a>
        <figcaption>{study.supporting.alt[language]}</figcaption>
      </figure>}
      {study.teamChat && <figure className="case-team-chat">
        <figcaption>{study.teamChat.note[language]}</figcaption>
        <a href={study.teamChat.image.src} aria-label={`${es ? "Ampliar imagen" : "Enlarge image"}: ${study.teamChat.image.alt[language]}`}>
          <Image src={study.teamChat.image.src} width={study.teamChat.image.width} height={study.teamChat.image.height}
            alt={study.teamChat.image.alt[language]} sizes="(max-width: 800px) 89vw, 45vw" />
        </a>
      </figure>}
    </section>
    {study.question && study.answer && <section className="folio-wave"><div className="wrap folio-split">
      <h2>{study.question[language]}</h2><p>{study.answer[language]}</p>
    </div></section>}
    {study.review && <figure className="case-review"><div className="wrap">
      <blockquote lang={study.review.language}>“{study.review.quote}”</blockquote>
      <figcaption>{study.review.author}, {study.client}</figcaption>
    </div></figure>}
    {study.strips && <section className="wrap case-strips">
      <h2>{study.stripsTitle ? study.stripsTitle[language] : study.slug === "matearte" ? (es ? "Después vino la tienda" : "Then came the shop") : (es ? "Una puerta de entrada a las casas" : "A way to explore the homes")}</h2>
      {study.logic && <CaseLogic logic={study.logic} language={language} />}
      <div>{study.strips.map(({ image, note }) => <figure key={image.src}>
        <figcaption>{note[language]}
          <svg aria-hidden="true" width="61" height="41" viewBox="0 0 61 41" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4c25-3 44 8 47 27m-9-6 10 9 5-12" /></svg>
        </figcaption>
        <a href={image.src} aria-label={`${es ? "Ampliar imagen" : "Enlarge image"}: ${image.alt[language]}`}>
          <Image src={image.src} width={image.width} height={image.height} alt={image.alt[language]} sizes="(max-width: 720px) 90vw, (max-width: 1440px) 40vw, 545px" />
        </a>
      </figure>)}</div>
    </section>}
    {/* Mismo final que MateArte, Pearl, el aserradero y ANCAP: banda de olas al siguiente caso y cierre con "Trabajemos juntos". */}
    <CaseNext next={next} language={language} />
  </PortfolioLayout>;
}
