import Image from "next/image";
import type { CaseStudy } from "@/src/data/case-studies";
import type { SiteLanguage } from "@/src/lib/site-language";
import "./case-voice.css";

type Voice = NonNullable<CaseStudy["voice"]>;
type Logic = NonNullable<CaseStudy["logic"]>;

/** "Vende como vos": cómo habla el asistente, con una charla de ejemplo (Figma, caso del asistente de WhatsApp). */
export function CaseVoice({ voice, language }: { voice: Voice; language: SiteLanguage }) {
  return (
    <section className="wrap case-voice">
      <div className="case-voice-copy">
        <h2>{voice.title[language]}</h2>
        <div className="case-voice-text">{voice.text[language]}</div>
        <ul>{voice.points.map(point => <li key={point.es}>{point[language]}</li>)}</ul>
      </div>
      <figure className="case-voice-chat" aria-label={`${voice.contact}, ${language === "es" ? "charla de ejemplo" : "sample conversation"}`}>
        <figcaption>
          <div className="case-voice-avatar" aria-hidden="true">MA</div>
          <div><strong>{voice.contact}</strong><div className="case-voice-status">{voice.status[language]}</div></div>
        </figcaption>
        <ol>
          {voice.chat.map((message, index) => (
            <li key={index} className={message.from}>
              {message.text[language]}
              <time>{message.time}</time>
            </li>
          ))}
        </ol>
      </figure>
    </section>
  );
}

/** Captura del tablero de lógica del agente, dentro de una ventana con su nombre. */
export function CaseLogic({ logic, language }: { logic: Logic; language: SiteLanguage }) {
  const es = language === "es";
  return (
    <>
      <div className="case-logic-text">{logic.text[language]}</div>
      <figure className="case-logic">
        <figcaption><strong>{logic.label[language]}</strong> {logic.source[language]}</figcaption>
        <a href={logic.image.src} aria-label={`${es ? "Ampliar imagen" : "Enlarge image"}: ${logic.image.alt[language]}`}>
          <Image src={logic.image.src} width={logic.image.width} height={logic.image.height} alt={logic.image.alt[language]} sizes="(max-width: 720px) 94vw, 1296px" />
        </a>
        <div className="case-logic-note">{logic.note[language]}</div>
      </figure>
    </>
  );
}
